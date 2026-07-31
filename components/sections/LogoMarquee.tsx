"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import type { LogoGlyph, TrustLogo } from "@/lib/content/logos";
import { logoMarqueeContent, trustLogos } from "@/lib/content/logos";

const STROKE = 1.75;

type GlyphProps = {
  glyph: LogoGlyph;
  active: boolean;
};

/** SVG glyphs inherit color via currentColor — no hardcoded palette values. */
function TrustLogoGlyph({ glyph, active }: GlyphProps) {
  const strokeProps = {
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: STROKE,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const accentFill = active ? "var(--brand-accent)" : "none";
  const accentFillOpacity = active ? 0.18 : 0;

  return (
    <span
      className={cn(
        "relative inline-flex h-6 w-6 shrink-0 transition-colors duration-[250ms] ease-out",
        active ? "text-brand-primary" : "text-current",
      )}
      aria-hidden
    >
      {active && (
        <span className="absolute inset-0 rounded-full bg-brand-accent/10" aria-hidden />
      )}
      <svg viewBox="0 0 24 24" className="relative h-6 w-6">
        {glyph === "shield" && (
          <path
            {...strokeProps}
            d="M12 3 L19 6 V12 C19 16 12 20 12 20 C12 20 5 16 5 12 V6 Z"
            fill={accentFill}
            fillOpacity={accentFillOpacity}
          />
        )}
        {glyph === "bars" && (
          <path {...strokeProps} d="M5 17 V7 M10 17 V10 M15 17 V5 M20 17 V12" />
        )}
        {glyph === "peak" && (
          <path
            {...strokeProps}
            d="M4 18 L12 6 L20 18"
            fill={accentFill}
            fillOpacity={accentFillOpacity}
          />
        )}
        {glyph === "triangle" && (
          <path
            {...strokeProps}
            d="M12 5 L20 19 H4 Z"
            fill={accentFill}
            fillOpacity={accentFillOpacity}
          />
        )}
        {glyph === "arc" && (
          <>
            <path {...strokeProps} d="M4 14 C8 8 16 8 20 14" />
            <circle
              cx="12"
              cy="14"
              r="2"
              fill={active ? "var(--brand-accent)" : "currentColor"}
              fillOpacity={active ? 1 : 0.45}
              stroke="none"
            />
          </>
        )}
        {glyph === "diamond" && (
          <path
            {...strokeProps}
            d="M12 4 L20 12 L12 20 L4 12 Z"
            fill={accentFill}
            fillOpacity={accentFillOpacity}
          />
        )}
        {glyph === "grid" && (
          <path
            {...strokeProps}
            d="M5 5 H11 V11 H5 Z M13 5 H19 V11 H13 Z M5 13 H11 V19 H5 Z M13 13 H19 V19 H13 Z"
            fill={active ? "var(--brand-accent)" : "none"}
            fillOpacity={active ? 0.12 : 0}
          />
        )}
        {glyph === "wave" && <path {...strokeProps} d="M3 12 C6 8 9 16 12 12 C15 8 18 16 21 12" />}
        {glyph === "stack" && (
          <path {...strokeProps} d="M4 16 L12 20 L20 16 M4 12 L12 16 L20 12 M4 8 L12 12 L20 8" />
        )}
        {glyph === "loop" && (
          <path {...strokeProps} d="M8 8 C8 5 16 5 16 8 C16 11 8 11 8 14 C8 17 16 17 16 14" />
        )}
      </svg>
    </span>
  );
}

function TrustLogoItem({
  logo,
  light,
}: {
  logo: TrustLogo;
  light?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const active = hovered || inView;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (window.innerWidth < 768) {
          setInView(entry.isIntersecting && entry.intersectionRatio > 0.6);
        }
      },
      { threshold: [0.6], rootMargin: "-20% 0px -20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "group flex shrink-0 items-center gap-3 px-6 md:px-8 py-3 transition-colors duration-[250ms] ease-out",
        active
          ? "text-brand-primary"
          : light
            ? "text-ink-muted-light/80"
            : "text-ink-muted",
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-hidden
    >
      <TrustLogoGlyph glyph={logo.glyph} active={active} />
      <span
        className={cn(
          "font-display text-sm md:text-[0.9375rem] font-semibold tracking-tight whitespace-nowrap transition-colors duration-[250ms]",
          active ? "text-brand-primary" : light ? "text-ink-muted-light/80" : "text-ink-muted",
        )}
      >
        {logo.name}
      </span>
    </div>
  );
}

type LogoMarqueeProps = {
  logos?: TrustLogo[];
  eyebrow?: string;
  description?: string;
  className?: string;
  light?: boolean;
};

export function LogoMarquee({
  logos = trustLogos,
  eyebrow = logoMarqueeContent.eyebrow,
  description = logoMarqueeContent.description,
  className,
  light = true,
}: LogoMarqueeProps) {
  const duplicated = [...logos, ...logos];

  return (
    <section
      className={cn(
        light ? "bg-bg-light text-ink-primary-dark" : "bg-bg-surface text-ink-primary",
        "section-padding border-y",
        light ? "border-line-hairline-light" : "border-line-hairline",
        className,
      )}
    >
      <div className="container-site mb-10 text-center max-w-2xl mx-auto">
        <motion.p
          className="text-eyebrow mb-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUpVariants}
          transition={getTransition()}
        >
          {eyebrow}
        </motion.p>
        <motion.p
          className={cn(
            "text-sm md:text-base leading-relaxed",
            light ? "text-ink-muted-light" : "text-ink-muted",
          )}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUpVariants}
          transition={{ ...getTransition(), delay: 0.08 }}
        >
          {description}
        </motion.p>
      </div>

      <div className="relative marquee-mask overflow-hidden">
        <div className="flex animate-marquee">
          {duplicated.map((logo, i) => (
            <TrustLogoItem key={`${logo.id}-${i}`} logo={logo} light={light} />
          ))}
        </div>
      </div>
    </section>
  );
}
