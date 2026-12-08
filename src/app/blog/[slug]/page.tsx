import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPostList } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageLabel, site } from "@/data/site";
import { ArticleBody, ArticleHeader, BackLink } from "@/components/article";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Every real slug is prerendered by generateStaticParams (unknown ones render on
// demand and 404). Turns off the instant-navigation check for this route: the page
// awaits params outside Suspense, so navigations wait for the server.
export const instant = false;

export function generateStaticParams() {
  return getPostList().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    path: `/blog/${slug}`,
    title: post.title,
    description: post.description,
    type: "article",
    article: { publishedTime: post.date, modifiedTime: post.updated ?? post.date, tags: post.tags },
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { Content } = post;
  const url = `${siteUrl}/blog/${slug}`;

  return (
    <article className="pt-10 sm:pt-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          keywords: post.tags.join(", "),
          url,
          mainEntityOfPage: url,
          image: `${url}/opengraph-image`,
          author: { "@type": "Person", name: site.name, url: siteUrl },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: pageLabel("/"), path: "/" },
          { name: pageLabel("/blog"), path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />

      <BackLink href="/blog">All posts</BackLink>

      <ArticleHeader
        className="max-w-4xl"
        title={post.title}
        intro={post.description}
        eyebrow={
          <>
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read ·{" "}
            {post.tags.join(", ")}
          </>
        }
      />

      <ArticleBody
        asideWidth={240}
        proseExtra="prose-lg"
        aside={
          post.toc.length > 1 && (
            <aside className="hidden lg:block">
              <nav aria-label="Table of contents" className="sticky top-24 border-l border-border pl-5 text-sm">
                <p className="mb-3 font-medium">On this page</p>
                <ul className="space-y-2">
                  {post.toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-muted hover:text-fg">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )
        }
      >
        <Content />
      </ArticleBody>

      <footer className="mt-16 flex items-center gap-4 border-t border-border pt-8">
        <div className="text-sm">
          <p>
            Written by{" "}
            <Link href="/about" className="link font-medium">
              {site.name}
            </Link>
            , {site.title.toLowerCase()} in {site.location}.
          </p>
          <p className="mt-1 text-muted">
            Questions or corrections?{" "}
            <a href={`mailto:${site.email}`} className="link text-fg">
              Email me
            </a>
            .
          </p>
        </div>
      </footer>
    </article>
  );
}
