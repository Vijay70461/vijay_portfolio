import "server-only";
import { siteUrl } from "@/lib/site-url";

/**
 * True when a request comes from this site's own pages. Browsers send Origin on
 * cross-site POSTs; when it is missing, Sec-Fetch-Site tells us where it came from.
 * Used by the API routes so other sites can't post to them from a browser.
 */
export function isSameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  return origin === new URL(req.url).origin || origin === siteUrl;
}
