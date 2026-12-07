import type { Metadata } from "next";
import { Download } from "lucide-react";
import { site } from "@/data/site";
import { education } from "@/data/experience";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { Avatar } from "@/components/sections/home";
import { ButtonLink, SectionHeading } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About",
  description:
    "About Vijay Narola: full stack developer at Sigma Solve in Ahmedabad, India. Background, how I work, and answers to common questions.",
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
    q: "What kind of work does Vijay do?",
    a: `Full stack web development. Frontends in React and Next.js, backends in NestJS and Node.js, deployed on AWS. Recent work includes multi-tenant SaaS platforms, real-time dashboards and AI-powered features.`,
  },
  {
    q: "How much experience does Vijay have?",
    a: "3+ years building production React and Next.js applications at Sigma Solve, and 6+ months of hands-on backend ownership, including designing 13 NestJS microservices on AWS.",
  },
  {
    q: "Where is Vijay based?",
    a: `${site.location} (IST, UTC+5:30).`,
  },
  {
    q: "Is Vijay open to new roles?",
    a: "Yes, I'm open to full stack and frontend roles. The quickest way to reach me is email.",
  },
  {
    q: "How can I contact Vijay?",
    a: `Email ${site.email}, call ${site.phone}, message me on LinkedIn, or use the contact form on this site.`,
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
        <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          A bit about me
        </h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m {site.name}, a developer in {site.location}. I studied
              computer engineering at {education.school} and joined Sigma Solve
              in 2023 as a frontend developer.
            </p>
            <p className="text-muted">
              Most of my first three years went into React and Next.js:
              AI-powered SaaS products, IoT monitoring dashboards, healthcare
              tools and a route planner for a US trucking company. I got good at
              turning messy requirements (multi-tenant data, role-based access,
              payments, live updates) into screens that feel simple.
            </p>
            <p className="text-muted">
              In 2026 I moved into the backend. On the second phase of an
              enterprise platform I owned the whole stack, including 13 NestJS
              microservices that communicate through AWS SNS and SQS. It changed
              how I build frontends too: I now think about the queue and the
              database before I draw the first screen.
            </p>
            {/* TODO(Vijay): add a line about life outside work: a hobby, sport, something you're learning. */}
            <p className="text-muted">
              I speak {site.languages.slice(0, -1).join(", ")} and{" "}
              {site.languages.at(-1)}.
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
            <Avatar size={96} rounded="xl" />
            <p className="mt-5 text-lg font-semibold tracking-tight">
              {site.name}
            </p>
            <p className="text-muted">{site.title}</p>
            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              {[
                ["Based in", site.location],
                ["Works at", site.company],
                ["Experience", "Since Feb 2023"],
                ["Languages", site.languages.join(", ")],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-subtle">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={`mailto:${site.email}`}
              className="link mt-6 inline-block text-sm font-medium"
            >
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
                <span className="text-xl leading-none text-subtle transition-transform group-open:rotate-45">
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
