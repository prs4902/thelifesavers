import { ImageResponse } from "next/og";

export const alt =
  "The Life Savers — Preventive Health Checkup & Diagnostic Bundles";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          background:
            "radial-gradient(circle at 80% 20%, #2b3328 0%, #090B15 70%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "8px",
              background: "#FFFFFF",
              color: "#090B15",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ fontSize: "24px", fontWeight: 500 }}>
            The Life Savers
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 500,
              lineHeight: 1.08,
              maxWidth: "900px",
              color: "#F4FBF6",
            }}
          >
            Take charge of your health, one test at a time.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "rgba(255,255,255,0.7)",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Explore health checkup packages, compare test inclusions, and book
            diagnostic services online.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#C6DA7E",
          }}
        >
          <span>Partner Lab Network</span>
          <span>•</span>
          <span>Home Collection Where Available</span>
          <span>•</span>
          <span>Digital Reports</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

