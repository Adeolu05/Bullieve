"use client";

import { GlowButton } from "@/components/ui/GlowButton";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MEME_PLACEHOLDERS, SITE_CONFIG } from "@/lib/site-config";
import { formatNumber } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function BelieversCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const target = SITE_CONFIG.communityMembers;

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-xs uppercase tracking-widest text-bullieve-green/70">
        Believers Worldwide
      </p>
      <p className="font-display text-5xl font-bold gradient-text-gold md:text-6xl">
        {formatNumber(count)}+
      </p>
    </div>
  );
}

export function CommunityContent() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Join the Herd"
          subtitle="The strongest movements are built together."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="text-lg text-white/70">
            The trenches are open.
            <br />
            Are you ready to BULLIEVE?
          </p>
        </motion.div>

        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
          <GlowButton href={SITE_CONFIG.telegramUrl} external variant="primary">
            <TelegramIcon />
            Join Telegram
          </GlowButton>
          <GlowButton href={SITE_CONFIG.twitterUrl} external variant="secondary">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Follow X
          </GlowButton>
          <GlowButton href={SITE_CONFIG.dexscreenerUrl} external variant="secondary">
            DexScreener
          </GlowButton>
          <GlowButton href={SITE_CONFIG.dextoolsUrl} external variant="secondary">
            DEXTools
          </GlowButton>
        </div>

        <div className="mb-24">
          <BelieversCounter />
        </div>

        <SectionHeading
          title="Meme Wall"
          subtitle="Community creativity on display"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MEME_PLACEHOLDERS.map((meme, i) => (
            <motion.div
              key={meme.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="group aspect-square cursor-pointer overflow-hidden rounded-xl border border-bullieve-green/20 bg-bullieve-charcoal transition-all duration-300 hover:border-bullieve-green/60 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-bullieve-charcoal to-bullieve-charcoal-light p-4">
                <span className="font-display text-4xl text-bullieve-green/30 group-hover:text-bullieve-green/60">
                  🐂
                </span>
                <p className="mt-2 text-center text-xs text-white/50">
                  {meme.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
