import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const ARMS = [0, 60, 120, 180, 240, 300];

export function SnowScene(_props: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g className="amb-spin">
        {ARMS.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 50 50)`}>
            <path
              pathLength={1}
              className="ds"
              d="M50,50 L50,11"
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <path
              pathLength={1}
              className="ds"
              d="M50,22 L42,15 M50,22 L58,15 M50,34 L44,28 M50,34 L56,28"
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <polygon
              pathLength={1}
              className="ds"
              points="50,6 52.4,11 50,16 47.6,11"
              fill={PALETTE.gold}
              stroke={PALETTE.gold}
              strokeWidth={1.2}
            />
          </g>
        ))}
      </g>
      <polygon
        pathLength={1}
        className="ds"
        points="50,43 56,46.5 56,53.5 50,57 44,53.5 44,46.5"
        fill={PALETTE.gold}
        stroke={PALETTE.cream}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}
