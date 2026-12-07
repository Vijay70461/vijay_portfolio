import type { Metadata } from "next";
import { getProjects, toSummary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, ProjectCard } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: "Projects",
  description:
    "Case studies by Vijay Narola: an enterprise SaaS with 13 NestJS microservices, an AI pet-training app, healthcare IoT dashboards and a freight route planner.",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        intro="Client work from the last few years. The clients are under NDA, so names and screenshots are left out, but the problems, my role and the engineering are real."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {getProjects().map((p, i) => (
          <ProjectCard key={p.slug} project={toSummary(p)} index={i} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
