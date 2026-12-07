import { getProject, getProjects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project case study by Vijay Narola";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return ogImage({
    eyebrow: "Case study",
    title: project?.title ?? "Project",
    subtitle: project ? project.tags.slice(0, 5).join(" · ") : undefined,
  });
}
