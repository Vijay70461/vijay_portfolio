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
  "prose prose-neutral max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-h2:text-3xl prose-p:leading-relaxed prose-a:text-accent prose-strong:text-fg prose-li:my-1";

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

      <header className="mt-10">
        <p className="text-sm text-subtle">
          {project.period} · {project.status}
        </p>
        <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">{project.summary}</p>

        <dl className="mt-10 grid gap-x-8 gap-y-5 border-y border-border py-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-subtle">Role</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-subtle">Stack</dt>
            <dd className="mt-1 leading-relaxed">{project.tags.join(", ")}</dd>
          </div>
          <div className="sm:col-span-3">
            <dt className="text-subtle">Key facts</dt>
            <dd className="mt-1 leading-relaxed">
              {project.highlights.map((h) => `${h.value} ${h.label}`).join(" · ")}
            </dd>
          </div>
        </dl>

        {(project.repo || project.demo) && (
          <div className="mt-6 flex gap-5 text-sm">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="link flex items-center gap-1.5">
                <ExternalLink className="size-4" /> Live demo
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="link flex items-center gap-1.5">
                <GithubIcon className="size-4" /> Source code
              </a>
            )}
          </div>
        )}
      </header>

      <div className={`${prose} mt-12`}>
        <Content />
      </div>

      {next && next.slug !== slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between border-t border-border pt-8"
        >
          <span>
            <span className="block text-sm text-subtle">Next project</span>
            <span className="mt-1 block font-serif text-3xl tracking-tight transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </span>
          <ArrowRight className="size-6 text-muted transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
