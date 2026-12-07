import type { Metadata } from "next";
import { Download, GraduationCap, Award, Languages } from "lucide-react";
import { site } from "@/data/site";
import { Avatar } from "@/components/sections/home";
import { ButtonLink, PageHeader, SectionHeading, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: background, how I work, and the tools I use.`,
};

const values = [
  {
    title: "Ship, then sharpen",
    body: "I care about getting working software in front of people on time, then improving it with real feedback.",
  },
  {
    title: "Own the whole slice",
    body: "I started on the frontend and grew into the backend, so I think in features, from the UI down to the queue and the database.",
  },
  {
    title: "AI as a multiplier",
    body: "I use Claude daily as a pair programmer for generating code, debugging and reviewing architecture. Clear design keeps it fast and safe.",
  },
];

const tools = ["VS Code", "Claude", "Postman", "Jira", "Docker", "Sentry", "GitHub", "Firebase"];

export default function AboutPage() {
  return (
    <>
      <PageHeader label="whoami" title="About me" />

      <div className="grid gap-10 md:grid-cols-[1fr_200px]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I&apos;m <strong className="text-fg">{site.name}</strong>, a software engineer in{" "}
            {site.location}. For <strong className="text-fg">3+ years</strong> I&apos;ve built
            production React and Next.js applications at Sigma Solve: AI-powered SaaS products, IoT
            monitoring systems, healthcare platforms and logistics tools.
          </p>
          <p>
            Over the last <strong className="text-fg">6+ months</strong> I&apos;ve moved into full
            stack ownership. Most recently I designed and built{" "}
            <strong className="text-fg">13 NestJS microservices</strong> for an enterprise
            platform, connected through AWS SNS and SQS, with SES for email and S3 and Amplify for
            storage and deploys.
          </p>
          <p>
            I like products with real complexity: multi-tenant data, role-based access, real-time
            updates, payments. I enjoy turning that complexity into interfaces that feel simple.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href={site.resume}>
              <Download className="size-4" /> download resume
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              get in touch
            </ButtonLink>
          </div>
        </div>
        <div className="order-first md:order-none">
          <Avatar size={200} />
        </div>
      </div>

      <section className="py-16">
        <SectionHeading label="how I work" />
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border bg-bg-elev/70 p-6">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 py-8 md:grid-cols-3">
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm">
            <GraduationCap className="size-4 text-accent" /> Education
          </h3>
          <p className="mt-3 font-medium">B.E. Computer Engineering</p>
          <p className="text-sm text-muted">Gujarat Technological University · 2014–2019</p>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm">
            <Award className="size-4 text-accent" /> Recognition
          </h3>
          <p className="mt-3 font-medium">Consistent High Performer</p>
          <p className="text-sm text-muted">
            Sigma Solve · 2023–present. Mentored junior developers and consistently beat sprint goals.
          </p>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm">
            <Languages className="size-4 text-accent" /> Languages
          </h3>
          <p className="mt-3 text-muted">{site.languages.join(" · ")}</p>
        </div>
      </section>

      <section className="py-8">
        <SectionHeading label="tools I use" />
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </section>
    </>
  );
}
