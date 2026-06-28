import { AboutContent } from "@/components/sections/AboutContent";
import { AuroraBackground } from "@/components/animations/AuroraBackground";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AuroraBackground />
      <AboutContent />
    </div>
  );
}
