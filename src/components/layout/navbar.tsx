import Link from "next/link";
import { site } from "@/data/site";
import { NavLinks } from "./nav-links";
import { SearchButton } from "./search-button";
import { ThemeToggle } from "./theme-toggle";

/** Site header. Rendered on the server; only the links, search and theme buttons run in the browser. */
export function Navbar() {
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
            <NavLinks className="transition-colors hover:text-fg" />
          </ul>
          <div className="flex items-center gap-1">
            <SearchButton />
            <ThemeToggle />
          </div>
        </div>
      </nav>
      {/* Shown instead of the desktop row on small screens, so only one is visible at a time. */}
      <nav aria-label="Site pages" className="sm:hidden">
        <ul className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-5 pb-3">
          <NavLinks />
        </ul>
      </nav>
    </header>
  );
}
