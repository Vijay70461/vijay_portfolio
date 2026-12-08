import { site } from "@/data/site";

export function Footer() {
  const links = [
    { label: "Email", href: `mailto:${site.email}` },
    { label: site.phone, href: site.phoneHref },
    { label: "LinkedIn", href: site.socials.linkedin },
    ...(site.socials.github ? [{ label: "GitHub", href: site.socials.github }] : []),
    { label: "Resume", href: site.resume },
  ];
  return (
    <footer className="mt-28 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>
          © {site.name}. Designed and built in {site.city}.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {/* All external, mailto:, tel: or a file, so plain links (no client navigation). */}
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                // The resume downloads, as it does everywhere else on the site.
                download={l.href.endsWith(".pdf") ? "" : undefined}
                className="link hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
