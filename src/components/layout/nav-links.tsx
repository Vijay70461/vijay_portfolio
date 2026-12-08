"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

const activeCls = "text-fg underline decoration-accent decoration-2 underline-offset-[6px]";

/**
 * The nav items with the current page marked, shared by the desktop row and the
 * mobile strip. The only part of the header that needs the current path.
 */
export function NavLinks({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  return nav.map((item) => (
    <li key={item.href}>
      <Link
        href={item.href}
        aria-current={isActive(item.href) ? "page" : undefined}
        className={`text-sm ${className} ${isActive(item.href) ? activeCls : "text-muted"}`}
      >
        {item.label}
      </Link>
    </li>
  ));
}
