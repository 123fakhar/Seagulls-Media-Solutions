"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { GoldenGlobeNetwork } from "./GoldenGlobeNetwork";
import {
  DEFAULT_ACCENT,
  type SceneAccent,
  type SceneDensity,
} from "./types";

export type GoldenGlobeSceneCanvasProps = {
  accent?: SceneAccent;
  density?: SceneDensity;
  accentIntensity?: number;
  className?: string;
};

function GlobeEffects({ intensity = 1 }: { intensity?: number }) {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        luminanceThreshold={0.55}
        luminanceSmoothing={0.92}
        intensity={0.28 * intensity}
        mipmapBlur
        radius={0.62}
      />
    </EffectComposer>
  );
}

export function GoldenGlobeSceneCanvas({
  accent = DEFAULT_ACCENT,
  density = "medium",
  accentIntensity = 1,
  className,
}: GoldenGlobeSceneCanvasProps) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.45, 5.35], fov: 40, near: 0.1, far: 100 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <GoldenGlobeNetwork
            accent={accent}
            density={density}
            accentIntensity={accentIntensity}
          />
          <GlobeEffects intensity={accentIntensity} />
        </Suspense>
      </Canvas>
    </div>
  );
}
