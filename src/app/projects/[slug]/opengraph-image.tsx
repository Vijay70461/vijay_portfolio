import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `Project case study by ${site.name}`;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return ogImage({
    eyebrow: "Case study",
    title: project.title,
    subtitle: project.tags.slice(0, 5).join(" · "),
  });
}
