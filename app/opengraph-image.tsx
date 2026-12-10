import { ImageResponse } from "next/og";
export const alt = "Ahmed Ammisse — Good software. From the inside out.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#141210",
        color: "#f5f2eb",
        padding: "75px 85px",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", fontSize: 20, letterSpacing: 3 }}>
        AHMED AMMISSE / SOFTWARE DEVELOPER
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 85,
          fontFamily: "serif",
          letterSpacing: -4,
        }}
      >
        <span>Good software.</span>
        <span>From the inside out.</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #2e2a25",
          paddingTop: 25,
          fontSize: 19,
          color: "#a8a29e",
        }}
      >
        FULL-STACK DEVELOPMENT · SYSTEMS THINKING · MOROCCO
      </div>
    </div>,
    size,
  );
}
