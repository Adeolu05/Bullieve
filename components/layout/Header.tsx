"use client";

import { GlowButton } from "@/components/ui/GlowButton";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full border-b border-bullieve-green/10 bg-bullieve-black/80 backdrop-blur-md",
          mobileOpen && "pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100",
        )}
        aria-hidden={mobileOpen}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 font-display text-lg font-bold tracking-wider sm:text-xl"
            tabIndex={mobileOpen ? -1 : undefined}
          >
            <span className="gradient-text">{SITE_CONFIG.name}</span>
          </Link>

          <nav
            className="hidden items-center gap-4 lg:flex xl:gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap text-xs uppercase tracking-wider transition-colors hover:text-bullieve-green xl:text-sm",
                  pathname === link.href
                    ? "text-bullieve-green"
                    : "text-white/70",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden lg:block">
              <GlowButton
                href={SITE_CONFIG.buyUrl}
                external
                variant="primary"
                className="px-4 py-2.5 text-xs xl:px-6 xl:py-3 xl:text-sm"
              >
                <span className="xl:hidden">Buy</span>
                <span className="hidden xl:inline">Buy $BULLIEVE</span>
              </GlowButton>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-bullieve-green/20 text-white transition-colors hover:border-bullieve-green/50 hover:bg-bullieve-green/10 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
