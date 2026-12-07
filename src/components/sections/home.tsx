import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { education, experience } from "@/data/experience";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/effects";
import { ButtonLink, PostRow, ProjectRow, SectionHeading } from "@/components/ui";
import type { Post, ProjectSummary } from "@/lib/content";

export function Avatar({ size = 112 }: { size?: number }) {
  return site.photo ? (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 overflow-hidden rounded-full border border-border bg-gradient-to-b from-accent-soft to-bg-elev"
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
      className="grid shrink-0 place-items-center rounded-full border border-border bg-bg-elev font-serif text-3xl text-accent"
    >
      {site.initials}
    </div>
  );
}

export function Hero() {
  return (
    <section className="pb-16 pt-14 sm:pb-24 sm:pt-24">
      <div className="flex items-center gap-4">
        <Avatar size={64} />
        <div className="text-sm leading-snug">
          <p className="font-medium">{site.title}</p>
          <p className="flex items-center gap-1 text-muted">
            <MapPin className="size-3.5" /> {site.location}
          </p>
        </div>
      </div>

      <h1 className="mt-10 font-serif text-6xl leading-[0.95] tracking-tight sm:text-8xl">
        {site.name}
      </h1>
      <p className="mt-4 text-xl text-muted sm:text-2xl">
        Full stack developer working with <span className="text-fg">{site.stack}</span>.
      </p>

      <p className="mt-8 max-w-2xl text-lg leading-relaxed">{site.intro}</p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <ButtonLink href="/projects">
          See my work <ArrowRight className="size-4" />
        </ButtonLink>
        <ButtonLink href={site.resume} variant="ghost">
          <Download className="size-4" /> Resume
        </ButtonLink>
        <a href={`mailto:${site.email}`} className="link ml-2 text-sm text-muted hover:text-fg">
          {site.email}
        </a>
      </div>

      <p className="mt-14 flex max-w-2xl gap-3 border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
        <span>
          <span className="font-medium text-fg">Now:</span> {site.now.text}{" "}
          <span className="text-subtle">(updated {site.now.updated})</span>
        </span>
      </p>
    </section>
  );
}

export function SelectedWork({ projects }: { projects: ProjectSummary[] }) {
  return (
    <section className="py-12">
      <SectionHeading title="Selected work" action={{ href: "/projects", text: "All projects" }} />
      <div className="-mt-7">
        {projects.map((p) => (
          <Reveal key={p.slug}>
            <ProjectRow project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="py-12">
      <SectionHeading title="Experience" />
      {experience.map((job) => (
        <div key={job.company} className="grid gap-6 sm:grid-cols-[180px_1fr] sm:gap-8">
          <div className="text-sm">
            <p className="font-medium">{job.company}</p>
            <p className="text-muted">{job.role}</p>
            <p className="mt-1 text-subtle">{job.period}</p>
          </div>
          <div>
            <p className="leading-relaxed text-muted">{job.summary}</p>
            <ol className="mt-6 space-y-5">
              {job.milestones.map((m) => (
                <li key={m.text} className="grid grid-cols-[48px_1fr] gap-3">
                  <span className="pt-0.5 text-sm tabular-nums text-subtle">{m.period}</span>
                  <span className="leading-relaxed">{m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
      <div className="mt-10 grid gap-6 border-t border-border pt-8 text-sm sm:grid-cols-[180px_1fr] sm:gap-8">
        <p className="font-medium">Education</p>
        <p className="text-muted">
          {education.degree}, {education.school} <span className="text-subtle">· {education.period}</span>
        </p>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="py-12">
      <SectionHeading title="What I work with" />
      <dl className="divide-y divide-border">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-8">
            <dt className="text-sm font-medium">
              {g.group}
              {"note" in g && <span className="ml-1.5 font-normal text-subtle">{g.note}</span>}
            </dt>
            <dd className="leading-relaxed text-muted">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="py-12">
      <SectionHeading title="Kind words" />
      <div className="grid gap-10 sm:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name}>
            <blockquote className="font-serif text-2xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm">
              {t.href ? (
                <a href={t.href} target="_blank" rel="noreferrer" className="link font-medium">
                  {t.name}
                </a>
              ) : (
                <span className="font-medium">{t.name}</span>
              )}
              <span className="text-muted">, {t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function LatestPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="py-12">
      <SectionHeading title="Writing" action={{ href: "/blog", text: "All posts" }} />
      <div className="-mt-6">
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
      <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
        Hiring, or have something to build?
      </h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        I&apos;m open to full stack and frontend roles. The fastest way to reach me is email.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <ButtonLink href={`mailto:${site.email}`}>{site.email}</ButtonLink>
        <ButtonLink href="/contact" variant="ghost">
          Contact form
        </ButtonLink>
      </div>
    </section>
  );
}
