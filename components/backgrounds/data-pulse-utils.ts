export type DataPulseDensity = "low" | "medium" | "high";

export const DENSITY_CONFIG: Record<
  DataPulseDensity,
  { nodeCount: number; connectDist: number; gridOpacity: number }
> = {
  low: { nodeCount: 15, connectDist: 0.17, gridOpacity: 0.35 },
  medium: { nodeCount: 20, connectDist: 0.19, gridOpacity: 0.45 },
  high: { nodeCount: 25, connectDist: 0.21, gridOpacity: 0.55 },
};

export type PulseNode = {
  bx: number;
  by: number;
  depth: number;
  phase: number;
  pulsePhase: number;
  driftAmp: number;
  driftSpeed: number;
};

export function createNodes(count: number): PulseNode[] {
  return Array.from({ length: count }, () => ({
    bx: 0.06 + Math.random() * 0.88,
    by: 0.06 + Math.random() * 0.88,
    depth: 0.35 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    pulsePhase: Math.random() * Math.PI * 2,
    driftAmp: 0.01 + Math.random() * 0.025,
    driftSpeed: 0.06 + Math.random() * 0.1,
  }));
}

export function nodePosition(node: PulseNode, t: number) {
  return {
    x:
      node.bx +
      Math.sin(t * node.driftSpeed + node.phase) * node.driftAmp,
    y:
      node.by +
      Math.cos(t * node.driftSpeed * 0.82 + node.phase * 1.25) *
        node.driftAmp,
  };
}

/** Growth-chart path (normalized 0–1 coords) — bottom-right accent */
export const CHART_PATH_BR =
  "M 0.72 0.88 C 0.76 0.82, 0.78 0.78, 0.82 0.72 S 0.9 0.62, 0.94 0.52 S 0.98 0.38, 1 0.28";

/** Top-left subtle accent */
export const CHART_PATH_TL =
  "M 0 0.42 C 0.06 0.38, 0.1 0.34, 0.16 0.28 S 0.26 0.18, 0.32 0.12";
