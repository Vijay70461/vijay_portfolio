import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { proseClasses } from "@/components/ui";

/** Layout pieces shared by blog posts and project case studies. */

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
      <ArrowLeft className="size-4" /> {children}
    </Link>
  );
}

/** Eyebrow line, title and intro, with optional extras (e.g. highlight figures) below. */
export function ArticleHeader({
  eyebrow,
  title,
  intro,
  className = "",
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  intro: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header className={`mt-10 border-b border-border pb-10 ${className}`}>
      <p className="text-sm text-subtle">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl font-display text-4xl leading-[1.08] sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">{intro}</p>
      {children}
    </header>
  );
}

/** The MDX body in a readable column, with a sidebar (`aside`) beside it on large screens. */
export function ArticleBody({
  children,
  aside,
  asideWidth,
  proseExtra = "",
}: {
  children: ReactNode;
  aside: ReactNode;
  /** Sidebar width in px. Limited to these values so Tailwind finds both full class names below. */
  asideWidth: 240 | 280;
  /** Extra typography classes for this kind of article. */
  proseExtra?: string;
}) {
  const grid = asideWidth === 240 ? "lg:grid-cols-[minmax(0,1fr)_240px]" : "lg:grid-cols-[minmax(0,1fr)_280px]";
  return (
    <div className={`mt-12 grid gap-12 lg:gap-16 ${grid}`}>
      {/* min-w-0: without it, a wide code block stretches the grid column past the screen on phones. */}
      <div className={`${proseClasses} ${proseExtra} min-w-0 max-w-[720px]`}>{children}</div>
      {aside}
    </div>
  );
}
