import { ImageResponse } from "next/og";
import { siteUrl } from "@/lib/site-url";
import { site } from "@/data/site";
import { palette } from "@/lib/palette";

const c = palette.dark;

export const ogSize = { width: 1200, height: 630 };

/** Shared social preview card: eyebrow, big title, footer with name and URL. */
export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const host = siteUrl.replace(/^https?:\/\//, "");
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: c.bg,
        color: c.fg,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: c.muted }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: c.accent }} />
        {eyebrow}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: title.length > 48 ? 60 : 76,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 30, color: c.muted, marginTop: 24, maxWidth: 980, lineHeight: 1.35 }}>{subtitle}</div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: `2px solid ${c.border}`,
          paddingTop: 28,
          fontSize: 26,
          color: c.muted,
        }}
      >
        <span style={{ color: c.fg, fontWeight: 600 }}>{site.name}</span>
        <span>{host}</span>
      </div>
    </div>,
    ogSize,
  );
}
