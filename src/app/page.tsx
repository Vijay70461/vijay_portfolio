import { getPosts, getProjects } from "@/lib/content";
import { site } from "@/data/site";
import {
  ContactCta,
  Experience,
  FeaturedProjects,
  Hero,
  LatestPosts,
  Skills,
} from "@/components/sections/home";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  url: site.url,
  ...(site.photo ? { image: `${site.url}${site.photo}` } : {}),
  sameAs: [site.socials.linkedin, site.socials.github].filter(Boolean),
};

export default function HomePage() {
  const featured = getProjects().filter((p) => p.featured).slice(0, 3);
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <FeaturedProjects projects={featured} />
      <Skills />
      <Experience />
      <LatestPosts posts={posts} />
      <ContactCta />
    </>
  );
}
