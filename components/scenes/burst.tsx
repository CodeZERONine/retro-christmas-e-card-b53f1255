import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const RAYS = Array.from({ length: 16 }, (_, i) => i);

export function BurstScene(_props: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {RAYS.map((i) => {
        const angle = i * 22.5;
        const long = i % 2 === 0;
        const outer = long ? 44 : 30;
        const width = long ? 2.9 : 1.9;
        const fill = long ? PALETTE.cream : PALETTE.gold;
        return (
          <g
            key={i}
            className="amb-ray"
            style={{ animationDelay: `${(i * 0.16).toFixed(2)}s` }}
          >
            <polygon
              points={`50,${50 - 8} ${50 - width},${50 - outer} ${50 + width},${50 - outer}`}
              transform={`rotate(${angle} 50 50)`}
              fill={fill}
            />
          </g>
        );
      })}
      <circle
        pathLength={1}
        className="ds"
        cx="50"
        cy="50"
        r="9"
        fill={PALETTE.gold}
        stroke={PALETTE.cream}
        strokeWidth={1.6}
      />
      <circle cx="50" cy="50" r="4" fill={PALETTE.tomato} />
    </svg>
  );
}
