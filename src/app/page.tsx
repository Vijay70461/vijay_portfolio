import type { Metadata } from "next";
import { getPosts, getProjects, toSummary } from "@/lib/content";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { JsonLd, pageMetadata } from "@/lib/seo";
import {
  ContactCta,
  Experience,
  Hero,
  LatestPosts,
  SelectedWork,
  Skills,
  Testimonials,
} from "@/components/sections/home";

export const metadata: Metadata = pageMetadata({ path: "/", description: site.description });

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  jobTitle: site.title,
  description: site.description,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: site.location.split(",")[0], addressCountry: "IN" },
  url: site.url,
  ...(site.photo ? { image: `${site.url}${site.photo}` } : {}),
  // The current role is listed first in experience.ts.
  worksFor: { "@type": "Organization", name: experience[0].company },
  knowsAbout: site.knowsAbout,
  knowsLanguage: site.languages,
  sameAs: [site.socials.linkedin, site.socials.github].filter(Boolean),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  author: { "@id": `${site.url}/#person` },
};

export default function HomePage() {
  const featured = getProjects()
    .filter((p) => p.featured)
    .slice(0, 3)
    .map(toSummary);
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <JsonLd data={personJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <Hero />
      <SelectedWork projects={featured} />
      <Experience />
      <Skills />
      <Testimonials />
      <LatestPosts posts={posts} />
      <ContactCta />
    </>
  );
}
