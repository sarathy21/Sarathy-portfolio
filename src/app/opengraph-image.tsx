import { ImageResponse } from "next/og";

export const alt = "Sarathy S — Curiosity started it. Technology became the journey.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#F5F6FA", color: "#0E1330" }}>
        <div style={{ fontSize: 34, color: "#3B3BFF" }}>sarathy.me</div>
        <div style={{ fontSize: 120, marginTop: 20 }}>Sarathy S</div>
        <div style={{ width: 180, height: 18, background: "#D6F25B", margin: "24px 0" }} />
        <div style={{ fontSize: 42, color: "#3A3F60" }}>Curiosity started it. Technology became the journey.</div>
      </div>
    ),
    size
  );
}
