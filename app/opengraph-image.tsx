import { ImageResponse } from "next/og";
export const alt = "Ysairen Wendy - General Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#0b1220",
        color: "#f8f5f0",
        padding: 80,
        width: "100%",
        height: "100%",
      }}
    >
      <div style={{ fontSize: 23, color: "#c6a77d", marginBottom: 35 }}>
        GENERAL MANAGER
      </div>
      <div style={{ fontFamily: "serif", fontSize: 100 }}>Ysairen Wendy</div>
      <div style={{ fontSize: 29, marginTop: 35 }}>
        Leading with Vision. Managing with Purpose.
      </div>
    </div>,
    size,
  );
}
