import { ImageResponse } from "next/og";

export const alt =
  "The Life Savers — Health Checkup Packages & Diagnostic Test Bundles";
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
          background: "#FDFDFD",
          color: "#171717",
          fontFamily: "sans-serif",
          borderBottom: "10px solid #DE2825",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "#DE2825",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            +
          </div>
          <div style={{ fontSize: "24px", fontWeight: 600 }}>
            The Life Savers
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "880px",
              color: "#171717",
            }}
          >
            <div>Your health checkup.</div>
            <div style={{ color: "#DE2825" }}>Made simpler.</div>
          </div>
          <div
            style={{
              fontSize: "25px",
              color: "#737373",
              maxWidth: "820px",
              lineHeight: 1.45,
            }}
          >
            Discover diagnostic health packages, compare included tests, check
            pincode availability, and book online.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#737373",
            borderTop: "1px solid #E8E8E8",
            paddingTop: "24px",
          }}
        >
          <span>Compare Packages</span>
          <span>•</span>
          <span>Check Pincode Availability</span>
          <span>•</span>
          <span>Home Collection Where Supported</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
