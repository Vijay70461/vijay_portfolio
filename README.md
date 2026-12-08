# Vijay Narola: Portfolio

Personal developer portfolio built with **Next.js 16 (App Router, Cache Components)**, **Tailwind CSS v4** and **MDX**.

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
npm run typecheck   # route types + tsc
npm run format    # format every file with Prettier
npm run format:check
npm run check     # format:check, lint and typecheck (what CI runs before the build)
```

## Where things live

| What                                                                                            | Where                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Years of experience, start date, company, "open to roles" (used everywhere, including the chat) | `src/data/site.ts` (`profile`)            |
| Name, title, contact, photo, socials                                                            | `src/data/site.ts` (`site`)               |
| Skills                                                                                          | `src/data/skills.ts`                      |
| Experience timeline                                                                             | `src/data/experience.ts`                  |
| Testimonials (hidden until you add a real one)                                                  | `src/data/testimonials.ts`                |
| "Now" line, intro text                                                                          | `src/data/site.ts` (`now`, `intro`)       |
| Project case studies                                                                            | `src/content/projects/*.mdx`              |
| Blog posts                                                                                      | `src/content/blog/*.mdx`                  |
| Content registry (add new MDX files here)                                                       | `src/lib/content.ts`                      |
| Theme colors                                                                                    | `src/app/globals.css` (`:root` / `.dark`) |

### Add a project or post

1. Create `src/content/projects/my-project.mdx` (or `src/content/blog/my-post.mdx`) starting with `export const meta = { ... }`. Copy an existing file for the fields.
2. Register it in `src/lib/content.ts` with one import and one line in the registry.

Use `<Architecture title="..." layers={[...]} />` inside MDX for a diagram.

## Resume and photo

- Resume: `public/vijay-narola-resume.pdf`, built from `resume/resume.html` (the command is at the top of that file). The old `/resume.pdf` URL redirects to it.
- Photo: `public/images/vijay.webp`, set via `photo` in `src/data/site.ts`

## Environment variables (set in Vercel at launch)

| Variable                   | Purpose                                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`           | Sends contact-form email. Without it, dev logs messages to the console and production shows an "email me directly" message.                 |
| `CONTACT_TO`               | Optional; defaults to the email in `site.ts`                                                                                                |
| `CONTACT_FROM`             | Optional; a sender on your verified Resend domain (defaults to `onboarding@resend.dev`)                                                     |
| (all)                      | Listed without values in `.env.example`; copy it to `.env.local` for local development.                                                     |
| `NEXT_PUBLIC_SITE_URL`     | Your final domain, used for SEO, the sitemap and RSS                                                                                        |
| `GOOGLE_SITE_VERIFICATION` | Optional; the code from Google Search Console's "HTML tag" method                                                                           |
| `CHAT_API_KEY`             | Turns on the "Ask about Vijay" chat assistant (a Groq API key by default). Without it, the chat button is hidden. Redeploy after adding it. |
| `CHAT_BASE_URL`            | Optional; any OpenAI-compatible API (defaults to `https://api.groq.com/openai/v1`)                                                          |
| `CHAT_MODEL`               | Optional; defaults to `openai/gpt-oss-20b`                                                                                                  |

### Chat assistant

- What it knows: `src/lib/chat/knowledge.ts` builds its instructions from `site.ts`, experience, skills, projects and posts, so updating those files updates the assistant.
- API route: `src/app/api/chat/route.ts` (validation, 20 messages per visitor per 10 minutes, streaming).
- UI: `src/components/chat/` (a small launcher; the panel downloads on first hover or click).

### Error reporting

Browser errors (error pages, uncaught errors, unhandled promise rejections) are sent to `/api/log` and appear in Vercel → Project → Logs as `[client-error]`.

## Deploy

Push to GitHub, import the repo in Vercel, add the env vars above and deploy.
