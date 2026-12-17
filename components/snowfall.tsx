"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  drift: number;
  phase: number;
  spin: number;
  alpha: number;
};

export function Snowfall() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const makeFlake = (initial: boolean): Flake => {
      const depth = Math.random();
      const r = 0.7 + depth * 2.6;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -10,
        r,
        vy: 8 + depth * 26,
        drift: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        spin: 0.3 + Math.random() * 0.7,
        alpha: 0.28 + depth * 0.6,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(28, Math.min(150, Math.round((width * height) / 11000)));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += dt * f.spin;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.drift * dt + f.drift * dt * 0.25;

        if (f.y - f.r > height) {
          f.y = -f.r * 2;
          f.x = Math.random() * width;
        }
        if (f.x < -8) f.x = width + 8;
        if (f.x > width + 8) f.x = -8;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 252, 245, ${f.alpha.toFixed(3)})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(frame);
    };

    resize();

    const start = () => {
      if (raf) window.cancelAnimationFrame(raf);
      last = performance.now();
      raf = window.requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const sync = () => {
      if (reduce.matches) {
        stop();
        ctx.clearRect(0, 0, width, height);
      } else {
        start();
      }
    };

    const onResize = () => {
      resize();
      sync();
    };

    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", sync);
    sync();

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
      style={{ zIndex: 40 }}
    />
  );
}
