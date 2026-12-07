import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProject, getProjects } from "@/lib/content";
import { Tag } from "@/components/ui";
import { GithubIcon } from "@/components/icons";

// Every real slug is prerendered by generateStaticParams; unknown slugs only 404.
export const instant = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
  const { Content } = project;

  return (
    <article className="pt-12 sm:pt-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-sm text-muted hover:text-accent"
      >
        <ArrowLeft className="size-4" /> cd ../projects
      </Link>

      <header className="mt-8 border-b border-border pb-10">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">{"//"}</span> {project.status.toLowerCase()} · {project.period}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{project.summary}</p>

        <dl className="mt-8 grid gap-6 sm:grid-cols-[1fr_2fr]">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">Role</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </dd>
          </div>
        </dl>

        <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
          {project.highlights.map((h) => (
            <div key={h.label} className="bg-bg px-4 py-4">
              <dt className="sr-only">{h.label}</dt>
              <dd>
                <span className="block font-mono text-2xl font-semibold text-accent">{h.value}</span>
                <span className="mt-1 block text-xs text-muted sm:text-sm">{h.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        {(project.repo || project.demo) && (
          <div className="mt-6 flex gap-4 font-mono text-sm">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-accent">
                <ExternalLink className="size-4" /> live demo
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-accent">
                <GithubIcon className="size-4" /> source
              </a>
            )}
          </div>
        )}
      </header>

      <div className="prose prose-neutral mt-10 max-w-3xl dark:prose-invert prose-headings:tracking-tight prose-a:text-accent prose-strong:text-fg">
        <Content />
      </div>

      {next && next.slug !== slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-16 flex items-center justify-between rounded-xl border border-border p-6 transition-colors hover:border-accent/60"
        >
          <span>
            <span className="block font-mono text-xs text-muted">next project</span>
            <span className="mt-1 block text-lg font-semibold">{next.title}</span>
          </span>
          <ArrowRight className="size-5 text-accent transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
