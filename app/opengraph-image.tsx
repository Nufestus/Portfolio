import { ImageResponse } from "next/og";
export const alt = "Ahmed Ammisse — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#090d14",
        color: "#eef4fc",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "65px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, letterSpacing: -1 }}>
        Ahmed Ammisse.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 88,
          lineHeight: 1.05,
          letterSpacing: -5,
        }}
      >
        <span>Ahmed Ammisse</span>
        <span style={{ color: "#87caff" }}>Full-stack developer.</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #293548",
          paddingTop: 25,
          color: "#87caff",
          fontSize: 20,
        }}
      >
        Full-stack software engineer · Morocco · 1337
      </div>
    </div>,
    size,
  );
}
