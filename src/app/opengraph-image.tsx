import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Akshit Proothi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#04000a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "monospace",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* grid lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(68,17,102,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(68,17,102,0.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* glow blob */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(102,0,204,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "-60px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(68,17,136,0.14) 0%, transparent 70%)",
          }}
        />

        {/* content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0px", position: "relative" }}>
          <span
            style={{
              fontSize: "13px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#7733cc",
              marginBottom: "20px",
            }}
          >
            aproothi.com
          </span>
          <span
            style={{
              fontSize: "72px",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            Akshit Proothi
          </span>
          <span
            style={{
              fontSize: "24px",
              color: "#aa77dd",
              marginTop: "20px",
              letterSpacing: "0.02em",
            }}
          >
            Staff Software Engineer
          </span>
          <span
            style={{
              fontSize: "16px",
              color: "#553377",
              marginTop: "12px",
              letterSpacing: "0.04em",
            }}
          >
            Backend systems · Developer tools · Data platforms
          </span>
        </div>

        {/* bottom border accent */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, transparent, #6600cc, #aa44ff, transparent)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
