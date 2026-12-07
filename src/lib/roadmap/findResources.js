const TAVILY_API_URL = "https://api.tavily.com/search";

function buildSearchQuery(phase, goal) {
  const focusAreas = (phase.focusAreas || []).slice(0, 4).join(", ");
  const actions = (phase.actions || []).slice(0, 3).join(", ");

  return `
    Find high-quality learning resources specifically for this roadmap phase.

    Overall goal: ${goal}
    Phase: ${phase.title}
    Phase objective: ${phase.goal}
    Focus areas: ${focusAreas}
    Practical actions: ${actions}

    Search for a variety of learning formats:
    - Video lessons and tutorials from reputable educators.
    - Official documentation and technical references.
    - Structured online courses.
    - Practical step-by-step tutorials.
    - High-quality educational articles and guides.

    Prioritize resources that directly help the user learn and
    complete the objectives of this phase.

    Prefer authoritative, beginner-friendly resources where appropriate.
    Return real, specific learning resource pages rather than
    generic homepages or unrelated search pages.
  `
    .replace(/\s+/g, " ")
    .trim();
}

function determineResourceType(url, title = "") {
  const normalizedUrl = (url || "").toLowerCase();
  const normalizedTitle = (title || "").toLowerCase();

  // Video platforms
  if (/youtube\.com|youtu\.be|vimeo\.com/.test(normalizedUrl)) {
    return "Video";
  }

  // Structured courses
  if (
    /coursera\.org|udemy\.com|edx\.org|udacity\.com/.test(normalizedUrl) ||
    /\/courses?\//.test(normalizedUrl) ||
    /\b(course|bootcamp|specialization)\b/.test(normalizedTitle)
  ) {
    return "Course";
  }

  // Official documentation
  if (
    /\/docs?(\/|$)|\/documentation(\/|$)/.test(normalizedUrl) ||
    /\b(official documentation|api reference)\b/.test(normalizedTitle)
  ) {
    return "Documentation";
  }

  // Tutorials
  if (
    /\b(tutorial|step[- ]by[- ]step|walkthrough|hands[- ]on)\b/.test(
      normalizedTitle,
    ) ||
    /\/tutorials?(\/|$)/.test(normalizedUrl)
  ) {
    return "Tutorial";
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

  const searchStart = Date.now();

  const response = await fetch(TAVILY_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      search_depth: "advanced",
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

  const resources = (data.results || []).map((result) => ({
    title: result.title || "",
    type: determineResourceType(result.url, result.title),
    description: (result.content || "").replace(/\s+/g, " ").trim(),
    url: result.url || "",
    score: typeof result.score === "number" ? result.score : 0,
  }));

  // Resource discovery diagnostics
  const resourceTypeDistribution = resources.reduce((acc, resource) => {
    acc[resource.type] = (acc[resource.type] || 0) + 1;
    return acc;
  }, {});

  console.log("Tavily resource discovery diagnostics:", {
    phase: phase.title,
    durationMs: Date.now() - searchStart,
    resultsFound: resources.length,
    resourceTypes: resourceTypeDistribution,
    scores: resources.map((resource) => ({
      title: resource.title,
      type: resource.type,
      score: resource.score,
    })),
  });

  return resources;
}
