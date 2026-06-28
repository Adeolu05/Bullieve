import { TokenomicsContent } from "@/components/sections/TokenomicsContent";
import { AuroraBackground } from "@/components/animations/AuroraBackground";

export default function TokenomicsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AuroraBackground />
      <TokenomicsContent />
    </div>
  );
}
