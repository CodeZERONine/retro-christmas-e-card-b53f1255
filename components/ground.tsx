import Image from "next/image";
import {
  GIFT_FLOORS,
  TREE_LIGHTS,
  TREE_STAR,
  VILLAGE_WINDOWS,
} from "@/lib/scene-data";
import { SparkleShape } from "./sparkle-shape";

function Hills() {
  return (
    <div className="par" style={{ "--dx": 0.5, "--dy": 0.15 } as React.CSSProperties}>
      <svg
        className="hills"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="hill hill-far"
          d="M0 132C180 92 330 96 520 128C700 158 880 168 1040 120C1180 80 1320 84 1440 104V320H0Z"
        />
        <path
          className="hill hill-near"
          d="M0 214C210 176 430 184 640 206C860 230 1060 232 1250 196C1330 182 1390 184 1440 190V320H0Z"
        />
        <path
          className="hill hill-drift"
          d="M0 272C260 248 560 252 820 266C1060 279 1260 270 1440 256V320H0Z"
        />
      </svg>
    </div>
  );
}

function Tree() {
  return (
    <div className="par" style={{ "--dx": 1.6, "--dy": 0.3 } as React.CSSProperties}>
      <div
        className="tree"
        data-react="tree"
        role="img"
        aria-label="A Christmas tree with a gold star and glowing ornaments"
      >
        <div className="tree-grow">
          <Image
            src="/art/tree.webp"
            alt=""
            width={753}
            height={1040}
            priority
            draggable={false}
          />
          {TREE_LIGHTS.map(([x, y], i) => (
            <span
              key={i}
              className="tree-light"
              style={
                {
                  left: `${x}%`,
                  top: `${y}%`,
                  "--d": `${2.05 + ((i * 7) % 14) * 0.06}s`,
                  "--p": `${2.2 + ((i * 5) % 7) * 0.35}s`,
                } as React.CSSProperties
              }
            />
          ))}
          <span
            className="tree-star"
            style={{ left: `${TREE_STAR[0]}%`, top: `${TREE_STAR[1]}%` }}
          >
            <span className="tree-star-glow" />
            <SparkleShape className="tree-star-ray" />
            <SparkleShape className="tree-star-ray tree-star-ray-2" />
          </span>
        </div>
      </div>
    </div>
  );
}

function Gifts() {
  const layers = [
    { src: "/art/gift-base.webp", floor: GIFT_FLOORS.base, key: "base", delay: 1.55 },
    { src: "/art/gift-mid.webp", floor: GIFT_FLOORS.mid, key: "mid", delay: 1.85 },
    { src: "/art/gift-top.webp", floor: GIFT_FLOORS.top, key: "top", delay: 2.15 },
  ];
  return (
    <div className="par" style={{ "--dx": 1.9, "--dy": 0.35 } as React.CSSProperties}>
      <div
        className="gifts"
        data-react="gifts"
        role="img"
        aria-label="A stack of wrapped presents"
      >
        {layers.map((l) => (
          <span
            key={l.key}
            className={`gift gift-${l.key}`}
            style={
              {
                "--floor": `${l.floor}%`,
                "--gd": `${l.delay}s`,
              } as React.CSSProperties
            }
          >
            <Image
              src={l.src}
              alt=""
              width={522}
              height={735}
              priority
              draggable={false}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

function Village() {
  return (
    <div className="par" style={{ "--dx": 1.2, "--dy": 0.25 } as React.CSSProperties}>
      <div
        className="village"
        data-react="village"
        role="img"
        aria-label="A snowy village with glowing windows"
      >
        <Image
          src="/art/village-street.webp"
          alt=""
          width={841}
          height={483}
          priority
          draggable={false}
        />
        {VILLAGE_WINDOWS.map(([x, y, w, h], i) => (
          <span
            key={i}
            className="window"
            style={
              {
                left: `${x}%`,
                top: `${y}%`,
                width: `${w}%`,
                height: `${h}%`,
                "--d": `${1.9 + ((i * 3) % 10) * 0.13}s`,
                "--p": `${7 + ((i * 7) % 9) * 1.3}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

export function Ground() {
  return (
    <>
      <Hills />
      <Village />
      <Tree />
      <Gifts />
    </>
  );
}
