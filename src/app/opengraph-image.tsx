import { ImageResponse } from "next/og";

export const alt = "Om Rishi Sharma — Software & Digital Solutions Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0f1a", color: "#e8eef2", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#9aa7b5" }}>Om Rishi Sharma</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1, letterSpacing: -2 }}>
          <span>Turning ideas into</span>
          <span style={{ color: "#3de3d9" }}>digital experiences.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#9aa7b5" }}>Websites · Web apps · Custom software</div>
      </div>
    ),
    size
  );
}
