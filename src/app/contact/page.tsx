import type { Metadata } from "next";
import { handleFromUrl, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description: `Contact ${site.name}, full stack developer in ${site.location}, about roles or projects. Email ${site.email}.`,
});

export default function ContactPage() {
  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Phone", value: site.phone, href: site.phoneHref },
    { label: "LinkedIn", value: handleFromUrl(site.socials.linkedin), href: site.socials.linkedin },
    ...(site.socials.github
      ? [{ label: "GitHub", value: handleFromUrl(site.socials.github), href: site.socials.github }]
      : []),
  ];

  return (
    <>
      <PageHeader
        title="Get in touch"
        intro="Hiring for a full stack or frontend role, or have a product in mind? Write to me here or use any of the details on the right."
      />
      <div className="grid gap-14 md:grid-cols-[1fr_240px]">
        <ContactForm />
        <aside>
          <dl className="space-y-5 text-sm">
            {links.map((l) => (
              <div key={l.label}>
                <dt className="text-subtle">{l.label}</dt>
                <dd className="mt-0.5">
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="link"
                  >
                    {l.value}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-subtle">Location</dt>
              <dd className="mt-0.5">
                {site.location} ({site.timezone})
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
