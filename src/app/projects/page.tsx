import type { Metadata } from "next";
import { getAllTags, getProjects, toSummary } from "@/lib/content";
import { PageHeader } from "@/components/ui";
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies: enterprise SaaS, AI products, healthcare IoT and logistics, built with React, Next.js, NestJS and AWS.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="ls ./projects"
        title="Projects"
        intro="Selected client work from the last few years. Client names are kept private; the problems and the engineering are real."
      />
      <ProjectsGrid projects={getProjects().map(toSummary)} tags={getAllTags()} />
    </>
  );
}
