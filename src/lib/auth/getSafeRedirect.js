const BASE_URL = "https://redirect.invalid";

export function getSafeRedirect(next, fallback = "/dashboard") {
  if (typeof next !== "string" || !next.trim()) {
    return fallback;
  }

  try {
    const redirectUrl = new URL(next, BASE_URL);

    if (redirectUrl.origin !== BASE_URL) {
      return fallback;
    }

    return `${redirectUrl.pathname}${redirectUrl.search}${redirectUrl.hash}`;
  } catch {
    return fallback;
  }
}
