import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the logo mark on a full-bleed teal tile. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f766e" }}>
        <svg width="180" height="180" viewBox="4 4 24 24">
          <path
            d="M11 8.5h7l4 4V23a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 .5-.5Z"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M18 8.5v4h4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M13.5 16h5M13.5 19.5h3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
