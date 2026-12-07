import { getPost, getPostList } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Article by Vijay Narola";

export function generateStaticParams() {
  return getPostList().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return ogImage({
    eyebrow: post ? `Writing · ${formatDate(post.date)} · ${post.readingTime} min read` : "Writing",
    title: post?.title ?? "Article",
  });
}
