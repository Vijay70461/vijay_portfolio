import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  const links = [
    { label: "Email", href: `mailto:${site.email}` },
    { label: site.phone, href: site.phoneHref },
    { label: "LinkedIn", href: site.socials.linkedin },
    ...(site.socials.github ? [{ label: "GitHub", href: site.socials.github }] : []),
    { label: "Resume", href: site.resume },
    { label: "RSS", href: "/rss.xml" },
  ];
  return (
    <footer className="mt-28 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>
          © {site.name}. Designed and built in {site.location.split(",")[0]}.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              {l.href.startsWith("/") && !l.href.endsWith(".pdf") && !l.href.endsWith(".xml") ? (
                <Link href={l.href} className="link hover:text-fg">
                  {l.label}
                </Link>
              ) : (
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="link hover:text-fg"
                >
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
