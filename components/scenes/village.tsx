import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const WINDOWS = [
  { x: 24, y: 64, d: 0 },
  { x: 35, y: 64, d: 1.6 },
  { x: 50, y: 58, d: 3.1 },
  { x: 50, y: 71, d: 0.9 },
  { x: 61, y: 58, d: 2.4 },
  { x: 74, y: 68, d: 4.2 },
  { x: 84, y: 68, d: 1.2 },
];

export function VillageScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g key={burst}>
        <rect
          pathLength={1}
          className="ds"
          x="18"
          y="60"
          width="28"
          height="26"
          fill={PALETTE.cream}
          stroke={PALETTE.cream}
          strokeWidth={1.5}
        />
        <polygon
          pathLength={1}
          className="ds"
          points="14,60 50,60 32,42"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />

        <rect
          pathLength={1}
          className="ds"
          x="44"
          y="52"
          width="26"
          height="34"
          fill={PALETTE.cream}
          stroke={PALETTE.cream}
          strokeWidth={1.5}
        />
        <polygon
          pathLength={1}
          className="ds"
          points="40,52 74,52 57,32"
          fill={PALETTE.gold}
          stroke={PALETTE.cream}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <rect
          pathLength={1}
          className="ds"
          x="60"
          y="34"
          width="5"
          height="10"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.4}
        />

        <rect
          pathLength={1}
          className="ds"
          x="74"
          y="64"
          width="20"
          height="22"
          fill={PALETTE.cream}
          stroke={PALETTE.cream}
          strokeWidth={1.5}
        />
        <polygon
          pathLength={1}
          className="ds"
          points="71,64 97,64 84,50"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />

        <path
          d="M4,86 L96,86"
          stroke={PALETTE.cream}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>

      {WINDOWS.map((w, i) => (
        <g
          key={i}
          className="amb-window"
          style={{ animationDelay: `${w.d}s` }}
        >
          <rect
            x={w.x}
            y={w.y}
            width={5.5}
            height={6}
            fill={PALETTE.gold}
          />
        </g>
      ))}

      {[0, 1, 2].map((i) => (
        <g
          key={i}
          className="amb-smoke"
          style={{ animationDelay: `${(i * 1.1).toFixed(1)}s` }}
        >
          <circle
            cx={62.5}
            cy={30}
            r={2.4}
            fill="none"
            stroke={PALETTE.cream}
            strokeWidth={1.1}
          />
        </g>
      ))}
    </svg>
  );
}
