import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = "Sudeep Agarwal, full-stack developer and AI integration specialist";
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
          padding: 80,
          background: "#131318",
          color: "#e4e1e9",
        }}
      >
        <div style={{ fontSize: 128, lineHeight: 1, letterSpacing: -5 }}>{portfolioData.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 44 }}>
          <div>Full-stack developer and AI integration specialist</div>
          <div style={{ color: "#a3e635", marginTop: 20 }}>sudeepagarwal.dev</div>
        </div>
      </div>
    ),
    size
  );
}
