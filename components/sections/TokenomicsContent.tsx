"use client";

import { ContractCard } from "@/components/ui/ContractCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { SITE_CONFIG } from "@/lib/site-config";
import type { TokenStats } from "@/lib/stats";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const defaultStats: TokenStats = {
  marketCap: SITE_CONFIG.athMarketCapFallback,
  volume24h: SITE_CONFIG.volume24hFallback,
  holders: SITE_CONFIG.holdersFallback,
  athMarketCap: SITE_CONFIG.athMarketCapFallback,
  priceUsd: SITE_CONFIG.priceUsdFallback,
  liquidity: SITE_CONFIG.liquidityFallback,
  priceChange24h: SITE_CONFIG.priceChange24hFallback,
  txns24h: 0,
  dexId: SITE_CONFIG.dexId,
  tokenName: SITE_CONFIG.tokenName,
  tokenSymbol: SITE_CONFIG.tokenSymbol,
  communityMembers: SITE_CONFIG.communityMembers,
  totalSupply: SITE_CONFIG.totalSupply,
  updatedAt: "",
};

function formatDexName(dexId: string): string {
  if (dexId === "pumpswap") return "PumpSwap";
  if (dexId === "raydium") return "Raydium";
  return dexId.charAt(0).toUpperCase() + dexId.slice(1);
}

export function TokenomicsContent() {
  const [stats, setStats] = useState<TokenStats>(defaultStats);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/stats");
        if (res.ok) {
          const data = (await res.json()) as TokenStats;
          setStats(data);
        }
      } catch {
        // Keep defaults
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 60_000);
    return () => clearInterval(interval);
  }, []);

  const staticCards = [
    {
      label: "Token",
      value: `$${stats.tokenSymbol.toUpperCase()}`,
    },
    { label: "Chain", value: "Solana" },
    { label: "DEX", value: formatDexName(stats.dexId) },
    { label: "Total Supply", value: stats.totalSupply },
  ];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="BULLIEVE Economy"
          subtitle="Transparent tokenomics for believers"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Image
            src={SITE_CONFIG.tokenImageUrl}
            alt={`${stats.tokenName} token`}
            width={80}
            height={80}
            className="rounded-full border-2 border-bullieve-green/40 shadow-[0_0_30px_rgba(57,255,20,0.2)]"
          />
          <div className="text-center sm:text-left">
            <p className="font-display text-2xl font-bold uppercase text-white">
              {stats.tokenName}
            </p>
            <p className="text-bullieve-green">
              ${stats.tokenSymbol.toUpperCase()} · {formatDexName(stats.dexId)}
            </p>
          </div>
        </motion.div>

        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {staticCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="text-center">
                <p className="text-xs uppercase tracking-widest text-bullieve-green/70">
                  {card.label}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-white">
                  {card.value}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="mb-12">
          <ContractCard />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Price"
            value={stats.priceUsd}
            format="price"
            index={0}
          />
          <StatCard
            label="Market Cap"
            value={stats.marketCap}
            format="currency"
            index={1}
          />
          <StatCard
            label="ATH Market Cap"
            value={stats.athMarketCap}
            format="currency"
            index={2}
          />
          <StatCard
            label="24h Volume"
            value={stats.volume24h}
            format="currency"
            index={3}
          />
          <StatCard
            label="Liquidity"
            value={stats.liquidity}
            format="currency"
            index={4}
          />
          <StatCard
            label="24h Change"
            value={stats.priceChange24h}
            format="percent"
            index={5}
          />
        </div>
      </div>
    </section>
  );
}
