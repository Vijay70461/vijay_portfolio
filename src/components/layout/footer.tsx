import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-sm">
            <span className="text-accent">$</span> echo &quot;thanks for visiting&quot;
          </p>
          <p className="text-sm text-muted">
            © {site.name} · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
        <ul className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <li>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-fg">
              <Mail className="size-4" /> {site.email}
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-fg">
              <Phone className="size-4" /> {site.phone}
            </a>
          </li>
          <li>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-fg"
            >
              <LinkedinIcon className="size-4" />
            </a>
          </li>
          {site.socials.github && (
            <li>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-fg"
              >
                <GithubIcon className="size-4" />
              </a>
            </li>
          )}
          <li>
            <Link href="/rss.xml" className="font-mono hover:text-fg">
              rss
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
