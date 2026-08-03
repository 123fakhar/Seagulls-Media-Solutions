"use client";

import { useEffect, useState } from "react";
import { DataPulseBackground, type DataPulseDensity } from "@/components/backgrounds";
import { Button } from "@/components/ui/Button";

export function DevPreviewClient() {
  const [density, setDensity] = useState<DataPulseDensity>("medium");
  const [renderMode, setRenderMode] = useState("loading");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRenderMode(reduced ? "static (reduced motion)" : "animated");
  }, []);

  return (
    <div className="min-h-[calc(100vh-4.5rem)]">
      <div className="container-site section-padding">
        <p className="text-eyebrow mb-3">Dev Preview</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-2">
          DataPulseBackground
        </h1>
        <p className="text-ink-muted max-w-2xl mb-8">
          Isolated test route for the Seagulls live analytics hero background.
          Enable reduced motion in OS settings to verify the static fallback.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {(["low", "medium", "high"] as DataPulseDensity[]).map((d) => (
            <Button
              key={d}
              variant={density === d ? "primary" : "outline"}
              size="sm"
              onClick={() => setDensity(d)}
            >
              {d} density
            </Button>
          ))}
        </div>
      </div>

      <div className="container-wide px-4 md:px-8 pb-16">
        <div className="relative h-[420px] md:h-[560px] rounded-2xl border border-line-hairline overflow-hidden gradient-mesh noise-grain bg-bg-surface">
          <DataPulseBackground density={density} intensity={1.05} />

          <div className="absolute inset-0 bg-gradient-to-r from-bg-void/90 via-bg-void/40 to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex items-center z-10 pointer-events-none">
            <div className="container-site">
              <p className="text-eyebrow mb-3">Seagulls Media Solutions</p>
              <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-xl">
                Performance{" "}
                <span className="text-gradient-hero">in motion</span>
              </h2>
              <p className="mt-4 text-ink-muted max-w-md text-sm md:text-base">
                {density} density · {renderMode}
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
              body: "Pure SVG + Canvas 2D — no WebGL, no hydration mismatches.",
            },
            {
              title: "Performance",
              body: "Imperative canvas updates via requestAnimationFrame. Node count scales with density preset.",
            },
            {
              title: "Reduced motion",
              body: "Respects prefers-reduced-motion — static grid, nodes, and chart lines.",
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
