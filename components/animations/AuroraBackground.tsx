"use client";

export function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="animate-aurora absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-bullieve-green/10 blur-[120px]" />
      <div
        className="animate-aurora absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-solana-purple/10 blur-[100px]"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="animate-aurora absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-solana-teal/10 blur-[80px]"
        style={{ animationDelay: "4s" }}
      />
      <svg
        className="absolute bottom-0 left-0 w-full opacity-20"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="url(#aurora-wave)"
          d="M0,160 C360,280 720,80 1080,160 C1260,200 1380,240 1440,200 L1440,320 L0,320 Z"
        >
          <animate
            attributeName="d"
            dur="8s"
            repeatCount="indefinite"
            values="
              M0,160 C360,280 720,80 1080,160 C1260,200 1380,240 1440,200 L1440,320 L0,320 Z;
              M0,200 C360,120 720,240 1080,180 C1260,160 1380,200 1440,240 L1440,320 L0,320 Z;
              M0,160 C360,280 720,80 1080,160 C1260,200 1380,240 1440,200 L1440,320 L0,320 Z
            "
          />
        </path>
        <defs>
          <linearGradient id="aurora-wave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#39FF14" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#14F195" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#9945FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
