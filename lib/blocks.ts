export type BlockId =
  | "hero"
  | "tree"
  | "night"
  | "baubles"
  | "wreath"
  | "gifts"
  | "village";

export type WipeDirection = "l" | "r" | "t" | "b";

export type BlockSpec = {
  id: BlockId;
  /** fallback colour behind the artwork — always the artwork's own background */
  bg: string;
  /** direction the panel wipes in from during the intro */
  dir: WipeDirection;
  /** stagger delay for the intro wipe, in ms */
  delay: number;
  /** parallax depth multiplier */
  depth: number;
  label: string;
  /** artwork, omitted for the hero text panel */
  art?: string;
  /** keeps the subject of the artwork centred inside its crop */
  focus?: string;
  /** Ken Burns drift: negative delay desynchronises the tiles */
  kbDelay: number;
  /** Ken Burns drift duration in seconds */
  kbSpeed: number;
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
 * then the scenes fan out across the mosaic.
 */
export const BLOCKS: BlockSpec[] = [
  {
    id: "hero",
    bg: PALETTE.cream,
    dir: "l",
    delay: 40,
    depth: 0.25,
    label: "Merry Christmas greeting",
    kbDelay: 0,
    kbSpeed: 0,
  },
  {
    id: "tree",
    bg: PALETTE.forest,
    dir: "t",
    delay: 220,
    depth: 1.1,
    label: "Tiered fir tree with a gold star and ornaments",
    art: "/generated/art-tree.png",
    focus: "center 46%",
    kbDelay: -4,
    kbSpeed: 34,
  },
  {
    id: "night",
    bg: PALETTE.ink,
    dir: "r",
    delay: 340,
    depth: 0.7,
    label:
      "Night sky with a crescent moon, stars and Santa's sleigh pulled by leaping reindeer",
    art: "/generated/art-night.png",
    focus: "center 48%",
    kbDelay: -12,
    kbSpeed: 44,
  },
  {
    id: "baubles",
    bg: PALETTE.blush,
    dir: "l",
    delay: 620,
    depth: 1.25,
    label: "Hanging glass baubles on strings",
    art: "/generated/art-baubles.png",
    kbDelay: -8,
    kbSpeed: 30,
  },
  {
    id: "wreath",
    bg: PALETTE.rose,
    dir: "t",
    delay: 740,
    depth: 0.9,
    label: "Lush wreath with a red bow",
    art: "/generated/art-wreath.png",
    kbDelay: -18,
    kbSpeed: 38,
  },
  {
    id: "gifts",
    bg: PALETTE.tomato,
    dir: "b",
    delay: 860,
    depth: 1.15,
    label: "Pile of wrapped gifts with ribbons",
    art: "/generated/art-gifts.png",
    kbDelay: -2,
    kbSpeed: 32,
  },
  {
    id: "village",
    bg: PALETTE.forest,
    dir: "t",
    delay: 980,
    depth: 0.8,
    label: "Snowy village with glowing windows and smoking chimneys",
    art: "/generated/art-village.png",
    focus: "center 55%",
    kbDelay: -14,
    kbSpeed: 40,
  },
];
