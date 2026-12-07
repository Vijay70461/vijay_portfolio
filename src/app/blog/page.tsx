import type { Metadata } from "next";
import { getPosts } from "@/lib/content";
import { PageHeader, PostRow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on React, Next.js, NestJS, AWS and building software with AI.",
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader
        label="cat ./blog/*.mdx"
        title="Blog"
        intro="Notes from the work: React and Next.js, NestJS on AWS, and building software with AI."
      />
      <div className="border-t border-border">
        {posts.map((p) => (
          <PostRow key={p.slug} post={p} />
        ))}
      </div>
    </>
  );
}
