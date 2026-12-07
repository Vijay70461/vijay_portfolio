import type { Metadata } from "next";
import { getProjects, toSummary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, ProjectRow } from "@/components/ui";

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
      <div className="border-t border-border">
        {getProjects().map((p) => (
          <ProjectRow key={p.slug} project={toSummary(p)} />
        ))}
      </div>
    </>
  );
}
