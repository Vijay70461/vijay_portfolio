import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProject, getProjects } from "@/lib/content";
import { site } from "@/data/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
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
  return pageMetadata({
    path: `/projects/${slug}`,
    title: `${project.title} (case study)`,
    description: project.summary,
    type: "article",
  });
}

const prose =
  "prose prose-neutral max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-3xl prose-p:leading-relaxed prose-a:text-accent prose-strong:text-fg prose-li:my-1";

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
  const { Content } = project;

  return (
    <article className="pt-10 sm:pt-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          author: { "@type": "Person", name: site.name, url: site.url },
          keywords: project.tags.join(", "),
          url: `${site.url}/projects/${slug}`,
        }}
      />

      <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> All projects
      </Link>

      <header className="mt-10 border-b border-border pb-10">
        <p className="text-sm text-subtle">
          {project.period} · {project.status}
        </p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl leading-[1.08] sm:text-5xl">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">{project.summary}</p>

        {project.highlights.length > 0 && (
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
            {project.highlights.map((h) => (
              <div key={h.label} className="rounded-xl border border-border bg-bg-elev p-4">
                <dt className="sr-only">{h.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight">{h.value}</span>
                  <span className="mt-1 block text-sm text-muted">{h.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
        <div className={`${prose} max-w-[720px]`}>
          <Content />
        </div>

        <aside className="order-first lg:order-none">
          <dl className="space-y-5 rounded-xl border border-border bg-bg-elev p-6 text-sm lg:sticky lg:top-24">
            <div>
              <dt className="text-subtle">Role</dt>
              <dd className="mt-1 font-medium">{project.role}</dd>
            </div>
            <div>
              <dt className="text-subtle">Timeline</dt>
              <dd className="mt-1">{project.period}</dd>
            </div>
            <div>
              <dt className="text-subtle">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs text-muted">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            {(project.repo || project.demo) && (
              <div className="flex flex-col gap-2 border-t border-border pt-5">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="link flex w-fit items-center gap-1.5">
                    <ExternalLink className="size-4" /> Live demo
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="link flex w-fit items-center gap-1.5">
                    <GithubIcon className="size-4" /> Source code
                  </a>
                )}
              </div>
            )}
          </dl>
        </aside>
      </div>

      {next && next.slug !== slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between border-t border-border pt-8"
        >
          <span>
            <span className="block text-sm text-subtle">Next project</span>
            <span className="mt-1 block font-display text-2xl transition-colors sm:text-3xl group-hover:text-accent">
              {next.title}
            </span>
          </span>
          <ArrowRight className="size-6 text-muted transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
