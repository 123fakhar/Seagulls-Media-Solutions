"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/lib/hooks/useIsMobile";
import { SceneStaticFallback } from "./SceneStaticFallback";
import {
  DEFAULT_ACCENT,
  type SceneAccent,
  type SceneDensity,
} from "./types";

const GoldenGlobeSceneCanvas = dynamic(
  () =>
    import("./GoldenGlobeScene").then((m) => m.GoldenGlobeSceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="absolute inset-0 bg-brand-primary/5 rounded-xl"
        aria-hidden="true"
      />
    ),
  },
);

export type SceneCanvasWrapperProps = {
  accent?: SceneAccent;
  density?: SceneDensity;
  /** Brightness multiplier for globe glow (default 1, homepage may use 1.15) */
  accentIntensity?: number;
  className?: string;
  /** Fills parent container absolutely */
  fill?: boolean;
};

export function SceneCanvasWrapper({
  accent = DEFAULT_ACCENT,
  density = "medium",
  accentIntensity = 1,
  className,
  fill = true,
}: SceneCanvasWrapperProps) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);

  const resolvedDensity = useMemo((): SceneDensity => {
    if (isMobile && density === "high") return "medium";
    if (isMobile && density === "medium") return "low";
    return density;
  }, [isMobile, density]);

  useEffect(() => {
    setMounted(true);
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setWebglSupported(!!gl);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion || !webglSupported) return;
    const load = () => setShouldLoad3D(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(load, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(load, 800);
    return () => clearTimeout(timer);
  }, [reducedMotion, webglSupported]);

  const useStatic = !mounted || reducedMotion || !webglSupported || !shouldLoad3D;

  return (
    <div
      className={cn(
        fill && "absolute inset-0",
        "pointer-events-none select-none",
        className,
      )}
      aria-hidden="true"
    >
      {useStatic ? (
        <SceneStaticFallback accent={accent} className="h-full w-full" />
      ) : (
        <GoldenGlobeSceneCanvas
          accent={accent}
          density={resolvedDensity}
          accentIntensity={accentIntensity}
          className="h-full w-full [&_canvas]:!h-full [&_canvas]:!w-full"
        />
      )}
    </div>
  );
}
