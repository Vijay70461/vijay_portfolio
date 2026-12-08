/**
 * Sends a browser error to /api/log, which writes it to the server logs
 * (Vercel → Project → Logs). Best effort: never throws, and sends at most
 * a few reports per page load so a loop can't flood the logs.
 */
let sent = 0;
const MAX_REPORTS = 5;

export function reportError(error: unknown, source: string) {
  if (sent >= MAX_REPORTS || typeof window === "undefined") return;
  sent += 1;
  const err = error instanceof globalThis.Error ? error : null;
  const payload = JSON.stringify({
    source,
    message: (err?.message ?? String(error)).slice(0, 500),
    stack: err?.stack?.slice(0, 2000),
    digest: err && "digest" in err ? String(err.digest) : undefined,
    url: window.location.pathname,
  });
  try {
    const blob = new Blob([payload], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/log", blob)) {
      void fetch("/api/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Reporting must never break the page.
  }
}
