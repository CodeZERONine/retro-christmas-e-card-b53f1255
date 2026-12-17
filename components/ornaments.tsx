import Image from "next/image";

type Hanging = {
  key: string;
  src: string;
  w: number;
  h: number;
  label: string;
  ribbon?: boolean;
};

const HANGING: Hanging[] = [
  { key: "red", src: "/art/bauble-red.webp", w: 227, h: 261, label: "Red glass bauble" },
  { key: "wreath", src: "/art/wreath.webp", w: 668, h: 689, label: "Holly wreath with a red bow", ribbon: true },
  { key: "pink", src: "/art/bauble-pink.webp", w: 212, h: 242, label: "Pink glass bauble" },
  { key: "gold", src: "/art/bauble-gold.webp", w: 232, h: 265, label: "Gold glass bauble" },
];

/**
 * Ornaments hanging from the top edge. Three nested transforms:
 * .hang drops in, .swing is the idle pendulum, .kick takes tap impulses.
 */
export function Ornaments() {
  return (
    <div className="par" style={{ "--dx": 1.4, "--dy": 0.2 } as React.CSSProperties}>
      {HANGING.map((o) => (
        <div key={o.key} className={`hang hang-${o.key}`}>
          <div className="swing">
            <div className="kick" data-react="swing" role="img" aria-label={o.label}>
              <span className={o.ribbon ? "string ribbon" : "string"} />
              <span className="ornament">
                <Image
                  src={o.src}
                  alt=""
                  width={o.w}
                  height={o.h}
                  priority
                  draggable={false}
                />
                <span className="glint" />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
