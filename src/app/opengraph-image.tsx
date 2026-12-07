import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0d10",
          color: "#e8eaed",
          backgroundImage: "radial-gradient(rgba(232,234,237,0.08) 2px, transparent 2px)",
          backgroundSize: "36px 36px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#8b93a1", fontFamily: "monospace" }}>
          <span style={{ color: "#c6f432" }}>~/</span>
          {site.shortName.toLowerCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#c6f432", fontFamily: "monospace" }}>
            {`> hi, I'm ${site.shortName.toLowerCase()}_`}
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#8b93a1", marginTop: 16 }}>{site.title}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, fontFamily: "monospace", color: "#8b93a1" }}>
          {["React", "Next.js", "NestJS", "AWS"].map((t) => (
            <span
              key={t}
              style={{ border: "2px solid #22262e", borderRadius: 10, padding: "8px 18px" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
