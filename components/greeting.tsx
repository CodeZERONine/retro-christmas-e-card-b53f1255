import { SENDER } from "@/lib/scene-data";
import { SparkleShape } from "./sparkle-shape";

const MERRY = "Merry".split("");

export function Greeting() {
  return (
    <div className="par" style={{ "--dx": -0.5, "--dy": -0.35 } as React.CSSProperties}>
      <div className="greeting">
        <svg className="medallion" viewBox="0 0 200 200" aria-hidden="true">
          <circle className="ring ring-outer" cx="100" cy="100" r="98" pathLength={1} />
          <circle className="ring ring-dots" cx="100" cy="100" r="91" />
        </svg>

        <p className="kicker">
          <SparkleShape className="kicker-star" />
          <span>Season&rsquo;s Greetings</span>
          <span className="kicker-dot" aria-hidden="true">
            &middot;
          </span>
          <span>MMXXVI</span>
          <SparkleShape className="kicker-star" />
        </p>

        <h1 className="title">
          <span className="merry" aria-label="Merry">
            {MERRY.map((ch, i) => (
              <span key={i} className="letter-mask" aria-hidden="true">
                <span
                  className="letter"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>
          <span className="christmas">Christmas</span>
        </h1>

        <span className="rule" aria-hidden="true" />

        <p className="wish">
          Wishing you warmth, wonder and
          <br /> a very bright New&nbsp;Year.
        </p>

        <p className="sign">
          <span className="sign-label">With love,</span>
          <span className="sign-name">{SENDER}</span>
        </p>
      </div>
    </div>
  );
}
