import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Merry Christmas — a playful retro Christmas e-card you can share by link";

const TILE_COLORS = ["#FF9FCB", "#FF5A36", "#00A651", "#FF9FCB"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#FBEEE0",
          padding: 64,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            border: "4px solid #FF5A36",
            borderRadius: 48,
            padding: "48px 72px",
            background: "#FFF8EF",
          }}
        >
          <div
            style={{
              fontSize: 104,
              color: "#FF5A36",
              letterSpacing: -2,
              lineHeight: 1,
              display: "flex",
            }}
          >
            Merry Christmas
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 30,
              letterSpacing: 12,
              color: "#FF5A36",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <span style={{ color: "#00A651", fontSize: 34 }}>✦</span>
            <span>FROM THE FAMILY</span>
            <span style={{ color: "#00A651", fontSize: 34 }}>✦</span>
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 44 }}>
            {TILE_COLORS.map((color, index) => (
              <div
                key={index}
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 24,
                  background: color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFF8EF",
                  fontSize: 44,
                }}
              >
                {index === 1 ? "✦" : index === 2 ? "❄" : "★"}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
