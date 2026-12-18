const REQUEST_TIMEOUT = 8000;
const MIN_RELEVANCE_SCORE = 0.5;
const MAX_RESOURCES = 3;

async function checkUrl(url) {
  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return { valid: false };
    }

    const hostname = parsedUrl.hostname.toLowerCase();

    if (
      hostname === "localhost" ||
      hostname.endsWith(".localhost") ||
      hostname.endsWith(".local") ||
      hostname === "127.0.0.1" ||
      hostname === "::1" ||
      hostname.startsWith("10.") ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("169.254.")
    ) {
      return { valid: false };
    }

    const headers = {
      "User-Agent": "RoadmapAI Resource Validator",
    };

    // First attempt: HEAD request
    try {
      const response = await fetch(parsedUrl.toString(), {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT),
        headers,
      });

      if (response.ok) {
        return {
          valid: true,
          finalUrl: response.url,
        };
      }
    } catch {
      // Retry with GET if HEAD fails.
    }

    // Second attempt: GET request
    const response = await fetch(parsedUrl.toString(), {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
      headers: {
        ...headers,
        Range: "bytes=0-1023",
      },
    });

    // Cancel the body to avoid downloading the entire resource.
    await response.body?.cancel().catch(() => {});

    if (response.ok) {
      return {
        valid: true,
        finalUrl: response.url,
      };
    }

    console.warn("Resource rejected:", {
      url,
      status: response.status,
    });

    return { valid: false };
  } catch (error) {
    console.error("Resource URL check failed:", {
      url,
      reason: error.message,
    });

    return { valid: false };
  }
}

export async function validateResources(resources) {
  if (!Array.isArray(resources) || resources.length === 0) {
    return [];
  }

  const uniqueResources = [];
  const seenUrls = new Set();

  for (const resource of resources) {
    if (!resource.url) continue;

    try {
      const normalizedUrl = new URL(resource.url).href;

      if (seenUrls.has(normalizedUrl)) continue;

      seenUrls.add(normalizedUrl);

      uniqueResources.push({
        ...resource,
        url: normalizedUrl,
      });
    } catch {
      continue;
    }
  }

  // Filter weak search results.
  // Prefer highly relevant resources first.
  let relevantResources = uniqueResources.filter(
    (resource) =>
      typeof resource.score === "number" &&
      resource.score >= MIN_RELEVANCE_SCORE,
  );

  // Use a lower threshold only when primary results are insufficient.
  if (relevantResources.length < 2) {
    const fallbackResources = uniqueResources.filter(
      (resource) =>
        typeof resource.score === "number" &&
        resource.score >= FALLBACK_RELEVANCE_SCORE &&
        !relevantResources.includes(resource),
    );

    relevantResources = [...relevantResources, ...fallbackResources];
  }

  console.log("Resource relevance diagnostics:", {
    discovered: resources.length,
    unique: uniqueResources.length,
    primaryMatches: uniqueResources.filter(
      (resource) => resource.score >= MIN_RELEVANCE_SCORE,
    ).length,
    selectedForValidation: relevantResources.length,
    fallbackUsed: relevantResources.some(
      (resource) => resource.score < MIN_RELEVANCE_SCORE,
    ),
    scores: relevantResources.map((resource) => ({
      title: resource.title,
      score: resource.score,
    })),
  });

  console.log("Resource validation diagnostics:", {
    discovered: resources.length,
    unique: uniqueResources.length,
    relevant: relevantResources.length,
    rejectedByScore: uniqueResources.length - relevantResources.length,
    scores: uniqueResources.map((resource) => resource.score),
  });

  // Check URLs concurrently.
  const validationResults = await Promise.all(
    relevantResources.map(async (resource) => {
      const result = await checkUrl(resource.url);

      if (!result.valid) return null;

      return {
        title: resource.title,
        type: resource.type,
        description: resource.description,
        url: result.finalUrl,
      };
    }),
  );

  return validationResults.filter(Boolean).slice(0, MAX_RESOURCES);
}
