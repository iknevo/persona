/**
 * Leaves with a full page load. Used when the session or saved results change, so nothing
 * Next.js cached in the browser for the previous state can be shown.
 */
export function hardNavigate(path: string) {
  window.location.assign(path);
}

/** Only allows paths on this site, so a crafted link cannot send people elsewhere after sign-in. */
export function safeReturnPath(next: unknown): string {
  const fallback = "/dashboard";
  if (typeof next !== "string" || !next.startsWith("/")) return fallback;
  const base = "http://internal";
  const url = URL.parse(next, base);
  return url?.origin === base ? url.pathname + url.search : fallback;
}
