import type { MetadataRoute } from "next";
import { getPostList, getProjects } from "@/lib/content";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = getPostList()[0]?.date;
  const pages = ["", "/projects", "/blog", "/about", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    ...(p === "/blog" && latestPost ? { lastModified: latestPost } : {}),
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const projects = getProjects().map((p) => ({
    url: `${site.url}/projects/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));
  const posts = getPostList().map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: p.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...projects, ...posts];
}
