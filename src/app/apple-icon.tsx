import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Home-screen icon for iOS and some link previews (matches icon.svg).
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
        background: "#0b0d10",
        color: "#c6f432",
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
