import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Post, ProjectSummary } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function SectionHeading({
  title,
  action,
}: {
  title: string;
  action?: { href: string; text: string };
}) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-border pb-4">
      <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
      {action && (
        <Link
          href={action.href}
          className="group flex shrink-0 items-center gap-1 text-sm text-muted hover:text-fg"
        >
          {action.text}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="text-xs text-subtle">{children}</span>;
}

/** Dot-separated list of tags, e.g. "React · NestJS · AWS". */
export function TagLine({ tags, max }: { tags: readonly string[]; max?: number }) {
  const shown = max ? tags.slice(0, max) : tags;
  return <p className="text-sm text-subtle">{shown.join(" · ")}</p>;
}

export function PageHeader({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <header className="pb-12 pt-16 sm:pt-24">
      <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
    </header>
  );
}

/** Project card used in grids (home page, projects page). */
export function ProjectCard({ project, index }: { project: ProjectSummary; index?: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-bg-elev p-6 transition hover:-translate-y-0.5 hover:border-fg/25 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.25)]"
    >
      <div className="flex items-center justify-between text-xs text-subtle">
        <span>{index !== undefined ? String(index + 1).padStart(2, "0") : project.status}</span>
        <span>{project.period}</span>
      </div>
      <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{project.title}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.slice(0, 4).map((t) => (
          <span key={t} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs text-muted">
            {t}
          </span>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-1 text-sm font-medium">
        Read case study
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </p>
    </Link>
  );
}

/** Editorial project row (used on the projects page). */
export function ProjectRow({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid gap-2 border-b border-border py-7 sm:grid-cols-[1fr_auto] sm:gap-8"
    >
      <div>
        <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent">
          {project.title}
          <ArrowUpRight className="ml-1 inline size-4 -translate-y-0.5 opacity-0 transition-opacity group-hover:opacity-100" />
        </h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-3">
          <TagLine tags={project.tags} max={5} />
        </div>
      </div>
      <p className="text-sm text-subtle sm:pt-1.5 sm:text-right">
        {project.period}
        <br className="hidden sm:block" />
        <span className="sm:hidden"> · </span>
        {project.role}
      </p>
    </Link>
  );
}

export function PostRow({
  post,
}: {
  post: Pick<Post, "slug" | "title" | "description" | "date" | "readingTime">;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-1 border-b border-border py-6 sm:grid-cols-[120px_1fr] sm:gap-8"
    >
      <time dateTime={post.date} className="text-sm text-subtle sm:pt-0.5">
        {formatDate(post.date)}
      </time>
      <div>
        <h3 className="text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-1.5 leading-relaxed text-muted">{post.description}</p>
        <p className="mt-2 text-xs text-subtle">{post.readingTime} min read</p>
      </div>
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
}) {
  const cls =
    variant === "primary"
      ? "bg-fg text-bg hover:opacity-85"
      : "border border-border text-fg hover:bg-accent-soft";
  const className = `inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition ${cls}`;
  return external || href.startsWith("mailto:") || href.startsWith("tel:") || href.endsWith(".pdf") ? (
    <a href={href} className={className} target={external ? "_blank" : undefined} rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
