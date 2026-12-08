import { site } from "@/data/site";
import { palette } from "@/lib/palette";

// Browser tab icon: the initials on the dark background, as SVG so it stays sharp at
// any size. Built from the palette and site data, like apple-icon.tsx and the social images.
export const contentType = "image/svg+xml";

export default function Icon() {
  const { bg, accent } = palette.dark;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${bg}"/><text x="32" y="42" font-family="ui-monospace, Menlo, monospace" font-size="26" font-weight="700" text-anchor="middle" fill="${accent}">${site.initials}</text></svg>`;
  return new Response(svg, { headers: { "Content-Type": contentType } });
}
