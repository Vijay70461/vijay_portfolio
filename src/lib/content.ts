import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import GithubSlugger from "github-slugger";
import { z } from "zod";
import { customComponentNames } from "@/mdx-components";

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
  /** Set when a post is meaningfully revised; used for dateModified and the sitemap. */
  updated: z.iso.date().optional(),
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

/**
 * Every .mdx file must be in the registry above and every registry slug must
 * match a file, or reading time and the table of contents (read from the file)
 * would quietly go missing. Checked in development and at build time only:
 * deployed functions don't ship src/content.
 */
function checkRegistry(kind: string, slugs: string[]) {
  if (process.env.NODE_ENV !== "development" && process.env.NEXT_PHASE !== "phase-production-build") return;
  const dir = path.join(process.cwd(), "src/content", kind);
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.slice(0, -4));
  const unregistered = files.filter((f) => !slugs.includes(f));
  const missing = slugs.filter((s) => !files.includes(s));
  if (unregistered.length || missing.length) {
    throw new Error(
      `src/lib/content.ts registry and src/content/${kind} don't match.` +
        (unregistered.length ? ` Not registered: ${unregistered.join(", ")}.` : "") +
        (missing.length ? ` No file for: ${missing.join(", ")}.` : ""),
    );
  }
}
checkRegistry(
  "projects",
  projectEntries.map((e) => e.slug),
);
checkRegistry(
  "blog",
  postEntries.map((e) => e.slug),
);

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

/** Title, date and slug only; reads no files. */
export function getPostList(): PostSummary[] {
  return postSummaries.map(({ Content: _content, ...rest }) => rest);
}

/** The newest publish or revision date across published posts (YYYY-MM-DD), for the sitemap and RSS. */
export function latestPostDate(): string | undefined {
  return postSummaries
    .map((p) => p.updated ?? p.date)
    .sort()
    .at(-1);
}

/** Heading text as rehype-slug sees it: inline markdown removed. */
function plainHeading(md: string) {
  return md
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // links and images -> their text
    .replace(/`([^`]*)`/g, "$1") // inline code
    .replace(/(\*\*|__)(.+?)\1/g, "$2") // bold
    .replace(/(\*|_)(.+?)\1/g, "$2") // italic
    .trim();
}

/**
 * The MDX source without its `export const meta = {...}` block. Braces are
 * counted (so nested objects are fine) and braces inside quoted text are ignored.
 */
function withoutMeta(src: string) {
  const start = src.search(/export const meta\s*=\s*\{/);
  if (start === -1) return src;
  let depth = 0;
  let quote: string | null = null;
  for (let i = src.indexOf("{", start); i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === "\\")
        i++; // skip the escaped character
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) {
      const end = src[i + 1] === ";" ? i + 2 : i + 1;
      return src.slice(0, start) + src.slice(end);
    }
  }
  return src;
}

/** Self-closing tags of the custom components posts can use (from mdx-components.tsx). */
const MDX_COMPONENT_TAGS = customComponentNames.length
  ? new RegExp(`<(?:${customComponentNames.join("|")})\\b[\\s\\S]*?\\/>`, "g")
  : /(?!)/g; // no custom components: match nothing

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
  const body = withoutMeta(raw.replace(/\r\n/g, "\n")).replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  // Code blocks are neither sections nor reading.
  const prose = body.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, "");
  // Count words of prose only: no imports and none of the MDX components' props
  // (known components only, so text like "Promise<Response>" is left alone).
  const words = prose
    .replace(/^import .*$/gm, "")
    .replace(MDX_COMPONENT_TAGS, "")
    .split(/\s+/)
    .filter(Boolean).length;
  // rehype-slug numbers repeated ids across all heading levels in page order,
  // so every heading goes through the slugger; only h2s go in the TOC.
  const slugger = new GithubSlugger();
  const toc: { id: string; text: string }[] = [];
  for (const [, hashes, heading] of prose.matchAll(/^(#{1,6}) (.+)$/gm)) {
    const text = plainHeading(heading);
    const id = slugger.slug(text);
    if (hashes.length === 2) toc.push({ text, id });
  }
  return { readingTime: Math.max(1, Math.round(words / 220)), toc };
}

const postCache = new Map<string, Post>();

function toPost(summary: PostSummary & { Content: ComponentType }): Post {
  let post = postCache.get(summary.slug);
  if (!post) {
    post = { ...summary, ...analyze(summary.slug) };
    postCache.set(summary.slug, post);
  }
  return post;
}

/** Published posts, newest first, with reading time and table of contents. */
export function getPosts(): Post[] {
  return postSummaries.map(toPost);
}

/** Unknown slugs return undefined without reading any file. */
export function getPost(slug: string): Post | undefined {
  const summary = postSummaries.find((p) => p.slug === slug);
  return summary && toPost(summary);
}

/** Project data without the MDX component, safe to pass to Client Components. */
export type ProjectSummary = ProjectMeta & { slug: string };

export function toSummary({ Content: _content, ...rest }: Project): ProjectSummary {
  return rest;
}
