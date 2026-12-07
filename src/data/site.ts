export const site = {
  name: "Vijay Narola",
  shortName: "Vijay",
  initials: "VN",
  title: "AI-Enabled Full Stack Engineer",
  tagline:
    "I build production React & Next.js apps, and the NestJS + AWS services behind them.",
  description:
    "Vijay Narola: full stack engineer from Ahmedabad, India, building React, Next.js, NestJS and AWS applications.",
  location: "Ahmedabad, India",
  email: "vijayjnarola@gmail.com",
  phone: "+91 70461 78392",
  phoneHref: "tel:+917046178392",
  // Placeholder until a domain is chosen at launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  resume: "/resume.pdf",
  // Path to a photo in /public, or null to show the initials instead.
  photo: "/images/vijay.webp" as string | null,
  socials: {
    linkedin: "https://www.linkedin.com/in/vijay-narola-6292a4260",
    github: "https://github.com/Vijay70461" as string | null,
  },
  languages: ["English", "Hindi", "Gujarati"],
  stats: [
    { value: "3+", label: "years shipping frontend" },
    { value: "8+", label: "production apps" },
    { value: "13", label: "NestJS microservices" },
    { value: "15%", label: "logistics cost cut" },
  ],
} as const;

export const nav = [
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
] as const;
