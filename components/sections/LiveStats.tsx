"use client";

import { StatCard } from "@/components/ui/StatCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";
import type { TokenStats } from "@/lib/stats";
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

export function LiveStats() {
  const [stats, setStats] = useState<TokenStats>(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/stats");
        if (res.ok) {
          const data = (await res.json()) as TokenStats;
          setStats(data);
        }
      } catch {
        // Keep defaults on error
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 60_000);
    return () => clearInterval(interval);
  }, []);

  const statItems = [
    { label: "Market Cap", value: stats.marketCap, format: "currency" as const },
    { label: "Price", value: stats.priceUsd, format: "price" as const },
    { label: "Volume (24h)", value: stats.volume24h, format: "currency" as const },
    { label: "Liquidity", value: stats.liquidity, format: "currency" as const },
    {
      label: "24h Change",
      value: stats.priceChange24h,
      format: "percent" as const,
    },
    {
      label: "Community Members",
      value: stats.communityMembers,
      format: "number" as const,
    },
  ];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Live Stats"
          subtitle={`Real-time $${stats.tokenSymbol.toUpperCase()} data from DexScreener`}
        />
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="glass-card h-28 animate-pulse rounded-xl"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {statItems.map((item, index) => (
              <StatCard
                key={item.label}
                label={item.label}
                value={item.value}
                format={item.format}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
