import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import GithubSlugger from "github-slugger";
import { z } from "zod";

import * as enterprise from "@/content/projects/enterprise-performance-saas.mdx";
import * as petTraining from "@/content/projects/ai-pet-training-platform.mdx";
import * as healthcare from "@/content/projects/healthcare-iot-monitoring.mdx";
import * as freight from "@/content/projects/freight-route-planning.mdx";
import * as brokerage from "@/content/projects/freight-brokerage-platform.mdx";

import * as postNest from "@/content/blog/nestjs-microservices-with-claude.mdx";
import * as postStreaming from "@/content/blog/streaming-ai-chat-nextjs.mdx";
import * as postRbac from "@/content/blog/multi-tenant-rbac-cognito-react.mdx";
import * as postStripe from "@/content/blog/stripe-subscriptions-nextjs-webhooks.mdx";
import * as postRealtime from "@/content/blog/realtime-dashboards-socketio-react.mdx";

/**
 * To add content: create an .mdx file with `export const meta = {...}`
 * in src/content/{projects,blog}, then add one line to the registry below.
 * Each `meta` is validated, so a typo or missing field fails the build.
 */

const projectMetaSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  role: z.string().min(1),
  period: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  featured: z.boolean(),
  status: z.string().min(1),
  order: z.number().int(),
  highlights: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })),
  repo: z.url().optional(),
  demo: z.url().optional(),
});

const postMetaSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.iso.date(),
  tags: z.array(z.string().min(1)).min(1),
  draft: z.boolean().optional(),
});

export type ProjectMeta = z.infer<typeof projectMetaSchema>;
export type PostMeta = z.infer<typeof postMetaSchema>;

type RawModule = { default?: unknown; meta?: unknown };

function load<S extends z.ZodType>(kind: string, modules: Record<string, RawModule>, schema: S) {
  return Object.entries(modules).map(([slug, m]) => {
    const parsed = schema.safeParse(m.meta);
    if (!parsed.success) {
      const problems = parsed.error.issues.map((i) => `${i.path.join(".") || "meta"}: ${i.message}`).join("; ");
      throw new Error(`Invalid meta in src/content/${kind}/${slug}.mdx: ${problems}`);
    }
    if (typeof m.default !== "function") {
      throw new Error(`src/content/${kind}/${slug}.mdx has no default export.`);
    }
    return { slug, meta: parsed.data as z.infer<S>, Content: m.default as ComponentType };
  });
}

const projectEntries = load(
  "projects",
  {
    "enterprise-performance-saas": enterprise,
    "ai-pet-training-platform": petTraining,
    "healthcare-iot-monitoring": healthcare,
    "freight-route-planning": freight,
    "freight-brokerage-platform": brokerage,
  },
  projectMetaSchema,
);

const postEntries = load(
  "blog",
  {
    "nestjs-microservices-with-claude": postNest,
    "streaming-ai-chat-nextjs": postStreaming,
    "multi-tenant-rbac-cognito-react": postRbac,
    "stripe-subscriptions-nextjs-webhooks": postStripe,
    "realtime-dashboards-socketio-react": postRealtime,
  },
  postMetaSchema,
);

export type Project = ProjectMeta & { slug: string; Content: ComponentType };
export type PostSummary = PostMeta & { slug: string };
export type Post = PostSummary & {
  Content: ComponentType;
  readingTime: number;
  toc: { id: string; text: string }[];
};

const projects: Project[] = projectEntries
  .map(({ slug, meta, Content }) => ({ ...meta, slug, Content }))
  .sort((a, b) => a.order - b.order);

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Published posts, newest first, without anything that needs the source file. */
const postSummaries: (PostSummary & { Content: ComponentType })[] = postEntries
  .filter(({ meta }) => !meta.draft)
  .map(({ slug, meta, Content }) => ({ ...meta, slug, Content }))
  .sort((a, b) => b.date.localeCompare(a.date));

/** Title, date and slug only. Cheap: safe for request-time code like the chat route. */
export function getPostList(): PostSummary[] {
  return postSummaries.map(({ Content: _content, ...rest }) => {
    void _content;
    return rest;
  });
}

/** Reads the MDX source for reading time and the table of contents. */
function analyze(slug: string) {
  let raw: string;
  try {
    raw = fs.readFileSync(path.join(process.cwd(), "src/content/blog", `${slug}.mdx`), "utf8");
  } catch (err) {
    // Pages are prerendered at build time, so a missing file must fail the build.
    if (process.env.NEXT_PHASE === "phase-production-build") throw err;
    console.error(`[content] could not read src/content/blog/${slug}.mdx`, err);
    raw = "";
  }
  const body = raw
    .replace(/\r\n/g, "\n")
    .replace(/export const meta[\s\S]*?\n};?\n/, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const words = body.split(/\s+/).filter(Boolean).length;
  // Headings inside fenced code blocks are code, not sections.
  const prose = body.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, "");
  const slugger = new GithubSlugger();
  const toc = [...prose.matchAll(/^## (.+)$/gm)].map((match) => {
    const text = match[1].trim();
    return { text, id: slugger.slug(text) };
  });
  return { readingTime: Math.max(1, Math.round(words / 220)), toc };
}

let posts: Post[] | undefined;

export function getPosts(): Post[] {
  posts ??= postSummaries.map((p) => ({ ...p, ...analyze(p.slug) }));
  return posts;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

/** Project data without the MDX component, safe to pass to Client Components. */
export type ProjectSummary = ProjectMeta & { slug: string };

export function toSummary({ Content: _content, ...rest }: Project): ProjectSummary {
  void _content;
  return rest;
}
