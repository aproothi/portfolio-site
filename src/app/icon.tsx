import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#04000a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "4px",
          border: "1px solid #5500aa",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: "14px",
            fontWeight: 700,
            color: "#aa55ff",
            letterSpacing: "-0.05em",
          }}
        >
          AP
        </span>
      </div>
    ),
    { ...size }
  );
}
