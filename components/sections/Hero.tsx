"use client";

import { AuroraBackground } from "@/components/animations/AuroraBackground";
import { CandleChart } from "@/components/animations/CandleChart";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { ParticleField } from "@/components/animations/ParticleField";
import { GlowButton } from "@/components/ui/GlowButton";
import { SITE_CONFIG } from "@/lib/site-config";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      <AuroraBackground />
      <ParticleField />
      <CandleChart />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <h1 className="font-display text-4xl font-bold uppercase leading-tight tracking-wide text-white sm:text-5xl lg:text-6xl">
            We Don&apos;t Follow
            <br />
            <span className="gradient-text">The Bull.</span>
            <br />
            We Become
            <br />
            <span className="gradient-text-gold">The Bull.</span>
          </h1>

          <div className="mt-8 space-y-4 text-base text-white/70 sm:text-lg">
            <p>
              <strong className="text-bullieve-green">$BULLIEVE</strong> is more
              than a Solana meme coin.
            </p>
            <p>It is a movement built by believers.</p>
            <p>
              Through every dip.
              <br />
              Through every battle.
              <br />
              Through every candle.
            </p>
            <p className="font-display text-lg font-bold text-white">
              We BULLIEVE.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <GlowButton href={SITE_CONFIG.buyUrl} external variant="primary">
              Buy $BULLIEVE
            </GlowButton>
            <GlowButton href="/community" variant="secondary">
              Join the Community
            </GlowButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ParallaxImage
            src="/mascot-hero.png"
            alt="BULLIEVE baby bull mascot with Solana logo"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
