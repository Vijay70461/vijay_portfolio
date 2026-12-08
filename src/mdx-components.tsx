import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { linkProps } from "@/lib/link-props";
import { Architecture } from "@/components/mdx/architecture";

const components: MDXComponents = {
  // Site paths use client navigation, other sites open in a new tab, and
  // in-page anchors (#heading, footnotes) and mailto: links behave normally.
  a: ({ href = "", children, ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : href.startsWith("http://") || href.startsWith("https://") ? (
      <a {...linkProps(href)} {...props}>
        {children}
      </a>
    ) : (
      <a href={href} {...props}>
        {children}
      </a>
    ),
  // A wide table scrolls sideways on its own instead of widening the page on phones.
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
  Architecture,
};

/** Custom components posts can use (capitalised names); reading time skips their tags. */
export const customComponentNames = Object.keys(components).filter((k) => /^[A-Z]/.test(k));

export function useMDXComponents(): MDXComponents {
  return components;
}
