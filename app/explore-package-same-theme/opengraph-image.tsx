import { ImageResponse } from "next/og";

export const alt =
  "Explore Package same theme — Preventive Health Checkup & Diagnostic Bundles";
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
            "radial-gradient(circle at 80% 20%, #5B1218 0%, #14090B 70%)",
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
              background: "linear-gradient(135deg, #B91C1C 0%, #EF4444 100%)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            +
          </div>
          <div style={{ fontSize: "24px", fontWeight: 500 }}>
            The Life Savers — Explore Package same theme
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 500,
              lineHeight: 1.08,
              maxWidth: "900px",
              color: "#FFFFFF",
            }}
          >
            Take charge of your health, one test at a time.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "rgba(255,255,255,0.74)",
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
            color: "#FECACA",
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
