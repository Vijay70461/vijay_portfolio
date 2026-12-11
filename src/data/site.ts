import { monthYear, parseIsoDate } from "@/lib/format";

/**
 * Facts that appear in several places (the home page, About, skills, the chat
 * assistant, JSON-LD). Change them here and every page follows.
 */

/** First day of professional work (joined as a frontend developer). */
const STARTED = "2023-02-01";
/** When backend work started alongside frontend (month precision). */
const BACKEND_STARTED = "2025-06-01";

/**
 * Whole years and tenths from `isoDate` to the build date, rounded down: "3.8".
 * BUILD_DATE is set in next.config.ts for every build and dev server, so pages and the
 * chat agree until the next deploy. Don't switch this to Date.now() alone: prerendered
 * pages would keep the build-day figure while the chat counted to today.
 */
function yearsSince(isoDate: string) {
  const now = Date.parse(process.env.BUILD_DATE ?? "") || Date.now();
  const years = (now - parseIsoDate(isoDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  return (Math.floor(years * 10) / 10).toFixed(1);
}

export const profile = {
  frontendYears: yearsSince(STARTED),
  /** Backend work since BACKEND_STARTED (overlaps the frontend years). */
  backendYears: yearsSince(BACKEND_STARTED),
  /** First day of professional work, written out for people: "February 2023" and "Feb 2023". */
  startedOn: monthYear(STARTED, "long"),
  startedShort: monthYear(STARTED, "short"),
  shippedProducts: "8+",
  microservices: "13",
  company: "Sigma Solve",
  companyLegalName: "Sigma Solve Ltd.",
  /** The kind of roles you're open to, or null to hide every "open to roles" message. */
  openTo: "full stack and frontend roles" as string | null,
  /** A short form of `openTo` for tight spaces like the hero photo card. */
  openToShort: "full stack and frontend",
} as const;

const NAME = "Vijay Narola";
const LOCATION = "Ahmedabad, India";
const STACK = "React, Next.js, NestJS and AWS";

export const site = {
  name: NAME,
  shortName: "Vijay",
  initials: "VN",
  title: "AI-Augmented Full Stack Developer",
  stack: STACK,
  description: `${NAME} is an AI-augmented full stack developer in ${LOCATION}, building production web apps and AI features with ${STACK}. ${profile.frontendYears} years in frontend, ${profile.backendYears} years in backend, ${profile.shippedProducts} shipped products.`,
  intro: `I build web products end to end. At ${profile.company} I've spent ${profile.frontendYears} years shipping the frontends of ${profile.shippedProducts} production apps in React and Next.js, and the last ${profile.backendYears} years on the backend too — most recently a ${profile.microservices}-service NestJS platform on AWS, where services sit behind an API gateway and fan domain events out over SNS and SQS. I work AI-first with Claude Code, Cursor and Copilot, and I build AI features too: streaming LLM chat, tool-calling agents, RAG over pgvector, and a model gateway that switches providers and caps what each tenant spends.`,
  now: {
    text: "Extending a multi-tenant performance-management platform: React 19 on the front, NestJS services on AWS behind it.",
    updated: "Dec 2026",
  },
  location: LOCATION,
  timezone: "IST, UTC+5:30",
  city: "Ahmedabad",
  countryCode: "IN",
  company: profile.company,
  email: "vijayjnarola@gmail.com",
  phone: "+91 70461 78392",
  phoneHref: "tel:+917046178392",
  resume: "/vijay-narola-resume.pdf",
  // Name the file gets when downloaded. The old /resume.pdf URL redirects here (next.config.ts).
  resumeFileName: "Vijay-Narola-Resume.pdf",
  // Path to a photo in /public, or null to show the initials instead.
  photo: "/images/vijay.webp" as string | null,
  socials: {
    linkedin: "https://www.linkedin.com/in/vijay-narola-6292a4260",
    // Set to a profile URL to show the GitHub link again (hero, footer, contact page, JSON-LD).
    github: null as string | null,
  },
  languages: ["English", "Hindi", "Gujarati"],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "Microservices",
    "WebSockets",
    "Stripe",
  ],
} as const;

export type ContactLinkId = "email" | "phone" | "linkedin" | "github";

/** Ways to reach you, shared by the hero, the contact page and the footer. */
export const contactLinks: {
  id: ContactLinkId;
  label: string;
  value: string;
  href: string;
}[] = [
  { id: "email", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { id: "phone", label: "Phone", value: site.phone, href: site.phoneHref },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: handleFromUrl(site.socials.linkedin),
    href: site.socials.linkedin,
  },
  ...(site.socials.github
    ? [{ id: "github" as const, label: "GitHub", value: handleFromUrl(site.socials.github), href: site.socials.github }]
    : []),
];

/**
 * The site's top-level pages: the one list behind the navbar, the sitemap, the
 * command palette and the 404 page. `keywords` are extra search words for the palette.
 */
export const pages = [
  { href: "/", label: "Home", keywords: "start", inNav: false },
  { href: "/projects", label: "Projects", keywords: "work case studies", inNav: true },
  { href: "/blog", label: "Writing", keywords: "blog posts articles", inNav: true },
  { href: "/about", label: "About", keywords: "bio faq", inNav: true },
  { href: "/contact", label: "Contact", keywords: "email message hire", inNav: true },
] as const;

export type PageHref = (typeof pages)[number]["href"];

/** A page's name as shown everywhere (nav, titles, breadcrumbs). */
export function pageLabel(href: PageHref): string {
  return pages.find((p) => p.href === href)!.label;
}

export const nav = pages.filter((p) => p.inNav);

/** "vijay-narola-6292a4260" from a profile URL, for display. */
function handleFromUrl(url: string) {
  return new URL(url).pathname.replace(/^\/(in\/)?|\/$/g, "");
}
