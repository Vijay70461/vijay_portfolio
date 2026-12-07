import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { GlowCard } from "@/components/effects";
import type { Post, ProjectSummary } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function SectionHeading({
  label,
  title,
  action,
}: {
  label: string;
  title?: string;
  action?: { href: string; text: string };
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">{"//"}</span> {label}
        </p>
        {title && <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group flex shrink-0 items-center gap-1 font-mono text-sm text-muted hover:text-accent"
        >
          {action.text}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Tag({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs ${
        active ? "border-accent bg-accent-soft text-fg" : "border-border text-muted"
      }`}
    >
      {children}
    </span>
  );
}

export function PageHeader({ label, title, intro }: { label: string; title: string; intro?: ReactNode }) {
  return (
    <header className="pb-10 pt-16 sm:pt-24">
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">$</span> {label}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
    </header>
  );
}

export function ProjectCard({ project, index }: { project: ProjectSummary; index: number }) {
  return (
    <GlowCard className="h-full rounded-xl border border-border bg-bg-elev/70 transition-colors hover:border-accent/50">
      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.period}</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-1 font-mono text-xs text-accent">
          read case study <ArrowUpRight className="size-3.5" />
        </p>
      </Link>
    </GlowCard>
  );
}

export function PostRow({ post }: { post: Pick<Post, "slug" | "title" | "description" | "date" | "readingTime"> }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col gap-1 border-b border-border py-5 sm:flex-row sm:items-baseline sm:gap-6"
    >
      <time dateTime={post.date} className="w-28 shrink-0 font-mono text-xs text-muted">
        {formatDate(post.date)}
      </time>
      <div className="flex-1">
        <h3 className="font-medium transition-colors group-hover:text-accent">{post.title}</h3>
        <p className="mt-1 text-sm text-muted">{post.description}</p>
      </div>
      <span className="font-mono text-xs text-muted">{post.readingTime} min</span>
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
      ? "bg-accent text-accent-fg hover:opacity-90"
      : "border border-border text-fg hover:border-accent";
  const className = `inline-flex h-10 items-center gap-2 rounded-md px-4 font-mono text-sm font-medium transition ${cls}`;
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
