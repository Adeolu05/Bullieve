"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { BELIEVER_QUOTES } from "@/lib/site-config";

export function BelieverQuotes() {
  const quotes = [...BELIEVER_QUOTES, ...BELIEVER_QUOTES];

  return (
    <section className="relative overflow-hidden py-16">
      <div className="mb-8 text-center">
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white/80">
          Believer Quotes
        </h2>
      </div>
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex gap-6 whitespace-nowrap">
          {quotes.map((quote, i) => (
            <GlassCard
              key={`${quote}-${i}`}
              hover={false}
              className="inline-block min-w-[300px] shrink-0 px-8 py-4"
            >
              <p className="text-center text-sm italic text-white/80 md:text-base">
                &ldquo;{quote}&rdquo;
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
