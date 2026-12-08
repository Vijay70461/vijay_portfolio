import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { pages } from "@/data/site";
import { getPostList, getProjects, latestPostDate } from "@/lib/content";

// Google ignores changeFrequency and priority, so only URLs and real dates are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPostList();
  const latestPost = latestPostDate();
  return [
    ...pages.map(({ href }) => ({
      url: href === "/" ? siteUrl : `${siteUrl}${href}`,
      ...(href === "/blog" && latestPost ? { lastModified: latestPost } : {}),
    })),
    ...getProjects().map((p) => ({ url: `${siteUrl}/projects/${p.slug}` })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
  ];
}
