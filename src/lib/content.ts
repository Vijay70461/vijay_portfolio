import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import GithubSlugger from "github-slugger";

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
 */

export type ProjectMeta = {
  title: string;
  summary: string;
  role: string;
  period: string;
  tags: string[];
  featured: boolean;
  status: string;
  order: number;
  highlights: { value: string; label: string }[];
  repo?: string;
  demo?: string;
};

export type PostMeta = {
  title: string;
  description: string;
  date: string;
  tags: string[];
  draft?: boolean;
};

type MdxModule<M> = { default: ComponentType; meta: M };

const projectModules: Record<string, MdxModule<ProjectMeta>> = {
  "enterprise-performance-saas": enterprise as unknown as MdxModule<ProjectMeta>,
  "ai-pet-training-platform": petTraining as unknown as MdxModule<ProjectMeta>,
  "healthcare-iot-monitoring": healthcare as unknown as MdxModule<ProjectMeta>,
  "freight-route-planning": freight as unknown as MdxModule<ProjectMeta>,
  "freight-brokerage-platform": brokerage as unknown as MdxModule<ProjectMeta>,
};

const postModules: Record<string, MdxModule<PostMeta>> = {
  "nestjs-microservices-with-claude": postNest as unknown as MdxModule<PostMeta>,
  "streaming-ai-chat-nextjs": postStreaming as unknown as MdxModule<PostMeta>,
  "multi-tenant-rbac-cognito-react": postRbac as unknown as MdxModule<PostMeta>,
  "stripe-subscriptions-nextjs-webhooks": postStripe as unknown as MdxModule<PostMeta>,
  "realtime-dashboards-socketio-react": postRealtime as unknown as MdxModule<PostMeta>,
};

export type Project = ProjectMeta & { slug: string; Content: ComponentType };
export type Post = PostMeta & {
  slug: string;
  Content: ComponentType;
  readingTime: number;
  toc: { id: string; text: string }[];
};

export function getProjects(): Project[] {
  return Object.entries(projectModules)
    .map(([slug, m]) => ({ ...m.meta, slug, Content: m.default }))
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

function readRaw(slug: string) {
  try {
    return fs.readFileSync(path.join(process.cwd(), "src/content/blog", `${slug}.mdx`), "utf8");
  } catch {
    return "";
  }
}

export function getPosts(): Post[] {
  return Object.entries(postModules)
    .filter(([, m]) => !m.meta.draft)
    .map(([slug, m]) => {
      const raw = readRaw(slug);
      const body = raw.replace(/export const meta[\s\S]*?\n};\n/, "");
      const words = body.split(/\s+/).filter(Boolean).length;
      const slugger = new GithubSlugger();
      const toc = [...body.matchAll(/^## (.+)$/gm)].map((match) => ({
        text: match[1].trim(),
        id: slugger.slug(match[1].trim()),
      }));
      return {
        ...m.meta,
        slug,
        Content: m.default,
        readingTime: Math.max(1, Math.round(words / 220)),
        toc,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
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
