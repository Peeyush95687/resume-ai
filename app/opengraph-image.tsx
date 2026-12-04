import { ImageResponse } from "next/og";

export const alt = "ResumeAI: get your resume interview-ready in 15 seconds. Free AI resume score, ATS check and rewrites.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const teal = "#2dd4bf";

/** Social preview card, generated at build time. */
export default function OpengraphImage() {
  const r = 92;
  const c = 2 * Math.PI * r;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "72px 80px",
          background: "radial-gradient(circle at 80% 20%, #0f3f3a 0%, #090e0d 60%)",
          color: "#e4ebe9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="56" height="56" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="9" fill={teal} />
              <path
                d="M11 8.5h7l4 4V23a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 .5-.5Z"
                fill="none"
                stroke="#042f2e"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="M18 8.5v4h4" fill="none" stroke="#042f2e" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M13.5 16h5M13.5 19.5h3" stroke="#042f2e" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>
              Resume<span style={{ color: teal }}>AI</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 48, fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            <span>Get your resume</span>
            <span style={{ color: teal }}>interview-ready</span>
            <span>in 15 seconds</span>
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 28, color: "#95a3a0" }}>
            Free AI score · ATS check · Job match · Rewrites
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: 40,
            borderRadius: 32,
            background: "#0f1615",
            border: "2px solid #1e2826",
          }}
        >
          <div style={{ display: "flex", position: "relative", width: 220, height: 220 }}>
            <svg width="220" height="220" viewBox="0 0 220 220" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="110" cy="110" r={r} fill="none" stroke="#0c2926" strokeWidth="18" />
              <circle
                cx="110"
                cy="110"
                r={r}
                fill="none"
                stroke={teal}
                strokeWidth="18"
                strokeLinecap="round"
                strokeDasharray={`${c}`}
                strokeDashoffset={`${c * 0.22}`}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 220,
                height: 220,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 76, fontWeight: 700 }}>78</span>
              <span style={{ fontSize: 22, color: "#95a3a0" }}>/100</span>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 24, color: "#95a3a0" }}>Overall score</div>
        </div>
      </div>
    ),
    size,
  );
}
