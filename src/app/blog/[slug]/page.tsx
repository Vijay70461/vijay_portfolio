import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getPostList } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { site } from "@/data/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Every real slug is prerendered by generateStaticParams; unknown slugs only 404.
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
    article: { publishedTime: post.date, tags: post.tags },
  });
}

const prose =
  "prose prose-neutral prose-lg max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-headings:scroll-mt-24 prose-h2:text-3xl prose-p:leading-relaxed prose-a:text-accent prose-strong:text-fg";

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { Content } = post;
  const url = `${site.url}/blog/${slug}`;

  return (
    <article className="pt-10 sm:pt-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          keywords: post.tags.join(", "),
          url,
          mainEntityOfPage: url,
          image: `${url}/opengraph-image`,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />

      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> All posts
      </Link>

      <header className="mt-10 max-w-4xl border-b border-border pb-10">
        <p className="text-sm text-subtle">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read ·{" "}
          {post.tags.join(", ")}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.08] sm:text-5xl">{post.title}</h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">{post.description}</p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
        <div className={`${prose} max-w-[720px]`}>
          <Content />
        </div>
        {post.toc.length > 1 && (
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
        )}
      </div>

      <footer className="mt-16 flex items-center gap-4 border-t border-border pt-8">
        <div className="text-sm">
          <p>
            Written by <Link href="/about" className="link font-medium">{site.name}</Link>, {site.title.toLowerCase()} in{" "}
            {site.location}.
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
