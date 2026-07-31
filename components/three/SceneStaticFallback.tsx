import { cn } from "@/lib/utils";
import type { SceneAccent } from "./types";

type SceneStaticFallbackProps = {
  accent?: SceneAccent;
  className?: string;
};

const GOLD = "#C6A15B";
const CHAMPAGNE = "#E8D9A8";

/** Static golden particle Earth when WebGL is unavailable or reduced motion is preferred */
export function SceneStaticFallback({
  accent = { primary: "#0A1628", secondary: GOLD },
  className,
}: SceneStaticFallbackProps) {
  const gold = accent.secondary || GOLD;

  return (
    <div
      className={cn("relative overflow-hidden bg-bg-void", className)}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 50% 45% at 50% 48%, ${gold}28 0%, transparent 70%),
            radial-gradient(ellipse 70% 60% at 50% 50%, ${gold}10 0%, transparent 80%)
          `,
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="globe-atmosphere" cx="50%" cy="48%" r="42%">
            <stop offset="55%" stopColor={gold} stopOpacity="0" />
            <stop offset="88%" stopColor={gold} stopOpacity="0.35" />
            <stop offset="100%" stopColor={CHAMPAGNE} stopOpacity="0.12" />
          </radialGradient>
          <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="400" cy="290" r="155" fill="url(#globe-atmosphere)" />

        {/* Simplified continent particle clusters — Africa/Europe centered */}
        {[
          // Africa
          [400, 340], [385, 320], [415, 325], [395, 360], [420, 350], [375, 345],
          [410, 380], [390, 395], [430, 370], [360, 330], [440, 340],
          // Europe
          [400, 250], [420, 245], [385, 255], [410, 265], [395, 240], [430, 255],
          // Asia
          [480, 260], [510, 280], [520, 240], [490, 300], [540, 270], [500, 230],
          // North America
          [260, 240], [240, 260], [280, 220], [250, 280], [220, 250], [270, 300],
          // South America
          [300, 380], [290, 420], [310, 400], [280, 450], [320, 430],
          // Australia
          [540, 400], [530, 420], [555, 410],
        ].map(([cx, cy], i) => (
          <circle
            key={`land-${i}`}
            cx={cx}
            cy={cy}
            r={i % 7 === 0 ? 1.8 : 1.1}
            fill={i % 9 === 0 ? CHAMPAGNE : gold}
            opacity={i % 9 === 0 ? 0.95 : 0.5 + (i % 5) * 0.06}
            filter="url(#soft-glow)"
          />
        ))}

        {/* Static connection arcs */}
        {[
          "M280,260 Q400,160 520,280",
          "M320,420 Q420,220 520,320",
          "M260,280 Q380,140 480,250",
          "M350,240 Q400,120 450,320",
          "M300,380 Q400,200 500,360",
        ].map((d, i) => (
          <path
            key={`arc-${i}`}
            d={d}
            fill="none"
            stroke={gold}
            strokeWidth="0.8"
            opacity={0.22 - i * 0.02}
            filter="url(#soft-glow)"
          />
        ))}

        {/* Base rim line */}
        <ellipse
          cx="400"
          cy="430"
          rx="130"
          ry="18"
          fill="none"
          stroke={gold}
          strokeWidth="0.6"
          opacity="0.2"
        />
      </svg>
    </div>
  );
}
