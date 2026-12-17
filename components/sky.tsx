import Image from "next/image";
import { SKY_STARS } from "@/lib/scene-data";
import { SparkleShape } from "./sparkle-shape";

const TRAIL = Array.from({ length: 12 }, (_, i) => i);

/** Stars, moon, the occasional shooting star, and Santa's sleigh. */
export function Sky() {
  return (
    <>
      <div className="par" style={{ "--dx": 0.35, "--dy": 0.25 } as React.CSSProperties}>
        <div className="stars" aria-hidden="true">
          {SKY_STARS.map((s, i) =>
            s.sparkle ? (
              <SparkleShape
                key={i}
                className="star star-sparkle"
                style={
                  {
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    width: s.size,
                    height: s.size,
                    color: s.gold ? "var(--gold)" : "var(--cream)",
                    "--sd": `${s.delay}s`,
                    "--sp": `${s.period}s`,
                  } as React.CSSProperties
                }
              />
            ) : (
              <span
                key={i}
                className="star star-dot"
                style={
                  {
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    width: s.size,
                    height: s.size,
                    background: s.gold ? "var(--gold)" : "var(--cream)",
                    "--sd": `${s.delay}s`,
                    "--sp": `${s.period}s`,
                  } as React.CSSProperties
                }
              />
            ),
          )}
        </div>
        <span className="shooting" aria-hidden="true" />
        <span className="shooting shooting-2" aria-hidden="true" />
      </div>

      <div className="par" style={{ "--dx": 0.7, "--dy": 0.5 } as React.CSSProperties}>
        <div className="moon" data-react="moon">
          <span className="moon-glow" aria-hidden="true" />
          <Image
            src="/art/moon.webp"
            alt="Crescent moon"
            width={169}
            height={188}
            priority
            draggable={false}
          />
        </div>
      </div>

      <div className="par" style={{ "--dx": 1, "--dy": 0.6 } as React.CSSProperties}>
        <div className="lane" aria-hidden="true">
          {TRAIL.map((i) => (
            <span
              key={i}
              className="fly fly-trail"
              style={{ "--lag": `${(i + 1) * 0.075}s` } as React.CSSProperties}
            >
              <span className="arc">
                <span
                  className="dust"
                  style={
                    {
                      "--ds": 1 - i / 14,
                      "--do": 0.95 - i / 13,
                      background: i % 3 === 1 ? "var(--cream)" : "var(--gold)",
                    } as React.CSSProperties
                  }
                />
              </span>
            </span>
          ))}
          <span className="fly">
            <span className="arc">
              <span className="sleigh">
                <Image
                  src="/art/sleigh.webp"
                  alt=""
                  width={938}
                  height={364}
                  priority
                  draggable={false}
                />
              </span>
            </span>
          </span>
        </div>
      </div>
    </>
  );
}
