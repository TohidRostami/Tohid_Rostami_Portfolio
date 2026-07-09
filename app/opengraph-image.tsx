import { ImageResponse } from "next/og";

export const alt = "Tohid Rostami — Frontend Developer";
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
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#150C0C",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(211,152,88,0.35) 1.5px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "monospace",
            fontSize: 28,
            color: "#D39858",
            marginBottom: 28,
          }}
        >
          <span>~/whoami $</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 700,
            color: "#EACEAA",
            lineHeight: 1.05,
          }}
        >
          Tohid Rostami
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 38,
            fontWeight: 500,
            color: "#D39858",
            marginTop: 22,
          }}
        >
          Frontend Developer · Backend Developer
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "rgba(234,206,170,0.6)",
            marginTop: 34,
          }}
        >
          React · Next.js · Vue · Nuxt · Django
        </div>
      </div>
    ),
    { ...size }
  );
}
