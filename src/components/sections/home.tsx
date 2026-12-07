import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { Reveal, Typed } from "@/components/effects";
import { ButtonLink, PostRow, ProjectCard, SectionHeading, Tag } from "@/components/ui";
import type { Post, Project } from "@/lib/content";

export function Avatar({ size = 112 }: { size?: number }) {
  return site.photo ? (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-accent-soft to-bg-elev"
    >
      <Image
        src={site.photo}
        alt={`Photo of ${site.name}`}
        fill
        sizes={`${size}px`}
        priority
        className="object-cover"
      />
    </div>
  ) : (
    <div
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="grid place-items-center rounded-2xl border border-border bg-bg-elev font-mono text-3xl font-bold text-accent"
    >
      {site.initials}
    </div>
  );
}

export function Hero() {
  return (
    <section className="pb-20 pt-16 sm:pt-28">
      <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-muted sm:text-base">
            <span className="text-accent">&gt;</span>{" "}
            <Typed text={`hi, I'm ${site.shortName.toLowerCase()}`} />
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            {site.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{site.tagline}</p>
          <p className="mt-4 flex items-center gap-1.5 font-mono text-sm text-muted">
            <MapPin className="size-4 text-accent" /> {site.location}
            <span className="mx-2 text-border">|</span>
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            open to opportunities
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects">
              view my work <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href={site.resume} variant="ghost">
              <Download className="size-4" /> resume
            </ButtonLink>
          </div>
        </div>
        <Avatar />
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="bg-bg px-5 py-5">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-mono text-3xl font-semibold text-accent">{s.value}</span>
              <span className="mt-1 block text-sm text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="py-16">
      <SectionHeading
        label="selected work"
        title="Products I've helped ship"
        action={{ href: "/projects", text: "all projects" }}
      />
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="py-16">
      <SectionHeading label="stack" title="Tools I use every day" />
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 50}>
            <h3 className="mb-3 font-mono text-sm">
              {g.group}
              {"note" in g && <span className="ml-2 text-muted">· {g.note}</span>}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const typeColor: Record<string, string> = {
  feat: "text-accent",
  perf: "text-sky-500",
  init: "text-amber-500",
  chore: "text-muted",
};

export function Experience() {
  return (
    <section className="py-16">
      <SectionHeading label="experience" title="git log --career" />
      <ol className="relative space-y-8 border-l border-border pl-6 font-mono text-sm">
        {experience.map((c, i) => (
          <li key={c.hash} className="relative">
            <Reveal delay={i * 40}>
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1 size-2.5 rounded-full border-2 border-bg bg-accent"
              />
              <p className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-amber-500">{c.hash}</span>
                <span className="text-muted">{c.date}</span>
              </p>
              <p className="mt-1 font-sans text-base">
                <span className={`font-mono ${typeColor[c.type]}`}>{c.type}:</span> {c.message}
              </p>
              {c.details && (
                <ul className="mt-2 space-y-1 font-sans text-sm text-muted">
                  {c.details.map((d) => (
                    <li key={d} className="before:mr-2 before:text-accent before:content-['+']">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function LatestPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="py-16">
      <SectionHeading label="writing" title="Latest posts" action={{ href: "/blog", text: "all posts" }} />
      <div className="border-t border-border">
        {posts.map((p) => (
          <PostRow key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section className="py-16">
      <Reveal>
        <div className="rounded-2xl border border-border bg-bg-elev p-8 sm:p-12">
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">{"//"}</span> what&apos;s next
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Have a product to build? Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            I&apos;m open to full stack and frontend roles, and to interesting freelance projects.
            I usually reply within a day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              get in touch <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="ghost">
              {site.email}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
