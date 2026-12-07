"use client";

import { useState } from "react";
import type { ProjectSummary } from "@/lib/content";
import { ProjectCard } from "@/components/ui";

export function ProjectsGrid({ projects, tags }: { projects: ProjectSummary[]; tags: string[] }) {
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects;

  const chip = (label: string, value: string | null) => {
    const active = tag === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={active}
        onClick={() => setTag(value)}
        className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
          active ? "border-accent bg-accent-soft text-fg" : "border-border text-muted hover:text-fg"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <>
      <div role="group" aria-label="Filter by technology" className="mb-8 flex flex-wrap gap-2">
        {chip("all", null)}
        {tags.map((t) => chip(t, t))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} projects shown
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
        ))}
      </div>
    </>
  );
}
