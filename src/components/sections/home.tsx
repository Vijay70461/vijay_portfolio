import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/effects";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  ButtonLink,
  PostRow,
  ProjectCard,
  SectionHeading,
} from "@/components/ui";
import type { Post, ProjectSummary } from "@/lib/content";

export function Avatar({
  size = 112,
  rounded = "full",
}: {
  size?: number;
  rounded?: "full" | "xl";
}) {
  const shape = rounded === "full" ? "rounded-full" : "rounded-2xl";
  return site.photo ? (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden ${shape} border border-border bg-gradient-to-b from-accent-soft to-bg-elev`}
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
      className={`grid shrink-0 place-items-center ${shape} border border-border bg-bg-elev text-3xl font-semibold text-accent`}
    >
      {site.initials}
    </div>
  );
}

/** Large portrait for the hero, with a small caption card. */
function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-accent-soft via-bg-elev to-bg-elev">
        {site.photo ? (
          <Image
            src={site.photo}
            alt={`Photo of ${site.name}`}
            fill
            sizes="(min-width: 1024px) 380px, 80vw"
            priority
            className="object-cover object-top"
          />
        ) : (
          <div className="grid h-full place-items-center text-6xl font-semibold text-accent">
            {site.initials}
          </div>
        )}
      </div>
      <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border border-border bg-bg-elev/95 px-4 py-3 shadow-lg backdrop-blur">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
        </span>
        <p className="text-sm">
          <span className="font-medium">Open to new roles</span>
          <span className="text-muted"> · full stack / frontend</span>
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_380px] lg:gap-16 lg:pb-28 lg:pt-24">
      <div>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-4" /> {site.location}
        </p>
        <h1 className="font-display mt-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
          {site.name}
        </h1>
        <p className="mt-4 text-xl text-muted sm:text-2xl">
          {site.title} · <span className="text-fg">{site.stack}</span>
        </p>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed">{site.intro}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink href="/projects">
            See my work <ArrowRight className="size-4" />
          </ButtonLink>
          <ButtonLink href={site.resume} variant="ghost">
            <Download className="size-4" /> Resume
          </ButtonLink>
          <div className="ml-1 flex items-center gap-1">
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="grid size-10 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-fg"
            >
              <Mail className="size-[18px]" />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-10 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-fg"
            >
              <LinkedinIcon className="size-[18px]" />
            </a>
            {site.socials.github && (
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-10 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-fg"
              >
                <GithubIcon className="size-[18px]" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-12 max-w-2xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
          <span className="font-medium text-fg">Now:</span> {site.now.text}{" "}
          <span className="text-subtle">(updated {site.now.updated})</span>
        </p>
      </div>
      <Portrait />
    </section>
  );
}

export function SelectedWork({ projects }: { projects: ProjectSummary[] }) {
  return (
    <section className="py-14">
      <SectionHeading
        title="Selected work"
        action={{ href: "/projects", text: "All projects" }}
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 60} className="h-full">
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="py-14">
      <SectionHeading title="Experience" />
      {experience.map((job) => (
        <div
          key={job.company}
          className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-12"
        >
          <div>
            <p className="text-lg font-semibold tracking-tight">
              {job.company}
            </p>
            <p className="text-muted">{job.role}</p>
            <p className="mt-1 text-sm text-subtle">
              {job.period} · {job.location}
            </p>
          </div>
          <div>
            <p className="leading-relaxed text-muted">{job.summary}</p>
            <ol className="mt-7 space-y-6 border-l border-border">
              {job.milestones.map((m) => (
                <li key={m.text} className="relative pl-6">
                  <span
                    aria-hidden
                    className="absolute -left-[4.5px] top-2 size-2 rounded-full bg-accent"
                  />
                  <p className="text-sm font-medium text-subtle">{m.period}</p>
                  <p className="mt-1 leading-relaxed">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </section>
  );
}

export function Skills() {
  return (
    <section className="py-14">
      <SectionHeading title="Skills & tools" />
      <div className="grid gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div
            key={g.group}
            className="rounded-xl border border-border bg-bg-elev p-5"
          >
            <h3 className="flex items-baseline justify-between font-semibold tracking-tight">
              {g.group}
              {"note" in g && (
                <span className="text-xs font-normal text-subtle">
                  {g.note}
                </span>
              )}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {g.items.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="py-14">
      <SectionHeading title="What colleagues say" />
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-xl border border-border bg-bg-elev p-6"
          >
            <blockquote className="text-lg leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-sm">
              {t.href ? (
                <a
                  href={t.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link font-medium"
                >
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
    <section className="py-14">
      <SectionHeading
        title="Writing"
        action={{ href: "/blog", text: "All posts" }}
      />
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
    <section className="py-14">
      <div className="grid items-center gap-8 rounded-2xl border border-border bg-bg-elev p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl">
            Hiring, or have something to build?
          </h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m open to full stack and frontend roles. Email is the fastest
            way to reach me.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${site.email}`}>
            <Mail className="size-4" /> Email me
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Contact form
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
