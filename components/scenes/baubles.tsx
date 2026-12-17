import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const BAUBLES = [
  { x: 26, drop: 22, r: 9.5, fill: PALETTE.tomato, dur: "4.2s", delay: "0s" },
  { x: 50, drop: 33, r: 11.5, fill: PALETTE.gold, dur: "5.6s", delay: "0.7s" },
  { x: 74, drop: 16, r: 8.5, fill: PALETTE.forest, dur: "6.4s", delay: "1.3s" },
];

export function BaublesScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {BAUBLES.map((b) => (
        <g
          key={b.x}
          className="amb-swing"
          style={{ animationDuration: b.dur, animationDelay: b.delay }}
        >
          <line
            x1={b.x}
            y1="0"
            x2={b.x}
            y2={b.drop}
            stroke={PALETTE.forest}
            strokeWidth={1.1}
            opacity={0.65}
          />
          <g
            key={burst}
            className={burst > 0 ? "react-swing" : undefined}
            style={{ animationDelay: "0s" }}
          >
            <rect
              x={b.x - 3}
              y={b.drop}
              width="6"
              height="4"
              rx="1"
              fill={PALETTE.forest}
            />
            <circle
              pathLength={1}
              className="ds"
              cx={b.x}
              cy={b.drop + 4 + b.r}
              r={b.r}
              fill={b.fill}
              stroke={PALETTE.forest}
              strokeWidth={1.5}
            />
            <g className="amb-pulse" style={{ animationDelay: b.delay }}>
              <ellipse
                cx={b.x - b.r * 0.34}
                cy={b.drop + 4 + b.r * 0.62}
                rx={b.r * 0.22}
                ry={b.r * 0.34}
                fill={PALETTE.cream}
                opacity={0.85}
                transform={`rotate(-24 ${b.x - b.r * 0.34} ${
                  b.drop + 4 + b.r * 0.62
                })`}
              />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
