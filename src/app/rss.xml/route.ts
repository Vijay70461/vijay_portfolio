import { getPostList, latestPostDate } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";
import { site } from "@/data/site";
import { escapeHtml } from "@/lib/escape-html";
import { parseIsoDate } from "@/lib/format";

export function GET() {
  const posts = getPostList();
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeHtml(p.title)}</title>
      <link>${siteUrl}/blog/${p.slug}</link>
      <guid>${siteUrl}/blog/${p.slug}</guid>
      <description>${escapeHtml(p.description)}</description>
      <pubDate>${parseIsoDate(p.date).toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");

  const newest = latestPostDate();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(site.name)}: Blog</title>
    <link>${siteUrl}/blog</link>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeHtml(site.description)}</description>
    <language>en</language>${newest ? `\n    <lastBuildDate>${parseIsoDate(newest).toUTCString()}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
