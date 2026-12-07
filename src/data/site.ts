/**
 * The public URL used for canonical links, the sitemap, RSS, JSON-LD and OG images.
 * Order: NEXT_PUBLIC_SITE_URL, then Vercel's production domain, then localhost
 * (development only). A production build on Vercel without a valid https URL
 * fails instead of quietly publishing localhost links.
 */
function resolveSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "") || "http://localhost:3000";
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${raw}"`);
  }
  const onServer = typeof window === "undefined";
  if (onServer && process.env.VERCEL_ENV === "production" && url.protocol !== "https:") {
    throw new Error(
      `Site URL must be https in production (got "${raw}"). Set NEXT_PUBLIC_SITE_URL in Vercel.`,
    );
  }
  return url.origin;
}

export const site = {
  name: "Vijay Narola",
  shortName: "Vijay",
  initials: "VN",
  title: "Full Stack Developer",
  stack: "React, Next.js, NestJS and AWS",
  description:
    "Vijay Narola is a full stack developer in Ahmedabad, India, building production web apps with React, Next.js, NestJS and AWS. 3.6 years in frontend, 1.6+ years in backend, 8+ shipped products.",
  intro:
    "I build web products end to end. At Sigma Solve I've spent 3.6 years shipping the frontends of 8+ production apps in React and Next.js, and the last 1.6+ years working on the backend too, most recently designing 13 NestJS services that talk to each other over AWS SNS and SQS.",
  now: {
    text: "Extending a multi-tenant performance-management platform: React 19 on the front, NestJS services on AWS behind it.",
    updated: "Dec 2026",
  },
  location: "Ahmedabad, India",
  company: "Sigma Solve",
  email: "vijayjnarola@gmail.com",
  phone: "+91 70461 78392",
  phoneHref: "tel:+917046178392",
  url: resolveSiteUrl(),
  resume: "/resume.pdf",
  // Path to a photo in /public, or null to show the initials instead.
  photo: "/images/vijay.webp" as string | null,
  socials: {
    linkedin: "https://www.linkedin.com/in/vijay-narola-6292a4260",
    github: "https://github.com/Vijay70461" as string | null,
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

export const nav = [
  { href: "/projects", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
