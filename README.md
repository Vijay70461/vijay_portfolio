# Vijay Narola: Portfolio

Personal developer portfolio built with **Next.js 16 (App Router, Cache Components)**, **Tailwind CSS v4** and **MDX**. The full plan is in [PLAN.md](PLAN.md).

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
```

## Where things live

| What | Where |
|---|---|
| Name, title, contact, stats, photo, socials | `src/data/site.ts` |
| Skills | `src/data/skills.ts` |
| Experience and education | `src/data/experience.ts` |
| Testimonials (hidden until you add a real one) | `src/data/testimonials.ts` |
| "Now" line, intro text | `src/data/site.ts` (`now`, `intro`) |
| Project case studies | `src/content/projects/*.mdx` |
| Blog posts | `src/content/blog/*.mdx` |
| Content registry (add new MDX files here) | `src/lib/content.ts` |
| Theme colors | `src/app/globals.css` (`:root` / `.dark`) |

### Add a project or post
1. Create `src/content/projects/my-project.mdx` (or `src/content/blog/my-post.mdx`) starting with `export const meta = { ... }`. Copy an existing file for the fields.
2. Register it in `src/lib/content.ts` with one import and one line in the registry.

Use `<Architecture title="..." layers={[...]} />` inside MDX for a diagram.

## Resume and photo
- Resume: `public/resume.pdf`. Replace the file to update it.
- Photo: `public/images/vijay-portrait.webp`, set via `photo` in `src/data/site.ts`

## Environment variables (set in Vercel at launch)

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Sends contact-form email. Without it, dev logs messages to the console and production shows an "email me directly" message. |
| `CONTACT_TO` | Optional; defaults to the email in `site.ts` |
| `CONTACT_FROM` | Optional; a sender on your verified Resend domain (defaults to `onboarding@resend.dev`) |
| `NEXT_PUBLIC_SITE_URL` | Your final domain, used for SEO, the sitemap and RSS |
| `GOOGLE_SITE_VERIFICATION` | Optional; the code from Google Search Console's "HTML tag" method |

## Deploy
Push to GitHub, import the repo in Vercel, add the env vars above and deploy.
