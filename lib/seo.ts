import { SITE_CONFIG } from "./site-config";

export const SEO_CONFIG = {
  title: "BULLIEVE | The Solana Meme Movement",
  titleTemplate: "%s | BULLIEVE",
  description:
    "Join $BULLIEVE, the Solana meme movement powered by belief, community and the unstoppable bull spirit. We don't follow the bull — we become the bull.",
  keywords: [
    "BULLIEVE",
    "$BULLIEVE",
    "bullieve",
    "Solana meme coin",
    "Solana memecoin",
    "crypto meme",
    "bull run",
    "PumpSwap",
    "DexScreener",
    "Web3 community",
  ],
  siteName: SITE_CONFIG.name,
  siteUrl: SITE_CONFIG.siteUrl,
  twitterHandle: "@BULLIEVEWHALES",
  locale: "en_US",
} as const;
