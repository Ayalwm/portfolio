import { ImageResponse } from "next/og";

export const alt = "Ayalnesh Worku Belete — software engineer. I turn ideas into things that work.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pattern paper, the name, and the red thread: the site's signature.
export default function OpengraphImage() {
  const grid =
    "linear-gradient(rgba(23,22,20,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(23,22,20,0.07) 1px, transparent 1px)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ece0c6",
          backgroundImage: grid,
          backgroundSize: "60px 60px",
          color: "#171614",
          padding: "56px 72px",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 4, color: "rgba(23,22,20,0.6)" }}>
          <span>PIECE 01 · AYAL · CUT ONE</span>
          <span style={{ color: "#b3361a" }}>BAHIR DAR, ETHIOPIA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 124, lineHeight: 0.9, letterSpacing: -2 }}>
          <span>AYALNESH</span>
          <span style={{ fontStyle: "italic" }}>WORKU BELETE</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 160, height: 3, background: "#b3361a" }} />
          <span style={{ fontSize: 36, fontStyle: "italic" }}>I turn ideas into things that work.</span>
        </div>
      </div>
    ),
    size,
  );
}
