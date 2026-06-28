"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, borderColor: "rgba(57, 255, 20, 0.5)" } : undefined}
      transition={{ duration: 0.2 }}
      className={cn(
        "glass-card rounded-xl p-6 transition-colors duration-300",
        hover && "hover:border-bullieve-green/50",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
