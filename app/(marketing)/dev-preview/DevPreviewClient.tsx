"use client";

import { useEffect, useState } from "react";
import { SceneCanvasWrapper } from "@/components/three/SceneCanvasWrapper";
import type { SceneDensity } from "@/components/three/types";
import { Button } from "@/components/ui/Button";

const ACCENT_PRESETS = [
  { label: "Default", primary: "#0F2A54", secondary: "#C6A15B" },
  { label: "Insurance", primary: "#14274A", secondary: "#C6A15B" },
  { label: "Finance", primary: "#0F2A54", secondary: "#4A6B8A" },
  { label: "Publisher", primary: "#4A6B8A", secondary: "#C6A15B" },
] as const;

export function DevPreviewClient() {
  const [density, setDensity] = useState<SceneDensity>("medium");
  const [presetIndex, setPresetIndex] = useState(0);
  const [renderMode, setRenderMode] = useState("loading");
  const preset = ACCENT_PRESETS[presetIndex];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRenderMode(reduced ? "static fallback active" : "WebGL active");
  }, []);

  return (
    <div className="min-h-[calc(100vh-4.5rem)]">
      <div className="container-site section-padding">
        <p className="text-eyebrow mb-3">Dev Preview</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-2">
          GoldenGlobeScene
        </h1>
        <p className="text-ink-muted max-w-2xl mb-8">
          Isolated test route for the Seagulls golden globe hero visual. Move your
          pointer over the canvas to see parallax. Enable reduced motion in OS
          settings to verify the static fallback.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {(["low", "medium", "high"] as SceneDensity[]).map((d) => (
            <Button
              key={d}
              variant={density === d ? "primary" : "outline"}
              size="sm"
              onClick={() => setDensity(d)}
            >
              {d} density
            </Button>
          ))}
          {ACCENT_PRESETS.map((p, i) => (
            <Button
              key={p.label}
              variant={presetIndex === i ? "secondary" : "outline"}
              size="sm"
              onClick={() => setPresetIndex(i)}
            >
              {p.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="container-wide px-4 md:px-8 pb-16">
        <div className="relative h-[420px] md:h-[560px] rounded-2xl border border-line-hairline overflow-hidden gradient-mesh noise-grain bg-bg-surface">
          <SceneCanvasWrapper
            density={density}
            accent={{ primary: preset.primary, secondary: preset.secondary }}
            accentIntensity={1.05}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-bg-void/90 via-bg-void/40 to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex items-center z-10 pointer-events-none">
            <div className="container-site">
              <p className="text-eyebrow mb-3">Seagulls Media Solutions</p>
              <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-xl">
                Global reach{" "}
                <span className="text-gradient-hero">in motion</span>
              </h2>
              <p className="mt-4 text-ink-muted max-w-md text-sm md:text-base">
                {density} density · {preset.label} accent · {renderMode}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "SSR-safe",
              body: "Canvas loads client-side only via dynamic import. Static SVG globe fallback renders instantly.",
            },
            {
              title: "Performance",
              body: "Lat/long point cloud with instanced-style batching. Arc count scales with density preset.",
            },
            {
              title: "Reduced motion",
              body: "Respects prefers-reduced-motion with a static golden globe motif — no WebGL animation.",
            },
          ].map((item) => (
            <div key={item.title} className="surface-card p-5">
              <h3 className="font-display font-semibold text-ink-primary mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
