import { ImageResponse } from "next/og";
export const alt = "Kemisto — Your Medical Store. Now Online.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 80,
        background: "#faf7ee",
        color: "#183e32",
      }}
    >
      <div style={{ fontSize: 32, color: "#386649", display: "flex" }}>
        kemisto.com
      </div>
      <div
        style={{
          fontSize: 70,
          fontWeight: 700,
          display: "flex",
          marginTop: 90,
        }}
      >
        Your Medical Store.
      </div>
      <div
        style={{
          fontSize: 70,
          fontWeight: 700,
          display: "flex",
          color: "#386649",
        }}
      >
        Now Online.
      </div>
      <div style={{ fontSize: 24, display: "flex", marginTop: 36 }}>
        A digital home for Indian pharmacies.
      </div>
    </div>,
    size,
  );
}
