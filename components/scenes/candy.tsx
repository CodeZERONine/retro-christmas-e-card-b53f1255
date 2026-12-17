import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const CANE = "M62,22 A17,17 0 0 0 28,22 L28,80";

const STRIPES = Array.from({ length: 9 }, (_, i) => -34 + i * 15);

export function CandyScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="17 3 66 89"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <mask id="cane-mask" maskUnits="userSpaceOnUse">
          <path
            d={CANE}
            fill="none"
            stroke="#fff"
            strokeWidth={17}
            strokeLinecap="round"
          />
        </mask>
      </defs>

      <g key={burst} className={burst > 0 ? "fade-in" : undefined}>
        <g mask="url(#cane-mask)">
          <rect x="0" y="0" width="100" height="100" fill={PALETTE.cream} />
          {STRIPES.map((y, i) => (
            <rect
              key={i}
              x="-20"
              y={y}
              width="140"
              height={7}
              fill={PALETTE.tomato}
              transform="rotate(-24 50 50)"
            />
          ))}
        </g>
      </g>

      <path
        pathLength={1}
        className="ds"
        d={CANE}
        fill="none"
        stroke={PALETTE.forest}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </svg>
  );
}
