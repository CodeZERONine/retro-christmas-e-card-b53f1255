"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Greeting } from "./greeting";
import { Music } from "./music";
import { Ground } from "./ground";
import { Ornaments } from "./ornaments";
import { Sky } from "./sky";
import { Snowfall } from "./snowfall";
import { SparkleLayer, makeSpark, type Spark } from "./sparkles";

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/** Plays a one-off reaction on the element the visitor tapped. */
function react(target: HTMLElement, clientX: number) {
  const kind = target.dataset.react;
  const ease = "cubic-bezier(0.37, 0, 0.63, 1)";

  if (kind === "swing") {
    const box = target.getBoundingClientRect();
    const dir = clientX < box.left + box.width / 2 ? -1 : 1;
    const steps = [0, 16, -12, 8, -5, 2.5, -1, 0].map((deg) => ({
      transform: `rotate(${deg * dir}deg)`,
    }));
    target.animate(steps, { duration: 2800, easing: ease });
    return;
  }

  if (kind === "gifts") {
    const top = target.querySelector<HTMLElement>(".gift-top img");
    const mid = target.querySelector<HTMLElement>(".gift-mid img");
    top?.animate(
      [
        { transform: "translateY(0) rotate(0)" },
        { transform: "translateY(-18%) rotate(-6deg)", offset: 0.3 },
        { transform: "translateY(0) rotate(0)", offset: 0.55 },
        { transform: "translateY(-5%) rotate(2deg)", offset: 0.72 },
        { transform: "translateY(0) rotate(0)" },
      ],
      { duration: 900, easing: "ease-out" },
    );
    mid?.animate(
      [
        { transform: "scaleY(1)" },
        { transform: "scaleY(0.96)", offset: 0.55 },
        { transform: "scaleY(1)" },
      ],
      { duration: 900, easing: "ease-out" },
    );
    return;
  }

  if (kind === "tree" || kind === "village" || kind === "moon") {
    target.classList.remove("is-excited");
    // restart the CSS reaction
    void target.offsetWidth;
    target.classList.add("is-excited");
    window.setTimeout(() => target.classList.remove("is-excited"), 1800);
  }
}

export function CardScene() {
  const stage = useRef<HTMLDivElement | null>(null);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const sparkId = useRef(0);
  const reduceRef = useRef(false);

  // eased pointer / tilt parallax, written to CSS variables
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceRef.current = reduce.matches;
    if (reduce.matches) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * 0.055;
      y += (ty - y) * 0.055;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      raf =
        Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005
          ? window.requestAnimationFrame(tick)
          : 0;
    };
    const wake = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = clamp((e.clientX / window.innerWidth - 0.5) * 2);
      ty = clamp((e.clientY / window.innerHeight - 0.5) * 2);
      wake();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      wake();
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      tx = clamp(e.gamma / 28);
      ty = clamp((e.beta - 50) / 28);
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("deviceorientation", onTilt);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, []);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-react]");
    if (target && !reduceRef.current) react(target, e.clientX);
    if (reduceRef.current) return;

    const id = ++sparkId.current;
    setSparks((prev) => [...prev.slice(-5), makeSpark(id, e.clientX, e.clientY)]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 1300);
  }, []);

  return (
    <>
      <main ref={stage} className="stage" onPointerDown={onPointerDown}>
        <div className="sky-glow" aria-hidden="true" />
        <Sky />
        <Greeting />
        <Ground />
        <Ornaments />
        <Snowfall />
        <SparkleLayer sparks={sparks} />
        <div className="grain" aria-hidden="true" />
      </main>
      <Music />
    </>
  );
}
