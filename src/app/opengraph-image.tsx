import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = "Fawaz Oyebode — Backend & Web3 Developer";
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
          padding: "72px",
          background:
            "radial-gradient(1200px 630px at 75% -10%, #6d28d9 0%, #0a0612 55%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(167,139,250,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.10) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* top: terminal handle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            color: "#a89cc8",
          }}
        >
          <span style={{ color: "#f4f0ff" }}>~/</span>
          <span style={{ color: "#e6e6f0" }}>fawaz_oyebode</span>
          <span style={{ color: "#e879f9" }}>_</span>
        </div>

        {/* middle: name + role */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1,
            }}
          >
            <span style={{ color: "#ffffff" }}>Fawaz&nbsp;</span>
            <span
              style={{
                background: "linear-gradient(120deg, #c4b5fd, #f4f0ff)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Oyebode
            </span>
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#c4b5fd" }}>
            <span style={{ color: "#a89cc8" }}>&gt;&nbsp;</span>
            Backend &amp; Web3 Developer
          </div>
        </div>

        {/* bottom: stack pills + url */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            {["Solidity", "Motoko", "Python", "TypeScript", "React"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 24,
                  color: "#f4f0ff",
                  border: "1px solid rgba(167,139,250,0.4)",
                  background: "rgba(167,139,250,0.10)",
                  borderRadius: "9999px",
                  padding: "8px 22px",
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#f4f0ff" }}>
            {profile.githubUser ? "fawazoyebode.tech" : ""}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
