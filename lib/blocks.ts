export type BlockId =
  | "hero"
  | "tree"
  | "night"
  | "baubles"
  | "wreath"
  | "gifts"
  | "candle"
  | "snow"
  | "cardinal"
  | "village"
  | "bell"
  | "burst"
  | "candy";

export type WipeDirection = "l" | "r" | "t" | "b";

export type BlockSpec = {
  id: BlockId;
  bg: string;
  dir: WipeDirection;
  /** stagger delay for the intro wipe, in ms */
  delay: number;
  /** parallax depth multiplier */
  depth: number;
  label: string;
};

export const PALETTE = {
  cream: "#FAF3E7",
  forest: "#0F4C3A",
  emerald: "#1E8A5F",
  tomato: "#E8472B",
  blush: "#F6A9C0",
  rose: "#E77FA3",
  gold: "#D4A84B",
  ink: "#1B1B1B",
} as const;

/**
 * Order matters only for the intro stagger: the hero unfolds first,
 * then the scenes fan out from the centre of the composition.
 */
export const BLOCKS: BlockSpec[] = [
  {
    id: "hero",
    bg: PALETTE.cream,
    dir: "l",
    delay: 60,
    depth: 0.25,
    label: "Merry Christmas greeting",
  },
  {
    id: "tree",
    bg: PALETTE.forest,
    dir: "t",
    delay: 240,
    depth: 1.1,
    label: "Tiered fir tree with a gold star",
  },
  {
    id: "night",
    bg: PALETTE.ink,
    dir: "r",
    delay: 320,
    depth: 0.7,
    label: "Starry night with a sleigh and reindeer",
  },
  {
    id: "baubles",
    bg: PALETTE.blush,
    dir: "r",
    delay: 430,
    depth: 1.25,
    label: "Three hanging baubles",
  },
  {
    id: "wreath",
    bg: PALETTE.rose,
    dir: "b",
    delay: 520,
    depth: 0.9,
    label: "Leaf wreath with a ribbon",
  },
  {
    id: "gifts",
    bg: PALETTE.tomato,
    dir: "b",
    delay: 610,
    depth: 1.15,
    label: "Stack of wrapped gifts",
  },
  {
    id: "village",
    bg: PALETTE.forest,
    dir: "t",
    delay: 700,
    depth: 0.8,
    label: "Little snowy village with lit windows",
  },
  {
    id: "bell",
    bg: PALETTE.gold,
    dir: "t",
    delay: 780,
    depth: 1.3,
    label: "Gold bell with a bow",
  },
  {
    id: "cardinal",
    bg: PALETTE.cream,
    dir: "b",
    delay: 860,
    depth: 1,
    label: "Cardinal on a branch with berries",
  },
  {
    id: "burst",
    bg: PALETTE.tomato,
    dir: "r",
    delay: 940,
    depth: 0.65,
    label: "Mid-century starburst",
  },
  {
    id: "candle",
    bg: PALETTE.forest,
    dir: "l",
    delay: 1020,
    depth: 1.2,
    label: "Lit candle with holly",
  },
  {
    id: "snow",
    bg: PALETTE.emerald,
    dir: "l",
    delay: 1090,
    depth: 0.95,
    label: "Six-point snowflake",
  },
  {
    id: "candy",
    bg: PALETTE.blush,
    dir: "b",
    delay: 1160,
    depth: 1.05,
    label: "Striped candy cane",
  },
];
