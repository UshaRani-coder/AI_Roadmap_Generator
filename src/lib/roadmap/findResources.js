
const TAVILY_API_URL = "https://api.tavily.com/search";

function buildSearchQuery(phase, goal) {
  const focusAreas = (phase.focusAreas || []).join(", ");
  const actions = (phase.actions || []).join(", ");

  const query = `
    Find high-quality learning resources specifically for this roadmap phase.

    Overall goal: ${goal}
    Phase: ${phase.title}
    Phase objective: ${phase.goal}
    Description: ${phase.description}
    Focus areas: ${focusAreas}
    Practical activities: ${actions}

    Prioritize resources that directly teach the concepts,
    skills, or techniques required to complete this phase.

    Prefer official documentation, authoritative guides,
    and reputable educational materials.

    Avoid generic resources unrelated to this phase.
  `;

  return query.replace(/\s+/g, " ").trim().slice(0, 1000);
}

function determineResourceType(url) {
  const normalizedUrl = url.toLowerCase();

  if (
    normalizedUrl.includes("youtube.com") ||
    normalizedUrl.includes("youtu.be")
  ) {
    return "Video";
  }

  if (
    normalizedUrl.includes("/docs") ||
    normalizedUrl.includes("/documentation")
  ) {
    return "Documentation";
  }

  if (
    normalizedUrl.includes("/course") ||
    normalizedUrl.includes("/courses")
  ) {
    return "Course";
  }

  return "Guide";
}

export async function findResources(phase, goal) {
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) {
    throw new Error("TAVILY_API_KEY is missing from environment variables.");
  }

  const query = buildSearchQuery(phase, goal);

  if (!query) {
    return [];
  }

  const response = await fetch(TAVILY_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      search_depth: "basic",
      topic: "general",
      max_results: 6,
      include_answer: false,
      include_raw_content: false,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    throw new Error(
      `Tavily search failed (${response.status}): ${
        errorData.detail?.error || "Unable to discover resources."
      }`,
    );
  }

  const data = await response.json();

  console.log(
    "Tavily raw first result:",
    JSON.stringify(data.results?.[0], null, 2),
  );

  // Preserve the complete description returned by Tavily.
  const resources = (data.results || []).map((result) => ({
    title: result.title || "",
    type: determineResourceType(result.url || ""),
    description: (result.content || "").replace(/\s+/g, " ").trim(),
    url: result.url || "",
    score: typeof result.score === "number" ? result.score : 0,
  }));

  console.log("Tavily resource discovery:", {
    phase: phase.title,
    resultsFound: resources.length,
  });

  console.log(
    "Tavily resource details:",
    resources.map((resource) => ({
      title: resource.title,
      url: resource.url,
      score: resource.score,
    })),
  );

  console.log(
    "Discovered resource descriptions:",
    resources.map(({ title, description, score }) => ({
      title,
      description,
      score,
    })),
  );

  return resources;
}
