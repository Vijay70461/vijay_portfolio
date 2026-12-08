import type { Metadata } from "next";
import { pageLabel, site } from "@/data/site";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, PostRow } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: pageLabel("/blog"),
  description: `Notes by ${site.name} on React, Next.js, NestJS microservices, AWS and building software with an AI pair programmer.`,
});

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader
        title={pageLabel("/blog")}
        intro="Notes from my work: what worked, what didn't, and what I'd do differently."
      />
      <div className="border-t border-border">
        {posts.map((p) => (
          <PostRow key={p.slug} post={p} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
