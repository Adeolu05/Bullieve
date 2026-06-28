"use client";

import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROADMAP_PHASES } from "@/lib/site-config";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function RoadmapContent() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="The Road to the Bull Run"
          subtitle="Every legend starts with believers"
        />

        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-0.5 bg-gradient-to-b from-bullieve-green via-bullieve-green/50 to-bullieve-gold md:left-1/2 md:-translate-x-px" />

          {ROADMAP_PHASES.map((phase, index) => {
            const isEven = index % 2 === 0;
            const isLast = index === ROADMAP_PHASES.length - 1;

            return (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative mb-12 flex items-center gap-8 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden w-1/2 md:block" />

                <div className="absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-bullieve-green bg-bullieve-black font-display text-lg font-bold text-bullieve-green shadow-[0_0_20px_rgba(57,255,20,0.4)] md:left-1/2">
                  {phase.phase}
                </div>

                <div className="ml-16 w-full md:ml-0 md:w-1/2">
                  <GlassCard
                    className={
                      isLast
                        ? "border-bullieve-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.15)]"
                        : undefined
                    }
                  >
                    <p className="text-xs uppercase tracking-widest text-bullieve-green/70">
                      Phase {phase.phase}
                    </p>
                    <h3
                      className={`mt-1 font-display text-xl font-bold uppercase ${
                        isLast ? "gradient-text-gold" : "text-white"
                      }`}
                    >
                      {phase.title}
                    </h3>
                    {"goal" in phase && phase.goal && (
                      <p className="mt-2 font-display text-2xl font-bold text-bullieve-gold">
                        {phase.goal}
                      </p>
                    )}
                    <ul className="mt-4 space-y-2">
                      {phase.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-white/70"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bullieve-green" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <ParallaxImage
            src="/mascot-billion.png"
            alt="BULLIEVE bull charging toward $1 billion market cap"
          />
        </motion.div>
      </div>
    </section>
  );
}
