import { BelieverQuotes } from "@/components/sections/BelieverQuotes";
import { DexScreenerChart } from "@/components/sections/DexScreenerChart";
import { Hero } from "@/components/sections/Hero";
import { LiveStats } from "@/components/sections/LiveStats";
import { ContractCard } from "@/components/ui/ContractCard";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContractCard />
        </div>
      </section>
      <LiveStats />
      <DexScreenerChart />
      <BelieverQuotes />
    </>
  );
}
