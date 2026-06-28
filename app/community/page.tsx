import { CommunityContent } from "@/components/sections/CommunityContent";
import { AuroraBackground } from "@/components/animations/AuroraBackground";

export default function CommunityPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AuroraBackground />
      <CommunityContent />
    </div>
  );
}
