import "server-only";

/**
 * The public URL used for canonical links, the sitemap, RSS, JSON-LD and OG images.
 * Order: NEXT_PUBLIC_SITE_URL, then Vercel's production domain, then localhost
 * (development only). A production build on Vercel without a valid https URL
 * fails instead of quietly publishing localhost links.
 */
function resolveSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "") || "http://localhost:3000";
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${raw}"`);
  }
  if (process.env.VERCEL_ENV === "production" && url.protocol !== "https:") {
    throw new Error(`Site URL must be https in production (got "${raw}"). Set NEXT_PUBLIC_SITE_URL in Vercel.`);
  }
  return url.origin;
}

export const siteUrl = resolveSiteUrl();
