import type { Metadata } from "next";
import { contactLinks, profile, site } from "@/data/site";
import { linkProps } from "@/lib/link-props";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description: `Contact ${site.name}, full stack developer in ${site.location}, about roles or projects. Email ${site.email}.`,
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Get in touch"
        intro={`${profile.openTo ? `Hiring for ${profile.openTo}, or have` : "Have"} a product in mind? Write to me here, or use any of the contact details listed.`}
      />
      <div className="grid gap-14 md:grid-cols-[1fr_240px]">
        <ContactForm />
        <aside>
          <dl className="space-y-5 text-sm">
            {contactLinks.map((l) => (
              <div key={l.id}>
                <dt className="text-subtle">{l.label}</dt>
                <dd className="mt-0.5">
                  <a {...linkProps(l.href)} className="link">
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
