"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type GlowButtonVariant = "primary" | "secondary" | "gold";

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: GlowButtonVariant;
  className?: string;
  external?: boolean;
}

const variantStyles: Record<GlowButtonVariant, string> = {
  primary:
    "bg-bullieve-green text-bullieve-black hover:bg-bullieve-green/90 shadow-[0_0_30px_rgba(57,255,20,0.4)]",
  secondary:
    "border border-bullieve-green/60 text-bullieve-green bg-transparent hover:bg-bullieve-green/10",
  gold:
    "bg-bullieve-gold text-bullieve-black hover:bg-bullieve-gold/90 shadow-[0_0_30px_rgba(255,215,0,0.3)]",
};

export function GlowButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  external,
}: GlowButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-display text-sm font-bold uppercase tracking-wider transition-all duration-300",
    variantStyles[variant],
    className,
  );

  const isFullWidth = Boolean(className?.includes("w-full"));
  const wrapperClass = cn(isFullWidth && "block w-full");

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: isFullWidth ? 1 : 1.05 }}
          whileTap={{ scale: 0.98 }}
          className={classes}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.div
        whileHover={{ scale: isFullWidth ? 1 : 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={wrapperClass}
      >
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
