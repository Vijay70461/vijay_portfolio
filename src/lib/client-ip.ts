import "server-only";

/** The visitor's IP from Vercel's x-forwarded-for header (first entry), or "local" when there is none. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}
