import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Merry Christmas — a geometric mid-century card, with love from Akshansh Gusain";

const CREAM = "#FAF3E7";
const FOREST = "#0F4C3A";
const EMERALD = "#1E8A5F";
const TOMATO = "#E8472B";
const BLUSH = "#F6A9C0";
const ROSE = "#E77FA3";
const GOLD = "#D4A84B";

function Tile({
  bg,
  children,
  grow = 1,
}: {
  bg: string;
  children: React.ReactNode;
  grow?: number;
}) {
  return (
    <div
      style={{
        flex: grow,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

function Tree() {
  const diamond = (size: number, color: string, top: number) => (
    <div
      style={{
        position: "absolute",
        top,
        width: size,
        height: size,
        background: color,
        transform: "rotate(45deg)",
        borderRadius: 4,
        display: "flex",
      }}
    />
  );
  return (
    <div
      style={{
        width: 200,
        height: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {diamond(64, EMERALD, 34)}
      {diamond(94, EMERALD, 62)}
      {diamond(124, EMERALD, 96)}
      <div
        style={{
          position: "absolute",
          top: 18,
          width: 20,
          height: 20,
          borderRadius: 999,
          background: GOLD,
          display: "flex",
        }}
      />
    </div>
  );
}

function Baubles() {
  const bauble = (left: number, top: number, size: number, color: string) => (
    <div
      style={{
        position: "absolute",
        left,
        top,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 2,
          height: 26,
          background: FOREST,
          display: "flex",
        }}
      />
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 999,
          background: color,
          display: "flex",
        }}
      />
    </div>
  );
  return (
    <div style={{ width: 200, height: 200, position: "relative", display: "flex" }}>
      {bauble(24, 30, 40, TOMATO)}
      {bauble(84, 14, 52, GOLD)}
      {bauble(148, 42, 34, CREAM)}
    </div>
  );
}

function Starburst() {
  return (
    <div
      style={{
        width: 200,
        height: 200,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {Array.from({ length: 16 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: i % 2 === 0 ? 5 : 3,
            height: i % 2 === 0 ? 170 : 116,
            background: i % 2 === 0 ? CREAM : GOLD,
            transform: `rotate(${i * 22.5}deg)`,
            display: "flex",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          width: 44,
          height: 44,
          borderRadius: 999,
          background: GOLD,
          display: "flex",
        }}
      />
    </div>
  );
}

function Bell() {
  return (
    <div
      style={{
        width: 200,
        height: 200,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 108,
          height: 104,
          background: FOREST,
          borderTopLeftRadius: 999,
          borderTopRightRadius: 999,
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 138,
          width: 132,
          height: 12,
          borderRadius: 4,
          background: FOREST,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 156,
          width: 26,
          height: 26,
          borderRadius: 999,
          background: TOMATO,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 26,
          width: 16,
          height: 16,
          borderRadius: 999,
          background: CREAM,
          display: "flex",
        }}
      />
    </div>
  );
}

function Wreath() {
  return (
    <div
      style={{
        width: 200,
        height: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 132,
          height: 132,
          borderRadius: 999,
          border: `18px solid ${EMERALD}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            background: GOLD,
            display: "flex",
          }}
        />
      </div>
    </div>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: CREAM,
          padding: 20,
          gap: 14,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 700,
            padding: "0 54px",
            background: CREAM,
            border: `1px solid ${ROSE}`,
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: 10,
              color: TOMATO,
              display: "flex",
            }}
          >
            CHRISTMAS MMXXVI
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 92,
              lineHeight: 0.96,
              letterSpacing: -3,
              color: FOREST,
              display: "flex",
            }}
          >
            Merry Christmas
          </div>
          <div
            style={{
              marginTop: 26,
              width: 140,
              height: 2,
              background: TOMATO,
              display: "flex",
            }}
          />
          <div
            style={{
              marginTop: 22,
              fontSize: 27,
              fontStyle: "italic",
              color: FOREST,
              display: "flex",
            }}
          >
            Wishing you a warm, bright and joyful season.
          </div>
          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ fontSize: 17, letterSpacing: 6, color: ROSE }}>
              WITH LOVE,
            </div>
            <div style={{ fontSize: 42, fontStyle: "italic", color: TOMATO }}>
              Akshansh Gusain
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            flex: 1,
          }}
        >
          <div style={{ display: "flex", height: 300, gap: 14 }}>
            <Tile bg={FOREST}>
              <Tree />
            </Tile>
            <Tile bg={BLUSH}>
              <Baubles />
            </Tile>
          </div>
          <div style={{ display: "flex", height: 300, gap: 14 }}>
            <Tile bg={TOMATO}>
              <Starburst />
            </Tile>
            <Tile bg={GOLD}>
              <Bell />
            </Tile>
            <Tile bg={ROSE}>
              <Wreath />
            </Tile>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
