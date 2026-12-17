import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

export function CardinalScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path
        pathLength={1}
        className="ds"
        d="M4,82 Q40,71 96,74"
        fill="none"
        stroke={PALETTE.forest}
        strokeWidth={2.2}
        strokeLinecap="round"
      />

      <g key={burst}>
        <g className="amb-tail">
          <polygon
            pathLength={1}
            className="ds"
            points="20,62 36,57 33,70"
            fill={PALETTE.tomato}
            stroke={PALETTE.forest}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
        </g>

        <ellipse
          pathLength={1}
          className="ds"
          cx="48"
          cy="58"
          rx="17"
          ry="13"
          fill={PALETTE.tomato}
          stroke={PALETTE.forest}
          strokeWidth={1.5}
        />
        <ellipse
          pathLength={1}
          className="ds"
          cx="50"
          cy="59"
          rx="10"
          ry="7"
          fill={PALETTE.rose}
          stroke={PALETTE.forest}
          strokeWidth={1.4}
        />

        <g className="amb-head">
          <polygon
            pathLength={1}
            className="ds"
            points="58,35 68,20 71,36"
            fill={PALETTE.tomato}
            stroke={PALETTE.forest}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
          <circle
            pathLength={1}
            className="ds"
            cx="64"
            cy="43"
            r="9.5"
            fill={PALETTE.tomato}
            stroke={PALETTE.forest}
            strokeWidth={1.5}
          />
          <polygon
            pathLength={1}
            className="ds"
            points="73,41 84,44 73,48"
            fill={PALETTE.gold}
            stroke={PALETTE.forest}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
          <circle cx="67" cy="41" r="1.7" fill={PALETTE.ink} />
        </g>

        <path
          d="M42,70 L42,76 M54,70 L54,76"
          stroke={PALETTE.forest}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </g>

      <g className="amb-twinkle" style={{ animationDelay: "0.6s" }}>
        <circle cx="24" cy="72" r="2.6" fill={PALETTE.tomato} />
        <circle cx="31" cy="76" r="2.6" fill={PALETTE.tomato} />
        <circle cx="27" cy="80" r="2.6" fill={PALETTE.tomato} />
      </g>
      <ellipse
        pathLength={1}
        className="ds"
        cx="36"
        cy="69"
        rx="6"
        ry="3"
        transform="rotate(-24 36 69)"
        fill={PALETTE.emerald}
        stroke={PALETTE.forest}
        strokeWidth={1.4}
      />
    </svg>
  );
}
