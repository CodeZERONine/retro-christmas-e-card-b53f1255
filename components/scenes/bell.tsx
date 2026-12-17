import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

export function BellScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="22 7 56 76"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g className="amb-swing">
        <path
          pathLength={1}
          className="ds"
          d="M40,24 A10,10 0 0 1 60,24"
          fill="none"
          stroke={PALETTE.forest}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <g key={burst} className={burst > 0 ? "react-bell" : undefined}>
          <path
            pathLength={1}
            className="ds"
            d="M50,26 C37,26 33,44 31,58 L69,58 C67,44 63,26 50,26 Z"
            fill={PALETTE.forest}
            stroke={PALETTE.cream}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <rect
            pathLength={1}
            className="ds"
            x="26"
            y="58"
            width="48"
            height="8"
            rx="2"
            fill={PALETTE.forest}
            stroke={PALETTE.cream}
            strokeWidth={1.6}
          />
          <path
            pathLength={1}
            className="ds"
            d="M50,66 L50,72"
            fill="none"
            stroke={PALETTE.cream}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <circle
            pathLength={1}
            className="ds"
            cx="50"
            cy="75"
            r="4.4"
            fill={PALETTE.tomato}
            stroke={PALETTE.cream}
            strokeWidth={1.5}
          />
        </g>

        <g>
          <ellipse
            pathLength={1}
            className="ds"
            cx="43"
            cy="16"
            rx="7"
            ry="5"
            transform="rotate(-22 43 16)"
            fill={PALETTE.tomato}
            stroke={PALETTE.cream}
            strokeWidth={1.4}
          />
          <ellipse
            pathLength={1}
            className="ds"
            cx="57"
            cy="16"
            rx="7"
            ry="5"
            transform="rotate(22 57 16)"
            fill={PALETTE.tomato}
            stroke={PALETTE.cream}
            strokeWidth={1.4}
          />
          <circle cx="50" cy="18" r="3" fill={PALETTE.cream} />
        </g>
      </g>

      <path
        pathLength={1}
        className="ds"
        d="M36,40 C34,48 34,54 35,58"
        fill="none"
        stroke={PALETTE.cream}
        strokeWidth={1.4}
        strokeLinecap="round"
        opacity={0.7}
      />
    </svg>
  );
}
