import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Ícone para iOS (tela inicial), gerado em build a partir do mesmo desenho do favicon. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 30% 20%, rgba(112,0,255,0.45), #030014 70%)",
        }}
      >
        <svg width="140" height="140" viewBox="12 14 40 36">
          <defs>
            <linearGradient id="t" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#00E5FF" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M21 18c-4 0-5 2-5 5v4c0 2.5-1 4-3.5 5c2.5 1 3.5 2.5 3.5 5v4c0 3 1 5 5 5"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M43 18c4 0 5 2 5 5v4c0 2.5 1 4 3.5 5c-2.5 1-3.5 2.5-3.5 5v4c0 3-1 5-5 5"
            fill="none"
            stroke="#7000FF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 19v25M27 34.5c0-4 2.4-6.5 5.5-6.5s5.5 2.5 5.5 6.5-2.4 6.5-5.5 6.5-5.5-2.5-5.5-6.5z"
            fill="none"
            stroke="url(#t)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size
  );
}
