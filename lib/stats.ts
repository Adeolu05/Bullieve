import { SITE_CONFIG } from "./site-config";

export interface TokenStats {
  marketCap: number;
  volume24h: number;
  holders: number;
  athMarketCap: number;
  priceUsd: number;
  liquidity: number;
  priceChange24h: number;
  txns24h: number;
  dexId: string;
  tokenName: string;
  tokenSymbol: string;
  communityMembers: number;
  totalSupply: string;
  updatedAt: string;
}

interface DexPair {
  dexId?: string;
  marketCap?: number;
  fdv?: number;
  priceUsd?: string;
  volume?: { h24?: number };
  liquidity?: { usd?: number };
  priceChange?: { h24?: number };
  txns?: { h24?: { buys?: number; sells?: number } };
  baseToken?: { name?: string; symbol?: string };
}

interface SolscanMeta {
  holder?: number;
}

export async function fetchTokenStats(): Promise<TokenStats> {
  const dexData = await fetchDexScreenerStats();
  const holders = await fetchHolderCount();

  const marketCap = dexData.marketCap || SITE_CONFIG.athMarketCapFallback;
  const priceChange24h =
    dexData.priceChange24h || SITE_CONFIG.priceChange24hFallback;

  const athMarketCap =
    priceChange24h > 0
      ? Math.max(marketCap, SITE_CONFIG.athMarketCapFallback)
      : Math.max(marketCap, SITE_CONFIG.athMarketCapFallback);

  return {
    marketCap,
    volume24h: dexData.volume24h || SITE_CONFIG.volume24hFallback,
    holders,
    athMarketCap,
    priceUsd: dexData.priceUsd || SITE_CONFIG.priceUsdFallback,
    liquidity: dexData.liquidity || SITE_CONFIG.liquidityFallback,
    priceChange24h,
    txns24h: dexData.txns24h,
    dexId: dexData.dexId || SITE_CONFIG.dexId,
    tokenName: dexData.tokenName || SITE_CONFIG.tokenName,
    tokenSymbol: dexData.tokenSymbol || SITE_CONFIG.tokenSymbol,
    communityMembers: SITE_CONFIG.communityMembers,
    totalSupply: SITE_CONFIG.totalSupply,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchDexScreenerStats(): Promise<{
  marketCap: number;
  volume24h: number;
  priceUsd: number;
  liquidity: number;
  priceChange24h: number;
  txns24h: number;
  dexId: string;
  tokenName: string;
  tokenSymbol: string;
}> {
  const pairUrl = `https://api.dexscreener.com/latest/dex/pairs/solana/${SITE_CONFIG.pairAddress}`;
  const tokenUrl = `https://api.dexscreener.com/token-pairs/v1/solana/${SITE_CONFIG.contractAddress}`;

  try {
    const response = await fetch(pairUrl, { next: { revalidate: 60 } });
    if (!response.ok) throw new Error("DexScreener pair request failed");

    const data = (await response.json()) as {
      pair?: DexPair;
      pairs?: DexPair[];
    };

    const pair = data.pair ?? data.pairs?.[0];
    if (!pair) throw new Error("No pair found");

    return mapPair(pair);
  } catch {
    try {
      const response = await fetch(tokenUrl, { next: { revalidate: 60 } });
      if (!response.ok) throw new Error("DexScreener token request failed");

      const pairs = (await response.json()) as DexPair[];
      if (!pairs.length) throw new Error("No pairs found");

      const bestPair = pairs.reduce((best, current) => {
        const bestLiq = best.liquidity?.usd ?? 0;
        const currentLiq = current.liquidity?.usd ?? 0;
        return currentLiq > bestLiq ? current : best;
      });

      return mapPair(bestPair);
    } catch {
      return {
        marketCap: SITE_CONFIG.athMarketCapFallback,
        volume24h: SITE_CONFIG.volume24hFallback,
        priceUsd: SITE_CONFIG.priceUsdFallback,
        liquidity: SITE_CONFIG.liquidityFallback,
        priceChange24h: SITE_CONFIG.priceChange24hFallback,
        txns24h: 0,
        dexId: SITE_CONFIG.dexId,
        tokenName: SITE_CONFIG.tokenName,
        tokenSymbol: SITE_CONFIG.tokenSymbol,
      };
    }
  }
}

function mapPair(pair: DexPair) {
  const buys = pair.txns?.h24?.buys ?? 0;
  const sells = pair.txns?.h24?.sells ?? 0;

  return {
    marketCap: pair.marketCap ?? pair.fdv ?? 0,
    volume24h: pair.volume?.h24 ?? 0,
    priceUsd: parseFloat(pair.priceUsd ?? "0"),
    liquidity: pair.liquidity?.usd ?? 0,
    priceChange24h: pair.priceChange?.h24 ?? 0,
    txns24h: buys + sells,
    dexId: pair.dexId ?? SITE_CONFIG.dexId,
    tokenName: pair.baseToken?.name ?? SITE_CONFIG.tokenName,
    tokenSymbol: pair.baseToken?.symbol ?? SITE_CONFIG.tokenSymbol,
  };
}

async function fetchHolderCount(): Promise<number> {
  const url = `https://api.solscan.io/v2/token/meta?address=${SITE_CONFIG.contractAddress}`;

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!response.ok) throw new Error("Solscan request failed");

    const data = (await response.json()) as { data?: SolscanMeta };
    return data.data?.holder ?? SITE_CONFIG.holdersFallback;
  } catch {
    return SITE_CONFIG.holdersFallback;
  }
}
