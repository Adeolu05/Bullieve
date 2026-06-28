"use client";

import { GlowButton } from "@/components/ui/GlowButton";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const menuVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const panelVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: { duration: 0.2, ease: "easeIn" as const },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 + i * 0.06, duration: 0.3 },
  }),
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex flex-col bg-bullieve-black lg:hidden"
        >
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute -left-1/4 top-0 h-72 w-72 rounded-full bg-bullieve-green/10 blur-[100px]" />
            <div className="absolute -right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-solana-purple/10 blur-[80px]" />
          </div>

          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative flex min-h-0 flex-1 flex-col"
          >
            <header className="flex h-16 shrink-0 items-center justify-between border-b border-bullieve-green/10 px-4 sm:h-[4.5rem] sm:px-6">
              <Link
                href="/"
                onClick={onClose}
                className="font-display text-lg font-bold tracking-wider sm:text-xl"
              >
                <span className="gradient-text">{SITE_CONFIG.name}</span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-bullieve-green/30 bg-bullieve-green/10 text-bullieve-green transition-colors hover:bg-bullieve-green/20"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </header>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-6 sm:px-8 sm:py-10 md:px-12">
              <p className="mb-6 font-display text-xs uppercase tracking-[0.3em] text-bullieve-green/60 sm:mb-8 sm:text-sm">
                Navigate the movement
              </p>

              <nav
                id="mobile-nav"
                aria-label="Mobile navigation"
                className="grid flex-1 content-start gap-2 sm:grid-cols-2 sm:gap-3 md:gap-4"
              >
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    custom={index}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        "group flex min-h-[3.25rem] items-center rounded-xl border px-4 py-3 transition-all sm:min-h-[4rem] sm:px-5 sm:py-4 md:min-h-[4.5rem] md:px-6",
                        pathname === link.href
                          ? "border-bullieve-green/50 bg-bullieve-green/10 shadow-[0_0_30px_rgba(57,255,20,0.12)]"
                          : "border-white/10 bg-white/[0.03] hover:border-bullieve-green/30 hover:bg-bullieve-green/5",
                      )}
                    >
                      <span
                        className={cn(
                          "font-display text-base font-bold uppercase tracking-wide sm:text-lg md:text-xl",
                          pathname === link.href
                            ? "text-bullieve-green"
                            : "text-white group-hover:text-bullieve-green",
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                className="mt-8 shrink-0 space-y-4 border-t border-bullieve-green/10 pt-6 sm:mt-10 sm:space-y-5 sm:pt-8"
              >
                <GlowButton
                  href={SITE_CONFIG.buyUrl}
                  external
                  variant="primary"
                  className="w-full py-3.5 text-sm sm:py-4 sm:text-base"
                >
                  Buy $BULLIEVE
                </GlowButton>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <GlowButton
                    href={SITE_CONFIG.telegramUrl}
                    external
                    variant="secondary"
                    className="w-full py-3 text-xs sm:py-3.5 sm:text-sm"
                  >
                    <TelegramIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                    Telegram
                  </GlowButton>
                  <GlowButton
                    href={SITE_CONFIG.twitterUrl}
                    external
                    variant="secondary"
                    className="w-full py-3 text-xs sm:py-3.5 sm:text-sm"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    Follow X
                  </GlowButton>
                </div>

                <p className="text-center text-xs text-white/40 sm:text-sm">
                  We BULLIEVE. Through every dip. Through every candle.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
