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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  resume: "/resume.pdf",
  // Path to a photo in /public, or null to show the initials instead.
  photo: "/images/vijay-portrait.webp" as string | null,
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
