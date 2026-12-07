"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command } from "lucide-react";
import { nav, site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";
import { openCommandPalette } from "./command-palette";

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/75 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5"
      >
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-accent">~/</span>
          {site.shortName.toLowerCase()}
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-3 py-1.5 font-mono text-sm transition-colors hover:text-fg ${
                      active ? "text-accent" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="flex h-9 items-center gap-1.5 rounded-md border border-border px-2.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-fg"
          >
            <Command className="size-3.5" />
            <span>K</span>
          </button>
          <ThemeToggle />
        </div>
      </nav>
      <ul
        aria-label="Main (mobile)"
        className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-3 pb-2 sm:hidden"
      >
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-md px-2.5 py-1 font-mono text-sm ${
                  active ? "bg-accent-soft text-accent" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </header>
  );
}
