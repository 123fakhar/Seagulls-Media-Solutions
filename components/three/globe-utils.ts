import type { SceneDensity } from "./types";
import { GLOBE_RADIUS } from "./globe-land-data";

export { GLOBE_RADIUS };

export type GlobeArcData = {
  positions: Float32Array;
  along: Float32Array;
  side: Float32Array;
  segmentCount: number;
  phase: number;
  speed: number;
};

export const GLOBE_DENSITY: Record<
  SceneDensity,
  { particleKey: SceneDensity; arcCount: number }
> = {
  low: { particleKey: "low", arcCount: 10 },
  medium: { particleKey: "medium", arcCount: 12 },
  high: { particleKey: "high", arcCount: 14 },
};

export const ROTATION_PERIOD_S = 80;
export const MAX_PARALLAX_RAD = THREE_DEG_TO_RAD(3);

function THREE_DEG_TO_RAD(deg: number) {
  return (deg * Math.PI) / 180;
}

export function resolveGlobeConfig(
  density: SceneDensity,
  viewportWidth?: number,
): { particleKey: SceneDensity; arcCount: number } {
  const base = GLOBE_DENSITY[density];
  if (!viewportWidth || viewportWidth >= 1024) return base;
  if (viewportWidth < 640) {
    return {
      particleKey: density === "high" ? "medium" : "low",
      arcCount: Math.max(8, base.arcCount - 3),
    };
  }
  return {
    particleKey: density === "low" ? "low" : "medium",
    arcCount: Math.max(9, base.arcCount - 2),
  };
}

function latLonToUnit(lat: number, lon: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [
    -Math.sin(phi) * Math.cos(theta),
    Math.cos(phi),
    Math.sin(phi) * Math.sin(theta),
  ];
}

function cubicBezier3(
  p0: [number, number, number],
  p1: [number, number, number],
  p2: [number, number, number],
  p3: [number, number, number],
  t: number,
): [number, number, number] {
  const u = 1 - t;
  const uu = u * u;
  const tt = t * t;
  const uuu = uu * u;
  const ttt = tt * t;

  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
    uuu * p0[2] + 3 * uu * t * p1[2] + 3 * u * tt * p2[2] + ttt * p3[2],
  ];
}

/** Cubic Bézier arc lifted above the globe — flight-path style */
export function buildBezierArc(
  startLat: number,
  startLon: number,
  endLat: number,
  endLon: number,
  segments = 64,
  radius = GLOBE_RADIUS,
): GlobeArcData {
  const p0u = latLonToUnit(startLat, startLon);
  const p3u = latLonToUnit(endLat, endLon);

  const p0: [number, number, number] = [
    p0u[0] * radius,
    p0u[1] * radius,
    p0u[2] * radius,
  ];
  const p3: [number, number, number] = [
    p3u[0] * radius,
    p3u[1] * radius,
    p3u[2] * radius,
  ];

  const mid: [number, number, number] = [
    (p0[0] + p3[0]) * 0.5,
    (p0[1] + p3[1]) * 0.5,
    (p0[2] + p3[2]) * 0.5,
  ];
  const midLen = Math.hypot(mid[0], mid[1], mid[2]) || 1;
  const lift = radius * (1.22 + Math.random() * 0.18);
  const p1: [number, number, number] = [
    (mid[0] / midLen) * lift,
    (mid[1] / midLen) * lift * 1.06,
    (mid[2] / midLen) * lift,
  ];
  const p2: [number, number, number] = [
    p1[0] * 0.92 + p3[0] * 0.08,
    p1[1] * 0.92 + p3[1] * 0.08,
    p1[2] * 0.92 + p3[2] * 0.08,
  ];

  const ribbonVerts = (segments + 1) * 2;
  const ribbonPos = new Float32Array(ribbonVerts * 3);
  const ribbonAlong = new Float32Array(ribbonVerts);
  const ribbonSide = new Float32Array(ribbonVerts);
  const halfWidth = 0.006;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = cubicBezier3(p0, p1, p2, p3, t);

    let tx: number, ty: number, tz: number;
    if (i === 0) {
      const next = cubicBezier3(p0, p1, p2, p3, t + 1 / segments);
      tx = next[0] - pt[0];
      ty = next[1] - pt[1];
      tz = next[2] - pt[2];
    } else if (i === segments) {
      const prevPt = cubicBezier3(p0, p1, p2, p3, t - 1 / segments);
      tx = pt[0] - prevPt[0];
      ty = pt[1] - prevPt[1];
      tz = pt[2] - prevPt[2];
    } else {
      const next = cubicBezier3(p0, p1, p2, p3, t + 1 / segments);
      const prevPt = cubicBezier3(p0, p1, p2, p3, t - 1 / segments);
      tx = next[0] - prevPt[0];
      ty = next[1] - prevPt[1];
      tz = next[2] - prevPt[2];
    }

    const tLen = Math.hypot(tx, ty, tz) || 1;
    tx /= tLen;
    ty /= tLen;
    tz /= tLen;

    const nx = ty * pt[2] - tz * pt[1];
    const ny = tz * pt[0] - tx * pt[2];
    const nz = tx * pt[1] - ty * pt[0];
    const nLen = Math.hypot(nx, ny, nz) || 1;

    const idx = i * 2;
    ribbonPos[idx * 3] = pt[0] + (nx / nLen) * halfWidth;
    ribbonPos[idx * 3 + 1] = pt[1] + (ny / nLen) * halfWidth;
    ribbonPos[idx * 3 + 2] = pt[2] + (nz / nLen) * halfWidth;
    ribbonAlong[idx] = t;
    ribbonSide[idx] = -1;

    ribbonPos[(idx + 1) * 3] = pt[0] - (nx / nLen) * halfWidth;
    ribbonPos[(idx + 1) * 3 + 1] = pt[1] - (ny / nLen) * halfWidth;
    ribbonPos[(idx + 1) * 3 + 2] = pt[2] - (nz / nLen) * halfWidth;
    ribbonAlong[idx + 1] = t;
    ribbonSide[idx + 1] = 1;
  }

  return {
    positions: ribbonPos,
    along: ribbonAlong,
    side: ribbonSide,
    segmentCount: segments,
    phase: Math.random() * Math.PI * 2,
    speed: 0.06 + Math.random() * 0.05,
  };
}

export function pickArcRoutes(
  latLon: [number, number][],
  arcCount: number,
): GlobeArcData[] {
  const arcs: GlobeArcData[] = [];
  const used = new Set<string>();

  const presets: [number, number, number, number][] = [
    [48, 2, -1, 36], // Paris → Nairobi
    [40.7, -74, 51.5, -0.1], // NYC → London
    [35.6, 139.7, 22.3, 114.2], // Tokyo → HK
    [-33.9, 18.4, 25.2, 55.3], // Cape Town → Dubai
    [19.4, -99.1, -23.5, -46.6], // Mexico City → São Paulo
    [55.7, 37.6, 39.9, 116.4], // Moscow → Beijing
    [1.3, 103.8, -37.8, 144.9], // Singapore → Melbourne
    [52.5, 13.4, 30.0, 31.2], // Berlin → Cairo
    [34.0, -118.2, 49.2, -123.1], // LA → Vancouver
    [28.6, 77.2, 41.0, 29.0], // Delhi → Istanbul
    [-34.6, -58.4, 40.4, -3.7], // Buenos Aires → Madrid
    [59.9, 10.7, 64.1, -21.9], // Oslo → Reykjavik
    [31.2, 121.5, 37.5, 127.0], // Shanghai → Seoul
    [6.5, 3.4, 48.8, 2.3], // Lagos → Paris
  ];

  for (const route of presets.slice(0, arcCount)) {
    arcs.push(buildBezierArc(route[0], route[1], route[2], route[3]));
  }

  while (arcs.length < arcCount && latLon.length > 10) {
    const a = Math.floor(Math.random() * latLon.length);
    let b = Math.floor(Math.random() * latLon.length);
    if (a === b) continue;

    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (used.has(key)) continue;
    used.add(key);

    const [latA, lonA] = latLon[a];
    const [latB, lonB] = latLon[b];
    const dLat = latA - latB;
    const dLon = lonA - lonB;
    const dist = Math.hypot(dLat, dLon);
    if (dist < 18 || dist > 120) continue;

    arcs.push(buildBezierArc(latA, lonA, latB, lonB));
  }

  return arcs.slice(0, arcCount);
}
