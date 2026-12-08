import { contactLinks, site } from "@/data/site";
import { linkProps } from "@/lib/link-props";

export function Footer() {
  const links = [
    // The phone number is shown as itself; the others by name.
    ...contactLinks.map((l) => ({ label: l.id === "phone" ? l.value : l.label, href: l.href })),
    { label: "Resume", href: site.resume },
  ];
  return (
    <footer className="mt-28 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>
          © {site.name}. Designed and built in {site.city}.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <a {...linkProps(l.href)} className="link hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
