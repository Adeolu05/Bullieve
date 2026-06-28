import { RoadmapContent } from "@/components/sections/RoadmapContent";
import { AuroraBackground } from "@/components/animations/AuroraBackground";

export default function RoadmapPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AuroraBackground />
      <RoadmapContent />
    </div>
  );
}
