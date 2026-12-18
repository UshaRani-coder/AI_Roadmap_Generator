import { findResources } from "./findResources";
import { validateResources } from "./validateResources";

function normalizeResourceUrl(url) {
  try {
    const parsedUrl = new URL(url);

    // Ignore tracking parameters.
    const trackingParams = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "ref",
    ];

    trackingParams.forEach((param) => {
      parsedUrl.searchParams.delete(param);
    });

    // Remove trailing slashes.
    parsedUrl.pathname = parsedUrl.pathname.replace(/\/+$/, "");

    // Ignore URL fragments.
    parsedUrl.hash = "";

    return parsedUrl.href;
  } catch {
    return url;
  }
}

export async function processRoadmapResources(roadmap, goal) {
  console.log("Starting resource discovery...");

  const resourceStart = Date.now();

  // Track resources already used across the entire roadmap.
  const usedResourceUrls = new Set();

  for (const phase of roadmap.phases) {
    try {
      // Discover relevant resources.
      const discoveredResources = await findResources(phase, goal);

      // Validate discovered resources.
      const validatedResources = await validateResources(discoveredResources);

      // Remove resources already used in previous phases.
      const uniqueResources = validatedResources.filter((resource) => {
        const normalizedUrl = normalizeResourceUrl(resource.url);

        if (usedResourceUrls.has(normalizedUrl)) {
          return false;
        }

        usedResourceUrls.add(normalizedUrl);
        return true;
      });

      console.log(`Phase ${phase.id} resource results:`, {
        discovered: discoveredResources.length,
        validated: validatedResources.length,
        unique: uniqueResources.length,
        duplicatesRemoved: validatedResources.length - uniqueResources.length,
      });

      phase.learningResources = uniqueResources;
    } catch (error) {
      console.error(
        `Resource discovery failed for phase ${phase.id}:`,
        error.message,
      );

      // Resource failures should not fail the entire roadmap.
      phase.learningResources = [];
    }
  }

  console.log(
    "Resource processing duration:",
    ((Date.now() - resourceStart) / 1000).toFixed(2),
    "seconds",
  );

  return roadmap;
}
