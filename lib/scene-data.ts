/**
 * Positions measured from the artwork in public/art (see the cutout script
 * notes in README). All values are percentages of the trimmed image box,
 * so overlays stay glued to the art at any size.
 */

export const SENDER = "Akshansh Gusain";

/** Background track, licensed through Epidemic Sound. */
export const MUSIC = {
  src: "/audio/holly-jolly.m4a",
  title: "A Holly Jolly One",
  artist: "Arthur Benson",
};

/** Ornament centres on the tree, [x%, y%] of tree.webp (753 × 1040). */
export const TREE_LIGHTS: [number, number][] = [
  [33.67, 20.67], [44.95, 22.16], [51.33, 28.41], [30.08, 32.07],
  [43.82, 37.79], [27.76, 44.47], [49.67, 45.43], [47.28, 54.42],
  [9.83, 61.83], [66.93, 62.5], [25.63, 64.42], [57.3, 64.76],
  [13.08, 72.88], [53.12, 72.88],
];

/** Gold star at the top of the tree, [x%, y%]. */
export const TREE_STAR: [number, number] = [38.31, 5.42];

/** Window boxes on village-street.webp (841 × 483): [x%, y%, w%, h%]. */
export const VILLAGE_WINDOWS: [number, number, number, number][] = [
  [5.95, 76.81, 2.85, 6.21], [16.05, 76.81, 2.98, 6.21],
  [25.21, 80.33, 2.73, 5.79], [34.6, 80.33, 2.74, 5.79],
  [43.52, 76.81, 2.86, 6.21], [53.75, 76.81, 2.85, 6.21],
  [62.78, 80.54, 2.74, 5.58], [72.18, 80.33, 2.73, 5.79],
  [80.98, 76.81, 3.09, 6.21], [91.2, 76.6, 3.1, 6.42],
];

/**
 * The three gift layers share one 522 × 735 canvas. Each box rests on the
 * one below; these are the y% of each box's bottom edge (its landing line).
 */
export const GIFT_FLOORS = { base: 100, mid: 65.85, top: 34.83 } as const;

/* ------------------------------------------------------------ star field */

/** Small deterministic PRNG so server and client render the same sky. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type SkyStar = {
  x: number;
  y: number;
  size: number;
  gold: boolean;
  delay: number;
  period: number;
  sparkle: boolean;
};

export const SKY_STARS: SkyStar[] = (() => {
  const rand = mulberry32(1225);
  const stars: SkyStar[] = [];
  let guard = 0;
  while (stars.length < 54 && guard++ < 2000) {
    const x = rand() * 100;
    const y = rand() * 70;
    // keep the greeting clear so the type always reads cleanly
    if (x > 26 && x < 74 && y > 18 && y < 72) continue;
    const big = rand() < 0.22;
    stars.push({
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
      size: big ? 9 + rand() * 9 : 2 + rand() * 3.2,
      gold: rand() < 0.45,
      delay: Math.round(rand() * 6000) / 1000,
      period: Math.round((2.6 + rand() * 3.8) * 100) / 100,
      sparkle: big,
    });
  }
  return stars;
})();
