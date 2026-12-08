import type { Metadata } from "next";
import Link from "next/link";
import { pages } from "@/data/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="py-28 sm:py-36">
      <p className="text-sm text-subtle">404</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">This page doesn&apos;t exist.</h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
        The link may be old or mistyped. Here are some places you might have been looking for:
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {pages.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="link text-accent">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
