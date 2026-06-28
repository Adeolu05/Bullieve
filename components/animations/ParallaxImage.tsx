"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className,
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y, scale }} className="relative">
        <Image
          src={src}
          alt={alt}
          width={600}
          height={600}
          priority={priority}
          className="mx-auto h-auto w-full max-w-lg drop-shadow-[0_0_60px_rgba(57,255,20,0.3)]"
        />
      </motion.div>
    </div>
  );
}
