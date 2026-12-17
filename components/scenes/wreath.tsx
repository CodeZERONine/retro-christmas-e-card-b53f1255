import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const LEAVES = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
const BERRIES = [0, 1, 2, 3, 4].map((i) => i * 72 + 36);

export function WreathScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <circle
        pathLength={1}
        className="ds"
        cx="50"
        cy="48"
        r="26"
        fill="none"
        stroke={PALETTE.forest}
        strokeWidth={1.4}
        opacity={0.55}
      />

      {LEAVES.map((angle, i) => (
        <ellipse
          key={angle}
          pathLength={1}
          className="ds"
          cx="50"
          cy="21"
          rx="4.6"
          ry="9.6"
          transform={`rotate(${angle} 50 48)`}
          fill={i % 2 === 0 ? PALETTE.emerald : PALETTE.forest}
          stroke={PALETTE.cream}
          strokeWidth={1.3}
        />
      ))}

      {BERRIES.map((angle, i) => (
        <circle
          key={angle}
          cx={50 + 13.5 * Math.cos((angle * Math.PI) / 180)}
          cy={48 + 13.5 * Math.sin((angle * Math.PI) / 180)}
          r={2.3}
          fill={PALETTE.gold}
          stroke={PALETTE.cream}
          strokeWidth={0.9}
          opacity={0.95}
          style={{ animationDelay: `${i * 0.4}s` }}
          className="amb-twinkle"
        />
      ))}

      <g key={burst} className={burst > 0 ? "react-swing" : "amb-swing-wide"}>
        <path
          pathLength={1}
          className="ds"
          d="M50,70 L38,60 L38,74 Z"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <path
          pathLength={1}
          className="ds"
          d="M50,70 L62,60 L62,74 Z"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <path
          pathLength={1}
          className="ds"
          d="M50,70 L44,84 L50,81 L56,84 Z"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <circle
          pathLength={1}
          className="ds"
          cx="50"
          cy="70"
          r="3.4"
          fill={PALETTE.gold}
          stroke={PALETTE.cream}
          strokeWidth={1.3}
        />
      </g>
    </svg>
  );
}
