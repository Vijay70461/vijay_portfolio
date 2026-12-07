"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { nav, site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";
import { openCommandPalette } from "./command-palette";

export function Navbar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10"
      >
        <Link href="/" className="text-[15px] font-semibold tracking-tight">
          {site.name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`text-sm transition-colors hover:text-fg ${
                    isActive(item.href) ? "text-fg underline decoration-accent decoration-2 underline-offset-[6px]" : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search the site (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              <Search className="size-4" />
            </button>
            <ThemeToggle />
          </div>
        </div>
      </nav>
      <ul
        aria-label="Main (mobile)"
        className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-5 pb-3 sm:hidden"
      >
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm ${
                isActive(item.href) ? "text-fg underline decoration-accent decoration-2 underline-offset-[6px]" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
