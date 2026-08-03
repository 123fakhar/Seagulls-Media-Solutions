"use client";

import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  CHART_PATH_BR,
  CHART_PATH_TL,
  createNodes,
  DENSITY_CONFIG,
  nodePosition,
  type DataPulseDensity,
  type PulseNode,
} from "./data-pulse-utils";

export type DataPulseBackgroundProps = {
  density?: DataPulseDensity;
  /** Brightness multiplier (homepage may use ~1.1) */
  intensity?: number;
  className?: string;
  fill?: boolean;
};

const GOLD = "198, 161, 91";
const CHAMPAGNE = "232, 217, 168";

function ChartAccent({
  d,
  reducedMotion,
  intensity,
}: {
  d: string;
  reducedMotion: boolean;
  intensity: number;
}) {
  const pathId = `chart${useId().replace(/:/g, "")}`;

  return (
    <g opacity={0.22 * intensity}>
      <defs>
        <linearGradient id={`${pathId}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`rgba(${GOLD}, 0.18)`} />
          <stop offset="100%" stopColor={`rgba(${GOLD}, 0)`} />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill={`url(#${pathId}-fill)`}
        stroke="none"
        vectorEffect="non-scaling-stroke"
      />
      <motion.path
        d={d}
        fill="none"
        stroke={`rgba(${GOLD}, 0.55)`}
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 9, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5 }
        }
      />
    </g>
  );
}

export function DataPulseBackground({
  density = "medium",
  intensity = 1,
  className,
  fill = true,
}: DataPulseBackgroundProps) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<PulseNode[]>([]);
  const rafRef = useRef<number>(0);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  const config = DENSITY_CONFIG[density];
  const clampedIntensity = Math.min(Math.max(intensity, 0.5), 1.35);

  useEffect(() => {
    nodesRef.current = createNodes(config.nodeCount);
  }, [config.nodeCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const { w, h } = sizeRef.current;
      if (w <= 0 || h <= 0) return;

      ctx.clearRect(0, 0, w, h);
      const nodes = nodesRef.current;
      const time = reducedMotion ? 0 : t * 0.001;
      const positions = nodes.map((n) => nodePosition(n, time));

      const connectDist = config.connectDist;
      const connectDistSq = connectDist * connectDist;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = positions[i];
          const b = positions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > connectDistSq) continue;

          const dist = Math.sqrt(distSq);
          const alpha =
            (1 - dist / connectDist) * 0.22 * clampedIntensity;
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h);
          ctx.lineTo(b.x * w, b.y * h);
          ctx.strokeStyle = `rgba(${GOLD}, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      nodes.forEach((node, i) => {
        const pos = positions[i];
        const pulse = reducedMotion
          ? 0.85
          : 0.78 + Math.sin(time * 1.4 + node.pulsePhase) * 0.14;
        const radius = (1.2 + node.depth * 2.2) * pulse;
        const alpha = (0.25 + node.depth * 0.45) * pulse * clampedIntensity;
        const highlight = node.depth > 0.75;

        const cx = pos.x * w;
        const cy = pos.y * h;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 3.5);
        grad.addColorStop(
          0,
          highlight
            ? `rgba(${CHAMPAGNE}, ${alpha * 0.9})`
            : `rgba(${GOLD}, ${alpha})`,
        );
        grad.addColorStop(0.4, `rgba(${GOLD}, ${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${GOLD}, 0)`);

        ctx.beginPath();
        ctx.arc(cx, cy, radius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, radius * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = highlight
          ? `rgba(${CHAMPAGNE}, ${Math.min(alpha * 1.2, 0.85)})`
          : `rgba(${GOLD}, ${Math.min(alpha * 1.1, 0.75)})`;
        ctx.fill();
      });
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    if (reducedMotion) {
      draw(0);
      return () => ro.disconnect();
    }

    const loop = (now: number) => {
      draw(now);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [config.connectDist, clampedIntensity, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn(
        fill && "absolute inset-0",
        "pointer-events-none select-none overflow-hidden bg-bg-void",
        className,
      )}
      aria-hidden="true"
    >
      {/* Slow ambient gold glow */}
      <motion.div
        className="absolute h-[70%] w-[70%] rounded-full blur-[100px]"
        style={{
          background: `radial-gradient(circle, rgba(${GOLD}, 0.12) 0%, transparent 70%)`,
          left: "15%",
          top: "20%",
        }}
        animate={
          reducedMotion
            ? undefined
            : { x: [0, 40, -20, 0], y: [0, -30, 20, 0] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 28, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute h-[55%] w-[55%] rounded-full blur-[90px]"
        style={{
          background: `radial-gradient(circle, rgba(${CHAMPAGNE}, 0.07) 0%, transparent 70%)`,
          right: "5%",
          bottom: "10%",
        }}
        animate={
          reducedMotion
            ? undefined
            : { x: [0, -35, 25, 0], y: [0, 25, -15, 0] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 32, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* SVG grid + chart accents */}
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="data-pulse-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgba(198, 161, 91, 0.14)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#data-pulse-grid)"
          opacity={config.gridOpacity * clampedIntensity * 0.35}
        />
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" width="100%" height="100%">
          <ChartAccent
            d={CHART_PATH_BR}
            reducedMotion={!!reducedMotion}
            intensity={clampedIntensity}
          />
          <ChartAccent
            d={CHART_PATH_TL}
            reducedMotion={!!reducedMotion}
            intensity={clampedIntensity * 0.75}
          />
        </svg>
      </svg>

      {/* Canvas node + connection layer */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
