"use client";

import { cn } from "@/lib/utils";
import { useParallax } from "@/lib/gsap/scroll";

type ParallaxPanelProps = {
  children: React.ReactNode;
  className?: string;
  distance?: number;
};

/** Wraps content in a GSAP scroll-parallax container */
export function ParallaxPanel({
  children,
  className,
  distance = 40,
}: ParallaxPanelProps) {
  const ref = useParallax<HTMLDivElement>({ distance, scrub: 0.8 });

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
