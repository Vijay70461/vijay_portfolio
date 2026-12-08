import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { getPosts, getProjects, toSummary } from "@/lib/content";
import { profile, site } from "@/data/site";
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
  "@id": `${siteUrl}/#person`,
  name: site.name,
  jobTitle: site.title,
  description: site.description,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.countryCode },
  url: siteUrl,
  ...(site.photo ? { image: `${siteUrl}${site.photo}` } : {}),
  worksFor: { "@type": "Organization", name: profile.companyLegalName },
  knowsAbout: site.knowsAbout,
  knowsLanguage: site.languages,
  sameAs: [site.socials.linkedin, site.socials.github].filter(Boolean),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: siteUrl,
  author: { "@id": `${siteUrl}/#person` },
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
