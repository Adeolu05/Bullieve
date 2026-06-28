import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";

const DEXSCREENER_EMBED_SRC =
  "https://dexscreener.com/solana/FYJRvzEEhvG29K31bdFAq9rgNN6DCfZxtM514Azhpges?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15";

interface DexScreenerChartProps {
  showHeading?: boolean;
}

export function DexScreenerChart({ showHeading = true }: DexScreenerChartProps) {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            title="Live Chart"
            subtitle="Track the bull run in real time"
          />
        )}
        <div className="glass-card overflow-hidden rounded-2xl p-2 glow-green sm:p-4">
          <div
            id="dexscreener-embed"
            className="relative w-full pb-[125%] xl:pb-[65%]"
          >
            <iframe
              src={DEXSCREENER_EMBED_SRC}
              title={`${SITE_CONFIG.name} price chart on DexScreener`}
              className="absolute left-0 top-0 h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
