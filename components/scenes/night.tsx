"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PALETTE } from "@/lib/blocks";
import type { SceneProps } from "./types";

const STARS = [
  { x: 16, y: 18, r: 2.6, d: 0 },
  { x: 34, y: 34, r: 1.7, d: 0.7 },
  { x: 24, y: 52, r: 2, d: 1.4 },
  { x: 48, y: 14, r: 1.5, d: 2.1 },
  { x: 62, y: 48, r: 1.8, d: 0.4 },
  { x: 88, y: 62, r: 2.2, d: 1.1 },
  { x: 12, y: 74, r: 1.5, d: 1.9 },
  { x: 76, y: 12, r: 1.6, d: 2.6 },
  { x: 92, y: 30, r: 2, d: 1.6 },
  { x: 38, y: 72, r: 1.4, d: 0.9 },
];

const GLIDE_TIMES = [0, 0.25, 0.5, 0.75, 1];

function Star({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r * 0.42;
  return (
    <polygon
      points={`${x},${y - r} ${x + k},${y - k} ${x + r},${y} ${x + k},${y + k} ${x},${y + r} ${x - k},${y + k} ${x - r},${y} ${x - k},${y - k}`}
      fill={PALETTE.cream}
    />
  );
}

/** Leaping reindeer + sleigh, drawn once as a single travelling unit. */
function SleighUnit({ burst }: { burst: number }) {
  return (
    <g transform="translate(0 48)" key={burst}>
      {/* ── sleigh ───────────────────────────────────────────── */}
      <g>
        <path
          pathLength={1}
          className="ds"
          d="M1.4 12.6 L1.4 5.4 C1.4 3.4 3 2.2 5 2.2 L13.6 2.2 C17 2.2 19.4 4.6 19.4 8 L19.4 9.6 C19.4 11.4 18 12.6 16.2 12.6 Z"
          fill={PALETTE.tomato}
          stroke={PALETTE.cream}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M3.6 2.2 C1.4 1.4 0.4 2.8 1.6 4.2"
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <path
          d="M1.6 15.6 L18.2 15.6 C20.4 15.6 21.4 14 21 12.4"
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={1.3}
          strokeLinecap="round"
        />
        <path
          d="M5 12.6 L5 15.6 M15 12.6 L15 15.6"
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <path
          d="M6 7.4 L13.4 7.4"
          fill="none"
          stroke={PALETTE.cream}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
      </g>

      {/* ── reins ────────────────────────────────────────────── */}
      <path
        d="M18.4 4.4 C30 4.2 44 6.2 52.6 9.4"
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <path
        d="M18.2 6.4 C30 7.2 43 8.8 51.4 10.8"
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={0.9}
        strokeLinecap="round"
        opacity={0.75}
      />

      {/* ── reindeer ─────────────────────────────────────────── */}
      <g>
        {/* antlers */}
        <g
          fill="none"
          stroke={PALETTE.cream}
          strokeWidth={1.15}
          strokeLinecap="round"
        >
          <path d="M58.6 2.6 C58.8 0.8 58.4 -0.8 57.2 -2.2" />
          <path d="M58.5 1.2 L60.6 0.4" />
          <path d="M58.2 -0.4 L60 -1.6" />
          <path d="M57.4 2.6 C57 -0.4 56.4 -1.6 55.2 -2.6" />
          <path d="M56.6 0.2 L54.4 -0.2" />
        </g>

        {/* legs — mid leap, tapered */}
        <polygon
          points="46.8,11 48.2,11.6 56.6,19.8 55.2,20.6"
          fill={PALETTE.cream}
        />
        <polygon
          points="49.4,10.4 51,9.8 60.6,17.6 59.2,19"
          fill={PALETTE.cream}
        />
        <polygon
          points="37.8,11.8 39.2,12.2 31.6,20.6 30.4,19.8"
          fill={PALETTE.cream}
        />
        <polygon
          points="35.8,11.2 37.4,11.6 28.4,18.6 27.2,17.6"
          fill={PALETTE.cream}
        />

        {/* tail */}
        <polygon points="32.6,9 29.4,7.6 32.2,10.4" fill={PALETTE.cream} />

        {/* ear */}
        <polygon points="57.6,3.2 55,1.2 57.9,2.2" fill={PALETTE.cream} />

        {/* body, neck and head in one continuous silhouette */}
        <path
          pathLength={1}
          className="ds"
          d="M33 13.4 C31.6 11.6 32 9.2 34 8 C37 6.6 41 6.2 45 6.4 C48 6.6 50.4 7.4 52.4 8.8 L55.2 4.8 C56.2 3.4 57.4 2.6 58.8 2.6 C60.6 2.6 61.6 3.6 61.2 4.8 C60.8 5.8 59.6 6.2 58.2 6.4 C56 6.8 54.4 7.8 53.2 9.6 C51.6 12 48.6 13.2 44.6 13.6 C40.6 14 36 14 33 13.4 Z"
          fill={PALETTE.cream}
          stroke={PALETTE.cream}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />

        {/* eye */}
        <circle cx={59.4} cy={4.2} r={0.55} fill={PALETTE.ink} />
      </g>
    </g>
  );
}

export function NightScene({ burst }: SceneProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      className="scene"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {STARS.map((s, i) => (
        <g
          key={i}
          className="amb-twinkle"
          style={{ animationDelay: `${s.d}s` }}
        >
          <Star x={s.x} y={s.y} r={s.r} />
        </g>
      ))}

      <g className="amb-twinkle" style={{ animationDelay: "1.2s" }}>
        <path
          d="M14,30 L26,36"
          stroke={PALETTE.gold}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <path
          className="amb-shoot"
          d="M6,22 L24,30"
          stroke={PALETTE.cream}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>

      <g key={burst}>
        <circle
          pathLength={1}
          className="ds"
          cx="72"
          cy="27"
          r="11"
          fill={PALETTE.gold}
          stroke={PALETTE.gold}
          strokeWidth="1.4"
        />
        <circle cx="78" cy="23" r="9.5" fill={PALETTE.ink} />
      </g>

      <motion.g
        initial={false}
        animate={
          reduce
            ? { x: 14, y: 0, opacity: 1 }
            : {
                x: [-68, -25, 20, 62, 106],
                y: [0, -1.6, 0.4, -1.2, 0],
                opacity: [0, 1, 1, 1, 0],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration: 24,
                times: GLIDE_TIMES,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: 1.2,
              }
        }
      >
        <SleighUnit burst={burst} />
      </motion.g>
    </svg>
  );
}
