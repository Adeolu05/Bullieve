"use client";

import { motion } from "framer-motion";

const candles = [
  { x: 10, h: 40, w: 8 },
  { x: 25, h: 55, w: 8 },
  { x: 40, h: 35, w: 8 },
  { x: 55, h: 70, w: 8 },
  { x: 70, h: 50, w: 8 },
  { x: 85, h: 85, w: 8 },
  { x: 100, h: 60, w: 8 },
  { x: 115, h: 95, w: 8 },
  { x: 130, h: 75, w: 8 },
  { x: 145, h: 110, w: 8 },
  { x: 160, h: 80, w: 8 },
  { x: 175, h: 120, w: 8 },
];

export function CandleChart() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-end justify-center opacity-15"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 130"
        className="h-1/2 w-full max-w-4xl"
        preserveAspectRatio="xMidYMax meet"
      >
        {candles.map((candle, i) => (
          <motion.rect
            key={candle.x}
            x={candle.x}
            width={candle.w}
            fill="#39FF14"
            initial={{ height: 0, y: 130 }}
            animate={{
              height: candle.h,
              y: 130 - candle.h,
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 3,
            }}
            rx={2}
          />
        ))}
      </svg>
    </div>
  );
}
