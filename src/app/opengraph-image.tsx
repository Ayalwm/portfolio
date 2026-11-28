import { ImageResponse } from "next/og";

export const alt = "Ayalnesh Worku Belete — Software engineer. Product builder. Always exploring.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3eee4",
          color: "#171614",
          padding: "64px 72px",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, color: "#6b645a" }}>
          <span>AYALNESH WORKU BELETE</span>
          <span>BAHIR DAR, ET</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>SOFTWARE ENGINEER.</span>
          <span style={{ fontStyle: "italic", paddingLeft: 120 }}>PRODUCT BUILDER.</span>
          <span style={{ display: "flex" }}>
            ALWAYS EXPLORING<span style={{ color: "#c2410c" }}>.</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#6b645a", borderTop: "1px solid #171614", paddingTop: 20 }}>
          <span>Co-founder, Finot Technologies</span>
          <span>portfolio-ayal.vercel.app</span>
        </div>
      </div>
    ),
    size,
  );
}
