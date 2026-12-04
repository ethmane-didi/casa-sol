import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the Casa Sol sun on charcoal (mirrors icon.svg). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#252822" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 96, height: 96, borderRadius: 999, border: "3px solid #f5f1e8" }}>
          <div style={{ width: 50, height: 50, borderRadius: 999, background: "#aa7657" }} />
        </div>
      </div>
    ),
    size,
  );
}
