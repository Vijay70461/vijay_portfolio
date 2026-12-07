import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { site } from "@/data/site";
import { serverEnv } from "@/lib/env";
import { themeScript } from "@/lib/theme-script";
import { getPostList, getProjects } from "@/lib/content";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/layout/command-palette";
import { ChatWidget } from "@/components/chat-widget";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.title} (React, Next.js, NestJS)`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    types: { "application/rss+xml": "/rss.xml" },
  },
  // Set GOOGLE_SITE_VERIFICATION in Vercel with the code from Google Search Console.
  verification: serverEnv().GOOGLE_SITE_VERIFICATION
    ? { google: serverEnv().GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f1012" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const projects = getProjects().map((p) => ({ title: p.title, href: `/projects/${p.slug}` }));
  const chatEnabled = Boolean(serverEnv().CHAT_API_KEY);
  const posts = getPostList().map((p) => ({ title: p.title, href: `/blog/${p.slug}` }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8 lg:px-10">
          {children}
        </main>
        <Footer />
        <CommandPalette projects={projects} posts={posts} />
        {/* The chat assistant only appears once CHAT_API_KEY is set (see README). */}
        {chatEnabled && <ChatWidget />}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
