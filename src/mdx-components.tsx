import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Architecture } from "@/components/mdx/architecture";

const components: MDXComponents = {
  a: ({ href = "", children, ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    ),
  Architecture,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
