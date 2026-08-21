import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Social Media Marketing Agency in Goa`;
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
          backgroundColor: "#0a0e0d",
          backgroundImage:
            "radial-gradient(110% 80% at 15% 0%, rgba(201,162,75,0.28), transparent 60%), radial-gradient(80% 70% at 95% 100%, rgba(46,139,132,0.26), transparent 60%)",
          color: "#f6f1e8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="46" height="46" viewBox="0 0 32 32" fill="none">
            <path
              d="M5 29V14a11 11 0 0 1 22 0v15"
              stroke="#c9a24b"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path d="M11.5 21.5a4.5 4.5 0 0 1 9 0z" fill="#c9a24b" />
            <path d="M7 21.5h18" stroke="#c9a24b" strokeWidth="1.5" strokeLinecap="round" />
            <path
              d="M10.5 25.5h11"
              stroke="#c9a24b"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.35"
            />
          </svg>
          <span style={{ fontSize: 38, letterSpacing: "-0.02em" }}>Sanctify</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 66,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 940,
            }}
          >
            We make Goa&apos;s boldest brands impossible to scroll past.
          </span>
          <span style={{ marginTop: 28, fontSize: 27, color: "#b8ac99" }}>
            Social media strategy, production &amp; paid growth — Panjim, Goa
          </span>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 21,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#c9a24b",
          }}
        >
          <span>Hospitality</span>
          <span style={{ color: "#3d4a46" }}>/</span>
          <span>Wellness</span>
          <span style={{ color: "#3d4a46" }}>/</span>
          <span>Lifestyle</span>
        </div>
      </div>
    ),
    size,
  );
}
