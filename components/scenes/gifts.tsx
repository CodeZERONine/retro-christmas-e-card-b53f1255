import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

export function GiftsScene({ burst }: SceneProps) {
  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {/* small gift, left */}
      <rect
        pathLength={1}
        className="ds"
        x="5"
        y="64"
        width="25"
        height="22"
        rx="1.5"
        fill={PALETTE.blush}
        stroke={PALETTE.cream}
        strokeWidth={1.4}
      />
      <rect
        pathLength={1}
        className="ds"
        x="15"
        y="64"
        width="5"
        height="22"
        fill={PALETTE.cream}
      />
      <rect
        pathLength={1}
        className="ds"
        x="5"
        y="72"
        width="25"
        height="5"
        fill={PALETTE.cream}
      />

      {/* small gift, right */}
      <rect
        pathLength={1}
        className="ds"
        x="71"
        y="68"
        width="24"
        height="18"
        rx="1.5"
        fill={PALETTE.gold}
        stroke={PALETTE.cream}
        strokeWidth={1.4}
      />
      <rect
        pathLength={1}
        className="ds"
        x="81"
        y="68"
        width="4.5"
        height="18"
        fill={PALETTE.forest}
      />

      {/* tall gift, centre */}
      <rect
        pathLength={1}
        className="ds"
        x="33"
        y="44"
        width="34"
        height="42"
        rx="1.5"
        fill={PALETTE.cream}
        stroke={PALETTE.forest}
        strokeWidth={1.5}
      />
      <rect
        pathLength={1}
        className="ds"
        x="46"
        y="44"
        width="8"
        height="42"
        fill={PALETTE.tomato}
      />
      <rect
        pathLength={1}
        className="ds"
        x="33"
        y="62"
        width="34"
        height="8"
        fill={PALETTE.tomato}
      />

      {/* lid + bow */}
      <g key={burst} className={burst > 0 ? "react-lid" : undefined}>
        <rect
          pathLength={1}
          className="ds"
          x="29"
          y="36"
          width="42"
          height="9"
          rx="1.5"
          fill={PALETTE.gold}
          stroke={PALETTE.forest}
          strokeWidth={1.5}
        />
        <ellipse
          pathLength={1}
          className="ds"
          cx="44"
          cy="29"
          rx="7"
          ry="4.6"
          transform="rotate(-18 44 29)"
          fill={PALETTE.tomato}
          stroke={PALETTE.forest}
          strokeWidth={1.4}
        />
        <ellipse
          pathLength={1}
          className="ds"
          cx="56"
          cy="29"
          rx="7"
          ry="4.6"
          transform="rotate(18 56 29)"
          fill={PALETTE.tomato}
          stroke={PALETTE.forest}
          strokeWidth={1.4}
        />
        <circle
          pathLength={1}
          className="ds"
          cx="50"
          cy="33"
          r="3.4"
          fill={PALETTE.gold}
          stroke={PALETTE.forest}
          strokeWidth={1.4}
        />
      </g>

      {burst > 0 && (
        <g key={`spark-${burst}`}>
          {[
            [38, 24],
            [50, 18],
            [62, 24],
            [30, 30],
            [70, 31],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={1.5} fill={PALETTE.gold} />
          ))}
        </g>
      )}
    </svg>
  );
}
