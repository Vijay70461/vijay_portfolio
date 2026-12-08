/**
 * Attributes for a plain <a> (not next/link): other sites open in a new tab,
 * and PDFs (the resume) download instead of replacing the page.
 */
export function linkProps(href: string) {
  return {
    href,
    rel: "noreferrer",
    target: /^https?:\/\//.test(href) ? "_blank" : undefined,
    download: href.endsWith(".pdf") ? "" : undefined,
  };
}
