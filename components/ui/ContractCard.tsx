"use client";

import { SITE_CONFIG } from "@/lib/site-config";
import { cn, truncateAddress } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

function SolanaLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 397 311" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="solana-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9945FF" />
          <stop offset="50%" stopColor="#14F195" />
          <stop offset="100%" stopColor="#00D1FF" />
        </linearGradient>
      </defs>
      <path
        fill="url(#solana-gradient)"
        d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"
      />
      <path
        fill="url(#solana-gradient)"
        d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"
      />
      <path
        fill="url(#solana-gradient)"
        d="M333.2 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z"
      />
    </svg>
  );
}

interface ContractCardProps {
  className?: string;
}

export function ContractCard({ className }: ContractCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(SITE_CONFIG.contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        "animate-pulse-glow glass-card mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-2xl p-6 sm:flex-row sm:justify-between",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <SolanaLogo className="h-10 w-10 shrink-0" />
        <div>
          <p className="text-xs uppercase tracking-widest text-bullieve-green/70">
            Contract Address
          </p>
          <p className="font-mono text-sm text-white sm:text-base">
            <span className="hidden sm:inline">{SITE_CONFIG.contractAddress}</span>
            <span className="sm:hidden">
              {truncateAddress(SITE_CONFIG.contractAddress, 8)}
            </span>
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="flex items-center gap-2 rounded-lg border border-bullieve-green/40 bg-bullieve-green/10 px-4 py-2 text-sm font-medium text-bullieve-green transition-colors hover:bg-bullieve-green/20"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}
