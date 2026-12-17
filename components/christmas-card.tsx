"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { TILES } from "@/components/card-tiles";

const TILE_DELAY = 0.085;
const TILE_START = 0.72;

type CardProps = {
  first: string;
  last: string;
};

function buildFromLine(first: string, last: string): string {
  if (first && last) return `From ${first} ${last}`;
  if (first) return `From ${first}`;
  if (last) return `From the ${last}s`;
  return "From our home to yours";
}

function TwinkleStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z"
        fill="currentColor"
      />
    </svg>
  );
}

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-bold uppercase tracking-[0.18em] transition-transform duration-150 active:translate-y-[3px] active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-retro-ink";

export function ChristmasCard({ first, last }: CardProps) {
  const reduceMotion = useReducedMotion();
  const [runId, setRunId] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fromLine = buildFromLine(first, last);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleReplay = useCallback(() => {
    setRunId((value) => value + 1);
  }, []);

  const handleCopy = useCallback(async () => {
    const params = new URLSearchParams();
    if (first) params.set("first", first);
    if (last) params.set("last", last);
    const query = params.toString();
    const url = `${window.location.origin}/${query ? `?${query}` : ""}`;

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand("copy");
      } catch {
        // Nothing more we can do — the link stays visible on screen.
      }
      document.body.removeChild(field);
    }

    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  }, [first, last]);

  const entrance = reduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: -70, rotate: -4 },
        animate: { opacity: 1, y: 0, rotate: 0 },
      };

  return (
    <main
      className="flex min-h-dvh w-full flex-col items-center justify-center gap-5 px-4 py-8 sm:gap-6 sm:px-6 sm:py-10"
      style={{
        paddingLeft: "max(1rem, env(safe-area-inset-left))",
        paddingRight: "max(1rem, env(safe-area-inset-right))",
        paddingTop: "max(2rem, env(safe-area-inset-top))",
        paddingBottom: "max(2rem, env(safe-area-inset-bottom))",
      }}
    >
      <section
        aria-label={`Christmas card ${fromLine}`}
        className="w-full max-w-[1000px] rounded-[28px] border-[3px] border-retro-tomato/25 bg-retro-paper px-4 py-6 shadow-[0_30px_60px_-26px_rgba(94,38,18,0.5)] sm:rounded-[40px] sm:px-9 sm:py-8"
      >
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <motion.h1
            key={`title-${runId}`}
            initial={entrance.initial}
            animate={entrance.animate}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 190, damping: 13, delay: 0.08 }
            }
            className="min-w-0 flex-1 font-heading text-[clamp(2.5rem,9.5vw,4.9rem)] leading-[0.82] tracking-[-0.02em] text-retro-tomato"
          >
            Merry{" "}
            <span className="block sm:inline">Christmas</span>
          </motion.h1>

          <motion.p
            key={`from-${runId}`}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.42 }}
            className="flex max-w-full items-center gap-2 pb-1 font-sans text-[clamp(0.6rem,2.6vw,0.8rem)] font-semibold uppercase leading-snug tracking-[0.3em] text-retro-tomato sm:max-w-[46%] sm:shrink-0 sm:justify-end sm:text-right"
          >
            <TwinkleStar className="h-3.5 w-3.5 shrink-0 text-retro-green rc-twinkle" />
            <span className="break-words">{fromLine}</span>
          </motion.p>
        </header>

        <div
          className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-6"
          role="group"
          aria-label="Mosaic of festive illustrations"
        >
          {TILES.map((tile, index) => (
            <motion.div
              key={`${tile.id}-${runId}`}
              initial={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.55, rotate: index % 2 === 0 ? -9 : 9 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 15,
                      mass: 0.7,
                      delay: TILE_START + index * TILE_DELAY,
                    }
              }
              className="relative aspect-square overflow-hidden rounded-[16px] shadow-[inset_0_-6px_0_rgba(46,26,18,0.09)] sm:rounded-[20px]"
              style={{ backgroundColor: tile.bg }}
              aria-hidden="true"
            >
              <div className="flex h-full w-full items-center justify-center p-[13%]">
                {tile.art}
              </div>
              <span className="sr-only">{tile.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="flex w-full max-w-[1000px] flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={handleReplay}
          className={`${buttonBase} bg-retro-tomato text-retro-paper shadow-[0_4px_0_0_#b8331a]`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" focusable="false">
            <path
              d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H4a8 8 0 1 0 8-7Z"
              fill="currentColor"
            />
          </svg>
          Replay
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className={`${buttonBase} bg-retro-green text-retro-paper shadow-[0_4px_0_0_#00753a]`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" focusable="false">
            <path
              d="M9 1h9a2 2 0 0 1 2 2v9h-3V4H9V1Zm-3 5h9a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
              fill="currentColor"
            />
          </svg>
          {copied ? "Link copied!" : "Copy link"}
        </button>

        <Link
          href="/"
          className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-retro-ink/45 underline decoration-retro-ink/20 decoration-2 underline-offset-4 transition-colors hover:text-retro-tomato focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-retro-ink"
        >
          Make your own
        </Link>
      </div>
    </main>
  );
}
