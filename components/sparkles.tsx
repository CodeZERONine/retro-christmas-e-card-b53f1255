"use client";

import { motion } from "framer-motion";

export type SparkParticle = {
  dx: number;
  dy: number;
  size: number;
  delay: number;
};

export type Spark = {
  id: number;
  x: number;
  y: number;
  parts: SparkParticle[];
};

export function makeSpark(id: number, x: number, y: number): Spark {
  const count = 9 + Math.floor(Math.random() * 4);
  const parts: SparkParticle[] = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 26 + Math.random() * 52;
    return {
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance - 8,
      size: 3 + Math.random() * 5,
      delay: Math.random() * 0.08,
    };
  });
  return { id, x, y, parts };
}

export function SparkleLayer({ sparks }: { sparks: Spark[] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 70 }}
    >
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="absolute"
          style={{ left: spark.x, top: spark.y }}
        >
          {spark.parts.map((p, i) => (
            <motion.span
              key={i}
              className="absolute block rounded-full"
              style={{
                width: p.size,
                height: p.size,
                marginLeft: -p.size / 2,
                marginTop: -p.size / 2,
                background: i % 3 === 0 ? "#FAF3E7" : "#D4A84B",
              }}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
              animate={{ x: p.dx, y: p.dy, scale: 0.1, opacity: 0 }}
              transition={{
                duration: 0.95,
                delay: p.delay,
                ease: [0.22, 0.9, 0.24, 1],
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
