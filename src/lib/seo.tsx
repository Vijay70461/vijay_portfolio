import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { site } from "@/data/site";

/** Title format shared by the layout (title template) and social previews. */
export const titleTemplate = `%s · ${site.name}`;
export const defaultTitle = `${site.name} · ${site.title}`;

/**
 * Per-page metadata with a canonical URL. Page-level `alternates` replaces the
 * layout's, so the RSS link is repeated here.
 */
export function pageMetadata({
  path,
  title,
  description,
  type = "website",
  article,
}: {
  path: string;
  title?: string;
  description: string;
  type?: "website" | "article";
  article?: { publishedTime: string; modifiedTime?: string; tags: string[] };
}): Metadata {
  const common = {
    title: title ? titleTemplate.replace("%s", title) : defaultTitle,
    description,
    url: path,
    siteName: site.name,
    locale: "en_US",
  };
  // Default card for plain pages. Articles (projects, posts) have their own
  // opengraph-image file, which an explicit `images` value here would replace.
  const defaultImages = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, ${site.title}` }];
  return {
    // Omit `title` entirely on the home page so the layout's default title applies.
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/rss.xml" },
    },
    openGraph:
      type === "article"
        ? { ...common, type: "article", authors: [site.name], ...article }
        : { ...common, type: "website", images: defaultImages },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/**
 * Structured data for search engines, rendered on the server. In development React
 * warns "Encountered a script tag" after client navigation; that's expected (the data
 * is already in the page HTML) and is the pattern Next's docs use, so leave it as is.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so a value containing "</script>" can never close the tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
