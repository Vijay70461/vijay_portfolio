"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/report-error";
import { site } from "@/data/site";

// Replaces the root layout when it fails, so it can't rely on globals.css or the
// theme class. Inline styles keep it readable in light and dark OS themes.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
    reportError(error, "global-error");
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          background: "Canvas",
          color: "CanvasText",
          colorScheme: "light dark",
        }}
      >
        <title>{`Something went wrong · ${site.name}`}</title>
        <main style={{ maxWidth: 480, padding: 24 }}>
          <h1 style={{ fontSize: 32, margin: 0, letterSpacing: "-0.03em" }}>Something went wrong.</h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, opacity: 0.75 }}>
            The site hit an unexpected problem. Please try again in a moment.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid currentColor",
                background: "transparent",
                color: "inherit",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* A full page load, since the app shell itself failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ padding: "10px 20px", color: "inherit" }}>
              Go home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
