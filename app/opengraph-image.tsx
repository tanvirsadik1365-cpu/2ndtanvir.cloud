import { ImageResponse } from "next/og";

export const alt =
  "Tanvir.cloud — websites, apps, analytics and growth systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          color: "#f8fafc",
          background:
            "radial-gradient(circle at 15% 10%, #123b50 0%, transparent 42%), radial-gradient(circle at 90% 20%, #31245f 0%, transparent 38%), #05070a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "58px",
              height: "58px",
              border: "2px solid #38bdf8",
              borderRadius: "14px",
              color: "#38bdf8",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            T
          </div>
          <div style={{ fontSize: "32px", fontWeight: 700 }}>Tanvir.cloud</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <div
            style={{
              maxWidth: "960px",
              fontSize: "66px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-2px",
            }}
          >
            Digital systems built to connect, measure and grow.
          </div>
          <div style={{ color: "#bae6fd", fontSize: "25px" }}>
            Websites · Apps · Backend · SEO · Analytics
          </div>
        </div>
      </div>
    ),
    size,
  );
}
