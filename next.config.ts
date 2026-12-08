import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const isDev = process.env.NODE_ENV !== "production";

// Pages are prerendered, so a nonce-based CSP (which forces dynamic rendering)
// isn't used; inline scripts are needed for Next's payload, the theme script and JSON-LD.
// vercel.live is the Vercel toolbar on preview deployments; va.vercel-scripts.com and
// vitals.vercel-insights.com serve Analytics / Speed Insights outside the Vercel proxy.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://vercel.live https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://vercel.live https://vercel.com",
  "font-src 'self' data: https://vercel.live",
  `connect-src 'self' https://vercel.live https://vitals.vercel-insights.com wss://ws-us3.pusher.com${isDev ? " ws: http://localhost:*" : ""}`,
  "frame-src https://vercel.live",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // Fixed when the site is built, so figures worked out from dates (years of
  // experience) are the same on every page and in the chat assistant until the next deploy.
  env: { BUILD_DATE: new Date().toISOString() },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // Saving the resume from the browser viewer keeps a readable name. Keep in sync with site.resume.
      {
        source: "/vijay-narola-resume.pdf",
        headers: [{ key: "Content-Disposition", value: `inline; filename="Vijay-Narola-Resume.pdf"` }],
      },
    ];
  },
  async redirects() {
    // Old resume URL, still in links shared before the rename.
    return [{ source: "/resume.pdf", destination: "/vijay-narola-resume.pdf", permanent: true }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      [
        "rehype-pretty-code",
        {
          theme: { dark: "github-dark-dimmed", light: "github-light" },
          keepBackground: false,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
