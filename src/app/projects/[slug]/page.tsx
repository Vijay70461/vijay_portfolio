import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getProject, getProjects, type Project } from "@/lib/content";
import { pageLabel, site } from "@/data/site";
import { ArticleBody, ArticleHeader, BackLink } from "@/components/article";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { GithubIcon } from "@/components/icons";

// Every real slug is prerendered by generateStaticParams (unknown ones render on
// demand and 404). Turns off the instant-navigation check for this route: the page
// awaits params outside Suspense, so navigations wait for the server.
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
          { name: pageLabel("/"), path: "/" },
          { name: pageLabel("/projects"), path: "/projects" },
          { name: project.title, path: `/projects/${slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          author: { "@type": "Person", name: site.name, url: siteUrl },
          keywords: project.tags.join(", "),
          url: `${siteUrl}/projects/${slug}`,
        }}
      />

      <BackLink href="/projects">All projects</BackLink>

      <ArticleHeader eyebrow={`${project.period} · ${project.status}`} title={project.title} intro={project.summary}>
        {project.highlights.length > 0 && (
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
            {project.highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse rounded-xl border border-border bg-bg-elev p-4">
                {/* Label first in the markup (dt before dd); shown under the value. */}
                <dt className="mt-1 text-sm text-muted">{h.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">{h.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </ArticleHeader>

      <ArticleBody asideWidth={280} proseExtra="prose-li:my-1" aside={<ProjectFacts project={project} />}>
        <Content />
      </ArticleBody>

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

/** Sidebar: role, timeline, stack and any public links. */
function ProjectFacts({ project }: { project: Project }) {
  return (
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
  );
}
