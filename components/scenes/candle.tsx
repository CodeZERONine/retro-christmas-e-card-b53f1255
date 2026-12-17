import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

export function CandleScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="17 9 66 84"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g className="amb-glow">
        <circle cx="50" cy="32" r="17" fill={PALETTE.gold} opacity={0.35} />
      </g>

      <g key={burst} className={burst > 0 ? "react-lid" : undefined}>
        <g className="amb-flicker">
          <path
            pathLength={1}
            className="ds"
            d="M50,17 C54,23 56,27 56,31 A6,6 0 0 1 44,31 C44,27 46,23 50,17 Z"
            fill={PALETTE.gold}
            stroke={PALETTE.cream}
            strokeWidth={1.4}
          />
        </g>
      </g>

      <line
        x1="50"
        y1="37"
        x2="50"
        y2="42"
        stroke={PALETTE.cream}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      <rect
        pathLength={1}
        className="ds"
        x="39"
        y="42"
        width="22"
        height="40"
        fill={PALETTE.cream}
        stroke={PALETTE.cream}
        strokeWidth={1.4}
      />
      <path
        pathLength={1}
        className="ds"
        d="M39,42 A11,4 0 0 1 61,42"
        fill={PALETTE.cream}
        stroke={PALETTE.cream}
        strokeWidth={1.2}
      />
      <line
        x1="45"
        y1="50"
        x2="45"
        y2="78"
        stroke={PALETTE.gold}
        strokeWidth={1.4}
        opacity={0.7}
      />

      <rect
        pathLength={1}
        className="ds"
        x="32"
        y="82"
        width="36"
        height="7"
        rx="3"
        fill={PALETTE.gold}
        stroke={PALETTE.cream}
        strokeWidth={1.3}
      />

      <g>
        <ellipse
          pathLength={1}
          className="ds"
          cx="28"
          cy="80"
          rx="9"
          ry="4.6"
          transform="rotate(-26 28 80)"
          fill={PALETTE.emerald}
          stroke={PALETTE.cream}
          strokeWidth={1.2}
        />
        <ellipse
          pathLength={1}
          className="ds"
          cx="72"
          cy="80"
          rx="9"
          ry="4.6"
          transform="rotate(26 72 80)"
          fill={PALETTE.emerald}
          stroke={PALETTE.cream}
          strokeWidth={1.2}
        />
        <circle cx="34" cy="74" r="2.4" fill={PALETTE.tomato} />
        <circle cx="66" cy="74" r="2.4" fill={PALETTE.tomato} />
        <circle cx="50" cy="76" r="2.4" fill={PALETTE.tomato} />
      </g>
    </svg>
  );
}
