"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WORDS = ["Merry", "Christmas"];

function HeadlineWord({ word, start }: { word: string; start: number }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {word.split("").map((letter, i) => (
        <span
          key={`${letter}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.06em" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "115%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{
              duration: 1.05,
              ease: EASE,
              delay: start + i * 0.045,
            }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function HeroPanel() {
  const reduce = useReducedMotion();
  let cursor = 0.55;

  return (
    <div className="hero">
      <motion.p
        className="hero-kicker"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
      >
        Christmas MMXXVI
      </motion.p>

      <h1 className="hero-title">
        {WORDS.map((word, w) => {
          const start = cursor;
          cursor += word.length * 0.045 + 0.08;
          return (
            <span key={word}>
              <HeadlineWord word={word} start={start} />
              {w === 0 ? <span aria-hidden="true"> </span> : null}
            </span>
          );
        })}
      </h1>

      <motion.span
        className="hero-rule"
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 1.75 }}
      />

      <motion.p
        className="hero-tagline"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 2.05 }}
      >
        Wishing you a warm, bright and joyful season.
      </motion.p>

      <motion.div
        className="hero-sign"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 2.85 }}
      >
        <span className="hero-sign-label">With love,</span>
        <span className="hero-sign-name">Akshansh Gusain</span>
      </motion.div>
    </div>
  );
}
