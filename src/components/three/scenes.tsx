"use client";

import dynamic from "next/dynamic";

/** Fallback leve exibido enquanto o bundle 3D carrega (não afeta o LCP). */
function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="size-40 animate-pulse rounded-full bg-gradient-to-br from-[#00E5FF]/20 via-[#6366F1]/15 to-[#7000FF]/20 blur-2xl" />
    </div>
  );
}

export const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: SceneFallback,
});

export const AboutScene = dynamic(() => import("./about-scene"), {
  ssr: false,
  loading: SceneFallback,
});
