"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { BLOCKS, type BlockSpec } from "@/lib/blocks";
import { HeroPanel } from "./hero-panel";
import { Snowfall } from "./snowfall";
import { SparkleLayer, makeSpark, type Spark } from "./sparkles";
import { ArtOverlay } from "./art-overlays";

type BlockProps = {
  spec: BlockSpec;
  burst: number;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  onReact: (id: string, x: number, y: number, withSparkles: boolean) => void;
};

function MosaicBlock({ spec, burst, parallaxX, parallaxY, onReact }: BlockProps) {
  const x = useTransform(parallaxX, (v: number) => v * spec.depth * 6);
  const y = useTransform(parallaxY, (v: number) => v * spec.depth * 6);
  const isHero = spec.id === "hero";

  return (
    <motion.div
      className={`blk b-${spec.id}`}
      data-dir={spec.dir}
      role={isHero ? undefined : "img"}
      aria-label={isHero ? undefined : spec.label}
      style={
        {
          background: spec.bg,
          "--rd": `${spec.delay}ms`,
          "--kbd": `${spec.kbDelay}s`,
          "--kbs": `${spec.kbSpeed}s`,
        } as React.CSSProperties
      }
      onPointerDown={(event) =>
        onReact(spec.id, event.clientX, event.clientY, true)
      }
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onReact(spec.id, event.clientX, event.clientY, false);
        }
      }}
    >
      {isHero ? (
        <HeroPanel />
      ) : (
        <motion.div className="blk-inner" style={{ x, y }}>
          <div className="lift">
            <div className="art-wrap">
              {spec.art ? (
                <Image
                  src={spec.art}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 34vw, 24vw"
                  className="art"
                  priority={spec.delay < 700}
                  draggable={false}
                  style={spec.focus ? { objectPosition: spec.focus } : undefined}
                />
              ) : null}
            </div>
            <ArtOverlay id={spec.id} burst={burst} />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export function ChristmasCard() {
  const reduce = useReducedMotion();
  const [bursts, setBursts] = useState<Record<string, number>>({});
  const [sparks, setSparks] = useState<Spark[]>([]);
  const sparkId = useRef(0);
  const timers = useRef<number[]>([]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 52, damping: 18, mass: 0.7 };
  const parallaxX = useSpring(pointerX, springConfig);
  const parallaxY = useSpring(pointerY, springConfig);

  useEffect(() => {
    if (reduce) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const clamp = (value: number) => Math.max(-1, Math.min(1, value));

    const onPointerMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };

    const onTilt = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      pointerX.set(clamp(event.gamma / 32));
      pointerY.set(clamp((event.beta - 45) / 32));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, [pointerX, pointerY, reduce]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const react = useCallback(
    (id: string, x: number, y: number, withSparkles: boolean) => {
      setBursts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
      if (!withSparkles || reduce) return;

      const id2 = ++sparkId.current;
      setSparks((prev) => [...prev.slice(-5), makeSpark(id2, x, y)]);
      const timer = window.setTimeout(() => {
        setSparks((prev) => prev.filter((spark) => spark.id !== id2));
      }, 1200);
      timers.current.push(timer);
    },
    [reduce],
  );

  return (
    <div className="stage">
      <div className="mosaic">
        {BLOCKS.map((spec) => (
          <MosaicBlock
            key={spec.id}
            spec={spec}
            burst={bursts[spec.id] ?? 0}
            parallaxX={parallaxX}
            parallaxY={parallaxY}
            onReact={react}
          />
        ))}
      </div>
      <Snowfall />
      <SparkleLayer sparks={sparks} />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
