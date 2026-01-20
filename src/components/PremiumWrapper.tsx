"use client";

import dynamic from "next/dynamic";

// Dynamic imports to avoid SSR issues
const SmoothScroll = dynamic(() => import("./SmoothScroll"), { ssr: false });
const ScrollProgress = dynamic(() => import("./ScrollProgress"), { ssr: false });
const NoiseOverlay = dynamic(() => import("./NoiseOverlay"), { ssr: false });

const PremiumWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <NoiseOverlay />
      {children}
    </SmoothScroll>
  );
};

export default PremiumWrapper;
