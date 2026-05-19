import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tamdrill — Industrial Heavy Drilling Tools & Equipment Supplier";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#020617",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Background accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(ellipse at top right, rgba(220,38,38,0.15), transparent 60%)",
          }}
        />

        {/* Label */}
        <p
          style={{
            fontSize: "18px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#ef4444",
            fontWeight: 600,
            margin: "0 0 16px 0",
          }}
        >
          Premium B2B Supplier
        </p>

        {/* Heading */}
        <h1
          style={{
            fontSize: "64px",
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1.1,
            margin: "0 0 24px 0",
            maxWidth: "800px",
          }}
        >
          Industrial Heavy Drilling Tools
        </h1>

        {/* Subheading */}
        <p
          style={{
            fontSize: "22px",
            color: "#94a3b8",
            margin: "0 0 48px 0",
            maxWidth: "700px",
            lineHeight: 1.5,
          }}
        >
          API-certified drill bits, pipes, stabilizers &amp; downhole tools.
          Serving UAE, KSA, GCC &amp; Asia-Pacific.
        </p>

        {/* Brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              background: "#dc2626",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: "24px", fontWeight: 900 }}>
              T
            </span>
          </div>
          <span
            style={{
              fontSize: "32px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Tamdrill
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
