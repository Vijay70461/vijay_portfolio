import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { PageHeader } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about full stack roles or projects.`,
};

export default function ContactPage() {
  const links = [
    { icon: <Mail className="size-4" />, label: site.email, href: `mailto:${site.email}` },
    { icon: <Phone className="size-4" />, label: site.phone, href: site.phoneHref },
    { icon: <LinkedinIcon className="size-4" />, label: "LinkedIn", href: site.socials.linkedin },
    ...(site.socials.github
      ? [{ icon: <GithubIcon className="size-4" />, label: "GitHub", href: site.socials.github }]
      : []),
  ];

  return (
    <>
      <PageHeader
        label="./contact --hello"
        title="Let's work together"
        intro="Hiring for a full stack or frontend role, or have a product in mind? Send a message. I usually reply within a day."
      />
      <div className="grid gap-12 md:grid-cols-[1fr_280px]">
        <ContactForm />
        <aside className="space-y-6">
          <div>
            <p className="mb-3 font-mono text-sm text-muted">
              <span className="text-accent">{"//"}</span> or reach me directly
            </p>
            <ul className="space-y-3 text-sm">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-muted hover:text-accent"
                  >
                    {l.icon} {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4 text-accent" /> {site.location} (IST, UTC+5:30)
          </p>
        </aside>
      </div>
    </>
  );
}
