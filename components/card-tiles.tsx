import type { ReactNode } from "react";

export const PINK = "#FF9FCB";
export const TOMATO = "#FF5A36";
export const GREEN = "#00A651";
export const PAPER = "#FFF8EF";
export const INK = "#2E1A12";

type Tile = {
  id: string;
  bg: string;
  label: string;
  art: ReactNode;
};

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const tree = (
  <Svg>
    <g className="rc-swing">
      <path d="M50 8 L70 40 H30 Z" fill={GREEN} />
      <path d="M50 26 L78 62 H22 Z" fill={GREEN} />
      <path d="M50 46 L88 84 H12 Z" fill={GREEN} />
      <rect x="44" y="82" width="12" height="12" rx="2" fill={TOMATO} />
      <circle cx="50" cy="12" r="5" fill={PAPER} />
    </g>
  </Svg>
);

const holly = (
  <Svg>
    <g className="rc-bob">
      <ellipse cx="34" cy="40" rx="22" ry="11" fill={PAPER} transform="rotate(-32 34 40)" />
      <ellipse cx="66" cy="40" rx="22" ry="11" fill={PAPER} transform="rotate(32 66 40)" />
      <ellipse cx="50" cy="26" rx="11" ry="20" fill={PAPER} />
      <circle cx="42" cy="60" r="7" fill={TOMATO} />
      <circle cx="58" cy="62" r="7" fill={TOMATO} />
      <circle cx="50" cy="74" r="6" fill={TOMATO} />
    </g>
  </Svg>
);

const starburst = (
  <Svg>
    <g className="rc-pulse">
      <path
        d="M50 4 L58 30 L80 12 L66 36 L96 34 L70 48 L92 66 L64 60 L70 90 L52 66 L34 90 L36 62 L8 72 L30 50 L4 40 L34 38 L22 12 L44 32 Z"
        fill={PAPER}
      />
      <circle cx="50" cy="50" r="10" fill={TOMATO} />
    </g>
  </Svg>
);

const sparkle = (
  <Svg>
    <g className="rc-twinkle">
      <path d="M50 6 L60 40 L94 50 L60 60 L50 94 L40 60 L6 50 L40 40 Z" fill={TOMATO} />
      <path d="M50 26 L55 45 L74 50 L55 55 L50 74 L45 55 L26 50 L45 45 Z" fill={GREEN} />
    </g>
  </Svg>
);

const ornament = (
  <Svg>
    <g className="rc-swing">
      <rect x="48" y="2" width="4" height="20" fill={INK} opacity="0.55" />
      <rect x="43" y="20" width="14" height="9" rx="2" fill={GREEN} />
      <circle cx="50" cy="62" r="28" fill={PINK} />
      <path d="M30 52 Q50 62 70 52" stroke={PAPER} strokeWidth="4" fill="none" />
      <path d="M30 72 Q50 82 70 72" stroke={PAPER} strokeWidth="4" fill="none" />
      <circle cx="40" cy="46" r="4" fill={PAPER} opacity="0.85" />
    </g>
  </Svg>
);

const bauble = (
  <Svg>
    <g className="rc-bob">
      <circle cx="50" cy="54" r="30" fill={PINK} />
      <path d="M22 54 H78" stroke={PAPER} strokeWidth="5" />
      <path d="M30 38 H70" stroke={PAPER} strokeWidth="5" />
      <path d="M30 70 H70" stroke={PAPER} strokeWidth="5" />
      <rect x="44" y="16" width="12" height="10" rx="3" fill={TOMATO} />
    </g>
  </Svg>
);

const present = (
  <Svg>
    <g className="rc-wiggle">
      <rect x="18" y="40" width="64" height="48" rx="4" fill={TOMATO} />
      <rect x="14" y="32" width="72" height="16" rx="4" fill={PAPER} />
      <rect x="44" y="32" width="12" height="56" fill={PAPER} />
      <path
        d="M50 30 C36 30 30 20 36 14 C44 8 50 22 50 30 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M50 30 C64 30 70 20 64 14 C56 8 50 22 50 30 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
    </g>
  </Svg>
);

const snowflake = (
  <Svg>
    <g className="rc-spin">
      <g stroke={PAPER} strokeWidth="5" strokeLinecap="round">
        <path d="M50 10 V90" />
        <path d="M15 30 L85 70" />
        <path d="M85 30 L15 70" />
      </g>
      <circle cx="50" cy="50" r="7" fill={PAPER} />
    </g>
  </Svg>
);

const confetti = (
  <Svg>
    <g>
      <circle className="rc-bob" cx="30" cy="34" r="7" fill={TOMATO} />
      <circle className="rc-bob" style={{ animationDelay: "0.3s" }} cx="58" cy="24" r="5" fill={PINK} />
      <circle className="rc-bob" style={{ animationDelay: "0.6s" }} cx="72" cy="46" r="8" fill={GREEN} />
      <circle className="rc-bob" style={{ animationDelay: "0.9s" }} cx="40" cy="60" r="6" fill={TOMATO} />
      <circle className="rc-bob" style={{ animationDelay: "0.45s" }} cx="66" cy="72" r="5" fill={PINK} />
      <circle className="rc-bob" style={{ animationDelay: "0.75s" }} cx="26" cy="76" r="7" fill={GREEN} />
    </g>
  </Svg>
);

const hoHoHo = (
  <div
    className="flex flex-col items-center justify-center gap-0.5 font-heading text-[clamp(1rem,3.4vw,1.75rem)] leading-none tracking-tight"
    style={{ color: PAPER, textShadow: `2px 2px 0 ${INK}` }}
  >
    {["HO", "HO", "HO"].map((word, wordIndex) => (
      <span key={wordIndex} className="flex gap-1">
        {word.split("").map((letter, letterIndex) => (
          <span
            key={`${wordIndex}-${letterIndex}`}
            className="rc-bounce inline-block"
            style={{ animationDelay: `${(wordIndex * 2 + letterIndex) * 0.16}s` }}
          >
            {letter}
          </span>
        ))}
      </span>
    ))}
  </div>
);

const joyful = (
  <div className="flex items-center justify-center">
    <span className="flex font-heading text-[clamp(0.8rem,2.9vw,1.45rem)] leading-none">
      {"JOYFUL".split("").map((letter, index) => (
        <span
          key={index}
          className="rc-pop inline-block text-retro-paper"
          style={{
            animationDelay: `${index * 0.14}s`,
            textShadow: `3px 3px 0 ${TOMATO}`,
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  </div>
);

const candyCane = (
  <Svg>
    <g className="rc-wiggle" style={{ transformOrigin: "50% 90%" }}>
      <path
        d="M62 88 V34 a14 14 0 0 0 -28 0"
        stroke={PAPER}
        strokeWidth="18"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M62 88 V34 a14 14 0 0 0 -28 0"
        stroke={TOMATO}
        strokeWidth="18"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="10 14"
      />
    </g>
  </Svg>
);

export const TILES: Tile[] = [
  { id: "tree", bg: PINK, label: "A layered Christmas tree", art: tree },
  { id: "holly", bg: GREEN, label: "Holly with red berries", art: holly },
  { id: "starburst", bg: TOMATO, label: "A white starburst", art: starburst },
  { id: "sparkle", bg: PAPER, label: "A twinkling sparkle star", art: sparkle },
  { id: "ornament", bg: PAPER, label: "A hanging pink ornament", art: ornament },
  { id: "bauble", bg: GREEN, label: "A striped round bauble", art: bauble },
  { id: "present", bg: PINK, label: "A wrapped present with a bow", art: present },
  { id: "snowflake", bg: TOMATO, label: "A spinning snowflake", art: snowflake },
  { id: "confetti", bg: PAPER, label: "Confetti dots", art: confetti },
  { id: "hohoho", bg: TOMATO, label: "Ho ho ho", art: hoHoHo },
  { id: "joyful", bg: GREEN, label: "Joyful", art: joyful },
  { id: "candycane", bg: PINK, label: "A candy cane", art: candyCane },
];
