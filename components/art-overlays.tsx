"use client";

import type { CSSProperties } from "react";

type Pos = { x: number; y: number; s: number; d: number };

type Props = { id: string; burst: number };

const style = (p: Pos): CSSProperties => ({
  left: `${p.x}%`,
  top: `${p.y}%`,
  width: `${p.s}px`,
  height: `${p.s}px`,
  animationDelay: `${p.d}s`,
});

/* warm bulbs following the silhouette of a centred tiered fir */
const TREE_LIGHTS: Pos[] = [
  { x: 50, y: 24, s: 5, d: 0 },
  { x: 44, y: 33, s: 5, d: 0.5 },
  { x: 57, y: 34, s: 4, d: 1.1 },
  { x: 37, y: 45, s: 5, d: 0.9 },
  { x: 50, y: 43, s: 6, d: 0.2 },
  { x: 63, y: 46, s: 4, d: 1.5 },
  { x: 31, y: 58, s: 4, d: 1.8 },
  { x: 43, y: 57, s: 5, d: 1.3 },
  { x: 57, y: 58, s: 5, d: 0.7 },
  { x: 69, y: 57, s: 4, d: 2.1 },
  { x: 36, y: 69, s: 5, d: 1.6 },
  { x: 50, y: 71, s: 6, d: 0.4 },
  { x: 64, y: 69, s: 5, d: 2.4 },
];

/* cream stars scattered through the night */
const STARS: Pos[] = [
  { x: 14, y: 18, s: 3, d: 0 },
  { x: 26, y: 10, s: 2, d: 1.2 },
  { x: 34, y: 24, s: 3, d: 0.6 },
  { x: 44, y: 12, s: 2, d: 1.9 },
  { x: 56, y: 22, s: 3, d: 0.3 },
  { x: 64, y: 8, s: 2, d: 1.5 },
  { x: 72, y: 30, s: 3, d: 2.2 },
  { x: 82, y: 16, s: 2, d: 0.9 },
  { x: 90, y: 34, s: 3, d: 1.7 },
  { x: 20, y: 38, s: 2, d: 2.6 },
  { x: 48, y: 44, s: 2, d: 0.4 },
  { x: 76, y: 48, s: 3, d: 1.1 },
  { x: 8, y: 30, s: 2, d: 2.9 },
  { x: 94, y: 24, s: 2, d: 1.4 },
];

/* warm window glow in the village */
const VILLAGE_GLOW = [
  { x: 26, y: 62, w: 34, h: 30, d: 0 },
  { x: 50, y: 58, w: 38, h: 32, d: 1.6 },
  { x: 74, y: 66, w: 30, h: 26, d: 0.8 },
];

function Lights({ list, className }: { list: Pos[]; className: string }) {
  return (
    <>
      {list.map((p, i) => (
        <span key={i} className={className} style={style(p)} />
      ))}
    </>
  );
}

export function ArtOverlay({ id, burst }: Props) {
  const flash = burst > 0 ? <span key={burst} className="blk-flash" aria-hidden="true" /> : null;

  if (id === "tree") {
    return (
      <div className="ov" aria-hidden="true">
        <Lights list={TREE_LIGHTS} className="light" />
        {flash}
      </div>
    );
  }

  if (id === "night") {
    return (
      <div className="ov" aria-hidden="true">
        <Lights list={STARS} className="star" />
        <span className="shoot" />
        {flash}
      </div>
    );
  }

  if (id === "village") {
    return (
      <div className="ov" aria-hidden="true">
        {VILLAGE_GLOW.map((g, i) => (
          <span
            key={i}
            className="glow"
            style={{
              left: `${g.x}%`,
              top: `${g.y}%`,
              width: `${g.w}%`,
              height: `${g.h}%`,
              animationDelay: `${g.d}s`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
        {flash}
      </div>
    );
  }

  if (id === "candle") {
    return (
      <div className="ov" aria-hidden="true">
        <span
          className="glow"
          style={{ left: "50%", top: "34%", width: "64%", height: "42%", transform: "translate(-50%, -50%)" }}
        />
        {flash}
      </div>
    );
  }

  if (id === "baubles" || id === "bell") {
    return (
      <div className="ov" aria-hidden="true">
        <span className="shimmer" />
        {flash}
      </div>
    );
  }

  if (id === "burst") {
    return (
      <div className="ov" aria-hidden="true">
        <span
          className="glow"
          style={{ left: "50%", top: "50%", width: "70%", height: "70%", transform: "translate(-50%, -50%)" }}
        />
        {flash}
      </div>
    );
  }

  if (id === "snowflake" || id === "wreath" || id === "gifts" || id === "candy" || id === "cardinal") {
    return <div className="ov" aria-hidden="true">{flash}</div>;
  }

  return null;
}
