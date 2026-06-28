import { ContractCard } from "@/components/ui/ContractCard";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { SITE_CONFIG } from "@/lib/site-config";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-bullieve-green/10 bg-bullieve-charcoal py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center gap-6 text-center">
          <Link href="/" className="font-display text-2xl font-bold">
            <span className="gradient-text">{SITE_CONFIG.name}</span>
          </Link>
          <p className="max-w-md text-sm text-white/60">
            {SITE_CONFIG.tagline}. Believe in yourself. Believe in the movement.
            We BULLIEVE.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-white/70 transition-colors hover:text-bullieve-green"
            >
              <TelegramIcon className="h-4 w-4" />
              Telegram
            </a>
            <a
              href={SITE_CONFIG.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm uppercase tracking-wider text-white/70 transition-colors hover:text-bullieve-green"
            >
              X
            </a>
            <a
              href={SITE_CONFIG.dexscreenerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm uppercase tracking-wider text-white/70 transition-colors hover:text-bullieve-green"
            >
              DexScreener
            </a>
            <a
              href={SITE_CONFIG.dextoolsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm uppercase tracking-wider text-white/70 transition-colors hover:text-bullieve-green"
            >
              DEXTools
            </a>
          </div>
        </div>
        <ContractCard className="mb-8" />
        <p className="text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
          reserved. Not financial advice.
        </p>
      </div>
    </footer>
  );
}
