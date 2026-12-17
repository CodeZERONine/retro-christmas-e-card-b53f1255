import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const ORNAMENTS = [
  { x: 43, y: 37, fill: PALETTE.gold },
  { x: 57, y: 45, fill: PALETTE.tomato },
  { x: 36, y: 56, fill: PALETTE.cream },
  { x: 63, y: 65, fill: PALETTE.gold },
  { x: 47, y: 74, fill: PALETTE.tomato },
  { x: 30, y: 76, fill: PALETTE.cream },
  { x: 70, y: 78, fill: PALETTE.tomato },
];

export function TreeScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="13 0 74 96"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g key={burst} className={burst > 0 ? "tree-flash" : undefined}>
        <polygon
          pathLength={1}
          className="ds"
          points="50,13 27,41 73,41"
          fill={PALETTE.emerald}
          stroke={PALETTE.cream}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <polygon
          pathLength={1}
          className="ds"
          points="50,31 22,60 78,60"
          fill={PALETTE.emerald}
          stroke={PALETTE.cream}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <polygon
          pathLength={1}
          className="ds"
          points="50,47 16,84 84,84"
          fill={PALETTE.emerald}
          stroke={PALETTE.cream}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <rect
          pathLength={1}
          className="ds"
          x="46"
          y="83"
          width="8"
          height="9"
          fill={PALETTE.gold}
          stroke={PALETTE.cream}
          strokeWidth={1.6}
        />
        <polygon
          pathLength={1}
          className="ds"
          points="50,2 53.4,9.6 61,13 53.4,16.4 50,24 46.6,16.4 39,13 46.6,9.6"
          fill={PALETTE.gold}
          stroke={PALETTE.gold}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </g>

      {ORNAMENTS.map((o, i) => (
        <g
          key={`${o.x}-${o.y}`}
          className="amb-twinkle"
          style={{ animationDelay: `${(i * 0.42).toFixed(2)}s` }}
        >
          <circle cx={o.x} cy={o.y} r={2.1} fill={o.fill} />
        </g>
      ))}
    </svg>
  );
}
