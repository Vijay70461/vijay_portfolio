import { notFound } from "next/navigation";
import { getPost, getPostList } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `Article by ${site.name}`;

export function generateStaticParams() {
  return getPostList().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return ogImage({
    eyebrow: `Writing · ${formatDate(post.date)} · ${post.readingTime} min read`,
    title: post.title,
  });
}
