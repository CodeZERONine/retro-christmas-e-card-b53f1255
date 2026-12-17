import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const STARS = [
  { x: 16, y: 18, r: 2.6, d: 0 },
  { x: 34, y: 34, r: 1.7, d: 0.7 },
  { x: 24, y: 52, r: 2, d: 1.4 },
  { x: 48, y: 14, r: 1.5, d: 2.1 },
  { x: 62, y: 48, r: 1.8, d: 0.4 },
  { x: 88, y: 62, r: 2.2, d: 1.1 },
  { x: 12, y: 74, r: 1.5, d: 1.9 },
  { x: 76, y: 12, r: 1.6, d: 2.6 },
  { x: 92, y: 30, r: 2, d: 1.6 },
  { x: 38, y: 72, r: 1.4, d: 0.9 },
];

function Star({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r * 0.42;
  return (
    <polygon
      points={`${x},${y - r} ${x + k},${y - k} ${x + r},${y} ${x + k},${y + k} ${x},${y + r} ${x - k},${y + k} ${x - r},${y} ${x - k},${y - k}`}
      fill={PALETTE.cream}
    />
  );
}

export function NightScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {STARS.map((s, i) => (
        <g
          key={i}
          className="amb-twinkle"
          style={{ animationDelay: `${s.d}s` }}
        >
          <Star x={s.x} y={s.y} r={s.r} />
        </g>
      ))}

      <g className="amb-twinkle" style={{ animationDelay: "1.2s" }}>
        <path
          d="M14,30 L26,36"
          stroke={PALETTE.gold}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <path
          className="amb-shoot"
          d="M6,22 L24,30"
          stroke={PALETTE.cream}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>

      <g key={burst}>
        <circle
          pathLength={1}
          className="ds"
          cx="72"
          cy="27"
          r="11"
          fill={PALETTE.gold}
          stroke={PALETTE.gold}
          strokeWidth={1.4}
        />
        <circle cx="78" cy="23" r="9.5" fill={PALETTE.ink} />
      </g>

      <g className="amb-glide">
        <g transform="translate(6 62)">
          <ellipse
            pathLength={1}
            className="ds"
            cx="14"
            cy="0"
            rx="9"
            ry="5"
            fill={PALETTE.cream}
            stroke={PALETTE.cream}
            strokeWidth={1.2}
          />
          <polygon
            pathLength={1}
            className="ds"
            points="21,-2 27,-13 30,-12 25,0"
            fill={PALETTE.cream}
            stroke={PALETTE.cream}
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
          <circle
            pathLength={1}
            className="ds"
            cx="28"
            cy="-14"
            r="3.2"
            fill={PALETTE.cream}
            stroke={PALETTE.cream}
            strokeWidth={1.2}
          />
          <path
            d="M26,-17 L24,-24 M30,-17 L32,-24"
            stroke={PALETTE.cream}
            strokeWidth={1.3}
            strokeLinecap="round"
          />
          <path
            d="M8,5 L7,12 M14,5 L14,12 M19,5 L20,12"
            stroke={PALETTE.cream}
            strokeWidth={1.3}
            strokeLinecap="round"
          />
          <path
            d="M40,0 L46,-3 L64,-3 L68,6 L40,6 Z"
            fill={PALETTE.tomato}
            stroke={PALETTE.cream}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          <path
            d="M40,9 L70,9"
            stroke={PALETTE.gold}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <path
            d="M48,6 L48,9 M62,6 L62,9"
            stroke={PALETTE.gold}
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
