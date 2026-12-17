"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MUSIC } from "@/lib/scene-data";

type Status = "idle" | "playing" | "paused";

const VOLUME = 0.6;
const FADE_IN = 2600;
const FADE_OUT = 900;

/**
 * Background music. Browsers only allow sound after a gesture, so the track
 * starts on the visitor's first tap or key press anywhere on the card, and the
 * button in the corner turns it off and on again. Fades use `audio.volume`,
 * which iOS ignores, so on iPhone the music simply starts and stops.
 */
export function Music() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const button = useRef<HTMLButtonElement | null>(null);
  const fade = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<Status>("idle");

  const set = useCallback((s: Status) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const fadeTo = useCallback((to: number, ms: number, done?: () => void) => {
    const el = audio.current;
    if (!el) return;
    window.cancelAnimationFrame(fade.current);
    const from = el.volume;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      el.volume = from + (to - from) * eased;
      if (t < 1) fade.current = window.requestAnimationFrame(step);
      else done?.();
    };
    fade.current = window.requestAnimationFrame(step);
  }, []);

  const play = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    el.preload = "auto";
    el.volume = 0;
    set("playing");
    el.play().then(
      () => fadeTo(VOLUME, FADE_IN),
      () => set("idle"),
    );
  }, [fadeTo, set]);

  const pause = useCallback(
    (next: Status) => {
      const el = audio.current;
      if (!el) return;
      set(next);
      fadeTo(0, FADE_OUT, () => el.pause());
    },
    [fadeTo, set],
  );

  // first gesture anywhere starts the music
  useEffect(() => {
    const onFirst = (e: Event) => {
      if (button.current?.contains(e.target as Node)) return;
      if (statusRef.current === "idle") play();
      off();
    };
    const off = () => {
      window.removeEventListener("pointerdown", onFirst, true);
      window.removeEventListener("keydown", onFirst, true);
    };
    window.addEventListener("pointerdown", onFirst, true);
    window.addEventListener("keydown", onFirst, true);
    return off;
  }, [play]);

  // hush when the tab is hidden, pick up again when it comes back
  useEffect(() => {
    const onVisibility = () => {
      const el = audio.current;
      if (!el || statusRef.current !== "playing") return;
      if (document.hidden) {
        window.cancelAnimationFrame(fade.current);
        el.pause();
      } else {
        el.volume = 0;
        el.play().then(() => fadeTo(VOLUME, 1200), () => set("paused"));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [fadeTo, set]);

  useEffect(() => () => window.cancelAnimationFrame(fade.current), []);

  const onClick = () => {
    if (statusRef.current === "playing") pause("paused");
    else play();
  };

  const playing = status === "playing";

  return (
    <>
      <audio ref={audio} src={MUSIC.src} loop preload="none" />
      <button
        ref={button}
        type="button"
        className="music"
        data-status={status}
        aria-pressed={playing}
        aria-label={playing ? "Turn music off" : "Play music"}
        title={`${MUSIC.title} by ${MUSIC.artist} · Epidemic Sound`}
        onClick={onClick}
      >
        <span className="music-bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="music-label" aria-hidden="true">
          Play music
        </span>
      </button>
    </>
  );
}
