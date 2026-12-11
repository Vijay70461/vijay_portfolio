import type { Metadata } from "next";
import { pageLabel, profile, site } from "@/data/site";
import { getProjects, toSummary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, ProjectCard } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: pageLabel("/projects"),
  description: `Case studies by ${site.name}: an enterprise SaaS with ${profile.microservices} NestJS microservices, an AI pet-training app, healthcare IoT dashboards and a freight route planner.`,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title={pageLabel("/projects")}
        intro="Client work from the last few years. The work is under NDA, so client names and screenshots are left out, but the problems, my role and the engineering are real."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {getProjects().map((p, i) => (
          <ProjectCard key={p.slug} project={toSummary(p)} index={i} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
