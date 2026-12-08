import { site } from "@/data/site";

/**
 * Attributes for a plain <a> (not next/link): other sites open in a new tab,
 * and PDFs download instead of replacing the page (the resume under a readable file name).
 */
export function linkProps(href: string) {
  return {
    href,
    rel: "noreferrer",
    target: /^https?:\/\//.test(href) ? "_blank" : undefined,
    download: href === site.resume ? site.resumeFileName : href.endsWith(".pdf") ? "" : undefined,
  };
}
