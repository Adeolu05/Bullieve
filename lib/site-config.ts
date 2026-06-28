export const SITE_CONFIG = {
  name: "BULLIEVE",
  tagline: "The Solana Meme Movement",
  siteUrl: "https://bullieve.fun",
  contractAddress: "9G4Z9wkL851RZfMFHQETQ6v5GSNqkUTXC5oBtUXcXw1W",
  pairAddress: "FYJRvzEEhvG29K31bdFAq9rgNN6DCfZxtM514Azhpges",
  tokenName: "bullieve",
  tokenSymbol: "bullieve",
  dexId: "pumpswap",
  buyUrl:
    "https://dexscreener.com/solana/FYJRvzEEhvG29K31bdFAq9rgNN6DCfZxtM514Azhpges",
  dexscreenerUrl:
    "https://dexscreener.com/solana/FYJRvzEEhvG29K31bdFAq9rgNN6DCfZxtM514Azhpges",
  dextoolsUrl:
    "https://www.dextools.io/app/solana/pair-explorer/FYJRvzEEhvG29K31bdFAq9rgNN6DCfZxtM514Azhpges",
  telegramUrl: "https://t.me/+xcLcE8fmAk9jMjBh",
  twitterUrl: "https://x.com/BULLIEVEWHALES",
  communityMembers: 500,
  totalSupply: "1,000,000,000",
  tokenImageUrl:
    "https://cdn.dexscreener.com/cms/images/VHx7xUqyL8YHMJYU?width=800&height=800&quality=95&format=auto",
  athMarketCapFallback: 50_374,
  holdersFallback: 0,
  liquidityFallback: 21_291,
  priceUsdFallback: 0.00005038,
  volume24hFallback: 53_856,
  priceChange24hFallback: 205,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/tokenomics", label: "Tokenomics" },
  { href: "/community", label: "Community" },
  { href: "/roadmap", label: "Roadmap" },
] as const;

export const BELIEVER_QUOTES = [
  "Paper hands sell candles. Believers create history.",
  "We don't follow the bull. We become the bull.",
  "Through every dip. Through every battle. We BULLIEVE.",
  "Believers build history. The herd never sleeps.",
] as const;

export const ROADMAP_PHASES = [
  {
    phase: 1,
    title: "THE AWAKENING",
    items: [
      "Launch",
      "First believers",
      "Community formation",
      "Meme expansion",
    ],
  },
  {
    phase: 2,
    title: "THE HERD GROWS",
    items: [
      "More holders",
      "More memes",
      "Stronger community",
      "Ecosystem expansion",
    ],
  },
  {
    phase: 3,
    title: "RAYDIUM GRADUATION",
    items: [
      "Bigger liquidity",
      "More visibility",
      "Bigger movement",
    ],
  },
  {
    phase: 4,
    title: "THE BILLION DOLLAR BELIEF",
    goal: "$1B Market Cap",
    items: ["The believers become legends."],
  },
] as const;

export const MEME_PLACEHOLDERS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  label: `Community Meme #${i + 1}`,
}));
