import type { Metadata } from "next";
import { Download } from "lucide-react";
import { profile, site } from "@/data/site";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { Avatar } from "@/components/avatar";
import { ButtonLink, SectionHeading } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About",
  description: `About ${site.name}: full stack developer at ${profile.company} in ${site.location}. Background, how I work, and answers to common questions.`,
});

const principles = [
  {
    title: "Ship, then sharpen",
    body: "Working software in front of people beats a perfect plan. I'd rather release something small on time and improve it with real feedback.",
  },
  {
    title: "Own the whole feature",
    body: "Having worked on both sides, I think in features: the screen, the API, the queue and the table behind it. Fewer handoffs, fewer surprises.",
  },
  {
    title: "AI as a multiplier, not a crutch",
    body: "I use Claude every day for code generation, debugging and design reviews. It's only fast when the design is clear, so I put the thinking in first.",
  },
];

const faq = [
  {
    q: `What kind of work does ${site.shortName} do?`,
    a: "Full stack web development: frontends in React and Next.js, backends in NestJS and Node.js, deployed on AWS. Recent work includes multi-tenant SaaS platforms, real-time dashboards and AI-powered features.",
  },
  {
    q: `How much experience does ${site.shortName} have?`,
    a: `${profile.frontendYears} years building production React and Next.js applications at ${profile.company}, and ${profile.backendYears} years of backend work with Node.js and NestJS, including a ${profile.microservices}-service NestJS platform on AWS, where he is the top contributor across every repo.`,
  },
  {
    q: `Where is ${site.shortName} based?`,
    a: `${site.location} (${site.timezone}).`,
  },
  ...(profile.openTo
    ? [
        {
          q: `Is ${site.shortName} open to new roles?`,
          a: `Yes, he's open to ${profile.openTo}. Email is the quickest way to reach him.`,
        },
      ]
    : []),
  {
    q: `How can I contact ${site.shortName}?`,
    a: `Email ${site.email}, call ${site.phone}, send a message on LinkedIn, or use the contact form on this site.`,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <header className="pb-12 pt-16 sm:pt-24">
        <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">A bit about me</h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m {site.name}, a developer in {site.location}. I joined {profile.company} in {profile.startedOn} as
              a frontend developer.
            </p>
            <p className="text-muted">
              Most of my work has been in React and Next.js: AI-powered SaaS products, IoT monitoring dashboards,
              healthcare tools and a route planner for a US trucking company. I got good at turning messy requirements
              (multi-tenant data, role-based access, payments, live updates) into screens that feel simple.
            </p>
            <p className="text-muted">
              For the last {profile.backendYears} years I&apos;ve worked on the backend too. On the second phase of an
              enterprise platform I owned the whole stack, including {profile.microservices} NestJS services behind an
              API gateway, with domain events fanned out over SNS and SQS to the notification and real-time services. It
              changed how I build frontends too: I now think about the queue and the database before I draw the first
              screen.
            </p>
            <p className="text-muted">
              The AI side is the part I enjoy most: chat that streams token by token, agents that call real tools
              instead of guessing, search over embeddings, and spend limits so none of it runs away with the bill.
            </p>
            <p className="text-muted">
              I speak {site.languages.slice(0, -1).join(", ")} and {site.languages.at(-1)}.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={site.resume}>
              <Download className="size-4" /> Download resume
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Get in touch
            </ButtonLink>
          </div>
        </div>

        <aside className="order-first lg:order-none">
          <div className="rounded-2xl border border-border bg-bg-elev p-6">
            <Avatar size={96} preload />
            <p className="mt-5 text-lg font-semibold tracking-tight">{site.name}</p>
            <p className="text-muted">{site.title}</p>
            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              {[
                ["Based in", site.location],
                ["Works at", site.company],
                ["Frontend", `${profile.frontendYears} years`],
                ["Backend", `${profile.backendYears} years`],
                ["Languages", site.languages.join(", ")],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-subtle">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={`mailto:${site.email}`} className="link mt-6 inline-block text-sm font-medium">
              {site.email}
            </a>
          </div>
        </aside>
      </div>

      <section className="pt-20">
        <SectionHeading title="How I work" />
        <div className="grid gap-8 sm:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title}>
              <h3 className="font-medium">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-20">
        <SectionHeading title="Questions people ask" />
        <div className="divide-y divide-border">
          {faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none text-subtle transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
