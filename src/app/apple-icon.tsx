import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { palette } from "@/lib/palette";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.dark.bg,
        color: palette.dark.accent,
        fontSize: 76,
        fontWeight: 700,
        letterSpacing: -2,
      }}
    >
      {site.initials}
    </div>,
    size,
  );
}
