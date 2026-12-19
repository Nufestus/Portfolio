import { ImageResponse } from "next/og";
export const alt = "Ahmed Ammisse — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#fafbfc",
        color: "#171a1f",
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
        <span>From interface</span>
        <span style={{ color: "#456a8a" }}>to infrastructure.</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #dce2e8",
          paddingTop: 25,
          color: "#355f91",
          fontSize: 20,
        }}
      >
        Full-stack software engineer · Morocco · 1337
      </div>
    </div>,
    size,
  );
}
