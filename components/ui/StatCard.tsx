"use client";

import { cn, formatCompactNumber, formatNumber, formatPercent, formatPrice } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type StatFormat = "currency" | "number" | "price" | "percent";

interface StatCardProps {
  label: string;
  value: number;
  format?: StatFormat;
  index?: number;
  className?: string;
}

function CountUp({
  value,
  format,
  isInView,
}: {
  value: number;
  format: StatFormat;
  isInView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1500;
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [value, isInView]);

  switch (format) {
    case "currency":
      return <span>{formatCompactNumber(display)}</span>;
    case "number":
      return <span>{formatNumber(display)}</span>;
    case "price":
      return <span>{formatPrice(display)}</span>;
    case "percent":
      return (
        <span className={value >= 0 ? "text-bullieve-green" : "text-red-400"}>
          {formatPercent(display)}
        </span>
      );
    default: {
      const _exhaustive: never = format;
      return <span>{String(_exhaustive)}</span>;
    }
  }
}

export function StatCard({
  label,
  value,
  format = "currency",
  index = 0,
  className,
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn("glass-card rounded-xl p-6 text-center", className)}
    >
      <p className="mb-2 text-xs uppercase tracking-widest text-bullieve-green/70">
        {label}
      </p>
      <p className="font-display text-2xl font-bold text-white md:text-3xl">
        <CountUp value={value} format={format} isInView={isInView} />
      </p>
    </motion.div>
  );
}
