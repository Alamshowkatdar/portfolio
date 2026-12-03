import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Alam Showkat — Android & systems developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#07080b",
          backgroundImage:
            "radial-gradient(600px circle at 85% 0%, rgba(198,255,74,0.16), transparent 60%), radial-gradient(500px circle at 0% 100%, rgba(167,139,250,0.16), transparent 60%)",
          padding: "72px",
          color: "#f4f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              backgroundColor: "#c6ff4a",
              color: "#07080b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            AS
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#9aa0ae",
            }}
          >
            Alam Showkat
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              maxWidth: 1000,
            }}
          >
            I turn Android phones into tools they were never meant to be.
          </div>
          <div style={{ fontSize: 28, color: "#c6ff4a" }}>
            Kotlin · Rust · local-first software
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#9aa0ae",
          }}
        >
          <span>github.com/Alamshowkatdar</span>
          <span>lemoGamePad · QrDrop · BlueKit</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
