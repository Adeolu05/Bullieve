"use client";

import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function AboutContent() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Why We BULLIEVE" align="left" />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-white/80"
            >
              $BULLIEVE was created from a simple idea.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/80"
            >
              Every movement starts with a few believers.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/70"
            >
              The people who hold through uncertainty.
              <br />
              The people who see potential before the world does.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/70"
            >
              We are building more than a token.
              <br />
              We are building a community.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <GlassCard className="border-bullieve-gold/30">
                <p className="font-display text-sm uppercase tracking-widest text-bullieve-gold">
                  Mission
                </p>
                <p className="mt-2 font-display text-2xl font-bold text-white">
                  Save Solana
                </p>
                <p className="mt-2 text-white/70">
                  The bull rising during the next Solana era.
                </p>
              </GlassCard>
            </motion.div>
          </div>

          <ParallaxImage
            src="/mascot-billion.png"
            alt="BULLIEVE bull on the battlefield with green candlesticks"
          />
        </div>
      </div>
    </section>
  );
}
