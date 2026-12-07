# Developer Portfolio — Project Plan

## 1. Goals
- Show who you are, what you build and how to reach you, all within 10 seconds of landing.
- Present projects as short case studies (problem → approach → result), not just screenshots.
- Rank well in search, load fast (Lighthouse 95+ on every metric), and be easy to update by editing Markdown.

## 2. Tech stack
| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | Static generation, SEO and image optimization built in |
| Styling | **Tailwind CSS v4** + CSS variables for theme tokens | Fast to build with and easy to theme |
| Content | **MDX** files in `/content` via `next-mdx-remote` or Velite | Projects and posts in Git, no CMS required |
| Code blocks | **Shiki** (rehype-pretty-code) | Syntax highlighting that matches the editor look |
| Animation | **Motion** (Framer Motion) | Page transitions, scroll reveals |
| Dark mode | **next-themes** | No flash on load, follows the system setting |
| Contact form | **Server Action + Resend** (with Zod validation + honeypot + rate limit) | No third-party form widget |
| Icons | lucide-react + simple-icons for tech logos | |
| Analytics | Vercel Analytics or Plausible | Privacy-friendly |
| Hosting | **Vercel** + custom domain | Free tier, preview deploy for every push |
| Quality | ESLint, Prettier, TypeScript strict | |

## 3. Design direction: "Developer's Workspace"
Since you said *surprise me*: a look inspired by code editors and terminals, polished rather than gimmicky.

- **Dark by default** (near-black `#0B0D10`), plus a warm paper-white light theme.
- **One accent color**, electric lime `#C6F432`, used sparingly for links, focus rings and the cursor.
- **Type:** *Geist Sans* for body text, *Geist Mono / JetBrains Mono* for labels, tags, dates and nav.
- **Signature details:**
  - A hero with a typed intro line and a blinking cursor (`> hi, I'm <name>_`)
  - A faint dotted grid background that shifts slightly with the mouse
  - **⌘K command palette** for site navigation, theme switching and copying your email (memorable, and useful)
  - Section labels styled as code comments (`// selected work`)
  - Project cards with a subtle glow on hover and tech-stack "chips"
  - An "Experience" timeline styled like a `git log`
- **Motion:** gentle fade-and-rise on scroll, shared-element transition from a project card to its detail page, all switched off under `prefers-reduced-motion`.

## 4. Site map
```
/                 Home: Hero · Featured projects (3) · Skills · Experience · Latest posts · Contact CTA
/projects         All projects, filterable by tech tag
/projects/[slug]  Case study: overview, role, stack, challenges, results, links, gallery
/blog             Post list with tags and reading time
/blog/[slug]      MDX post with table of contents and code highlighting
/about            Longer bio, photo, values, tools I use, resume download
/contact          Contact form + socials
/404              Custom terminal-style "command not found" page
```
Also: `sitemap.xml`, `robots.txt`, RSS feed (`/rss.xml`), dynamic Open Graph images per page (`next/og`).

## 5. Folder structure
```
/app
  layout.tsx, page.tsx, not-found.tsx
  projects/ blog/ about/ contact/
  api/og/ (OG images)    rss.xml/route.ts    sitemap.ts   robots.ts
/components
  ui/ (Button, Badge, Card, Input…)
  layout/ (Navbar, Footer, ThemeToggle, CommandPalette)
  sections/ (Hero, FeaturedProjects, Skills, Experience, LatestPosts)
  mdx/ (custom MDX components)
/content
  projects/*.mdx    blog/*.mdx
/data
  site.ts (name, bio, socials)   experience.ts   skills.ts
/lib
  content.ts (loaders, types)   actions/contact.ts   utils.ts
/public
  images/   resume.pdf
```

## 6. Content model (MDX frontmatter)
**Project**
```yaml
title, slug, summary, cover, tags: [Next.js, Postgres], role, year,
featured: true, repo, demo, status: live | archived
```
**Post**
```yaml
title, slug, description, date, tags, draft: false, cover?
```
Reading time and table of contents are generated automatically.

## 7. Build phases

| Phase | Work | Estimate |
|---|---|---|
| **0. Setup** | Scaffold Next.js + TS + Tailwind, ESLint/Prettier, Git repo, deploy an empty site to Vercel | 0.5 day |
| **1. Design system** | Color/type tokens, dark/light theme, base UI components, layout (nav, footer, grid background) | 1 day |
| **2. Home page** | Hero with typed intro, featured projects, skills, experience timeline, CTA | 1.5 days |
| **3. Projects** | MDX pipeline, list page with tag filter, case-study template, image gallery | 1.5 days |
| **4. Blog** | Post list, MDX rendering, Shiki highlighting, table of contents, reading time, RSS | 1 day |
| **5. About + Contact** | About page, resume download, contact form (Server Action, Zod, Resend, honeypot, rate limit, success/error states) | 1 day |
| **6. Polish** | Command palette, page transitions, scroll animations, 404 page, reduced-motion handling | 1 day |
| **7. SEO & performance** | Metadata, OG images, sitemap, robots, JSON-LD (Person), image optimization, Lighthouse pass | 0.5 day |
| **8. Accessibility & QA** | Keyboard navigation, focus states, contrast, screen-reader labels, mobile/tablet/desktop testing | 0.5 day |
| **9. Launch** | Custom domain, env vars (Resend key), analytics, final content | 0.5 day |

**Total: about 9 working days** (shorter with placeholder content, longer while writing real case studies).

## 8. Definition of done
- [ ] Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO on mobile
- [ ] Fully responsive from 360px up
- [ ] Contact form delivers email, and rejects spam and invalid input
- [ ] Adding a project or post needs only one new `.mdx` file
- [ ] No layout shift or theme flash on load
- [ ] Every page has a unique title, description and OG image

## 9. Content (from resume)

### Identity → `data/site.ts`
- **Name:** Vijay Narola
- **Title:** AI-Enabled Full Stack Engineer (React / Next.js · NestJS · AWS)
- **Location:** Ahmedabad, India
- **Hero line:** `> hi, I'm Vijay_` and then "I build production React & Next.js apps, and the NestJS + AWS services behind them."
- **Hero stats:** `3+ yrs` frontend · `8+` production apps · `13` NestJS microservices · `15%` logistics cost cut
- **Contact:** vijayjnarola@gmail.com · +91 70461 78392 · LinkedIn (linkedin.com/in/vijay-narola-6292a4260) · GitHub (still needed)
- **Photo:** profile photo on Home/About (you'll provide it; until then a monogram placeholder)
- **Languages:** English · Hindi · Gujarati

### Skills → `data/skills.ts` (shown as grouped chips with tech logos)
| Group | Items |
|---|---|
| Frontend | React 19, Next.js 14/15, TypeScript, JavaScript ES6+, TailwindCSS, Redux Toolkit, Zustand, TanStack Query, MUI, Shadcn UI, Radix UI |
| Backend | Node.js, Express.js, NestJS, REST, WebSocket / Socket.IO, JWT |
| Data | PostgreSQL, MySQL, MongoDB, Prisma, pgvector |
| Cloud / DevOps | AWS (S3, Amplify, Cognito, API Gateway, SNS, SQS, SES), Docker, Git |
| Integrations | Stripe, Clerk, Firebase, Sentry, Vercel AI SDK |
| AI workflow | Claude as a pair programmer for code generation, debugging and architecture |

### Experience → `data/experience.ts` (`git log` timeline)
```
* 2026-04  feat: full-stack ownership, 13 NestJS microservices + event-driven AWS (enterprise SaaS)
* 2025-06  feat: AI SaaS frontends with Stripe, Clerk and real-time chat
* 2024-03  feat: React + Google Maps route platform, 15% logistics cost reduction
* 2023-02  init: Software Engineer @ Sigma Solve Ltd., Ahmedabad
* 2019     chore: B.E. Computer Engineering, GTU (2014–2019)
```
Plus an award badge: *Consistent High Performer, Sigma Solve (2023–present), mentored junior developers.*

### Projects → `content/projects/*.mdx` (case-study format: problem → my role → what I built → result)
| # | Project | Stack | Featured | Angle |
|---|---|---|---|---|
| 1 | **Enterprise Performance Management SaaS** (Phases 1 + 2 combined) | React 19, NestJS, PostgreSQL, Prisma, AWS SNS/SQS/SES/S3/Amplify, pgvector | ★ | Grew from frontend dev to full-stack owner; 13 microservices; multi-tenant design with RBAC; AI summaries and semantic search |
| 2 | **AI Pet-Training Platform** | Next.js 15, Clerk, Stripe, WebSocket | ★ | "Talk to Luna" streaming chat with image and video input; full Stripe subscription lifecycle |
| 3 | **Healthcare IoT Monitoring Platform** | Next.js 14, Socket.IO, Firebase, Stripe | ★ | Real-time device alerts, role-based dashboards, audit logs |
| 4 | **Freight Route Planning System** (US trucking) | React, Google Maps API | | Multi-stop route planning; 15% lower logistics costs |

Each project gets an **architecture diagram** (made by us, no client code or screenshots needed). Targa Phase 2, for example, gets a diagram of the services connected by SNS and SQS. This makes the site stand out for a full-stack role.

### Blog: first post ideas
1. "Building 13 NestJS microservices with Claude as my pair programmer"
2. "Event-driven NestJS on AWS: SNS + SQS patterns that worked"
3. "Streaming AI chat UI in Next.js with WebSockets"
4. "Multi-tenant RBAC in React + NestJS"

## 10. Decisions
| Topic | Decision |
|---|---|
| Client projects | **Anonymized**: generic titles and our own architecture diagrams. No client names, screenshots, live links or client code. Project text must not name clients either. |
| Phone number | **Shown everywhere**: contact page, footer and the downloadable resume |
| Domain | **Decide at launch**: build on `*.vercel.app` first |
| Photo | **Yes**: you provide the photo; a monogram placeholder until then |
| Contact form | Server Action + Resend, delivers to **vijayjnarola@gmail.com** |
| Resume | `public/resume.pdf` is your current resume as-is |

## 11. Still needed (not blocking)
- GitHub username, plus any personal or side projects
- Profile photo (square, at least 800px)
- Resend API key, at launch only
