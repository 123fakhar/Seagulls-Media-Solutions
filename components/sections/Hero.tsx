"use client";

import { useEffect, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SceneCanvasWrapper } from "@/components/three/SceneCanvasWrapper";
import type { SceneAccent } from "@/components/three/types";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroProps = {
  eyebrow: string;
  headline: string[];
  gradientWord: string;
  subhead: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
  accent?: SceneAccent;
  className?: string;
};

function SplitHeadline({
  words,
  gradientWord,
}: {
  words: string[];
  gradientWord: string;
}) {
  const reducedMotion = useReducedMotion();
  const fullText = words.join(" ");

  const segments = useMemo(() => {
    const parts: { text: string; gradient: boolean }[] = [];
    words.forEach((word, i) => {
      parts.push({
        text: (i > 0 ? " " : "") + word,
        gradient: word === gradientWord,
      });
    });
    return parts;
  }, [words, gradientWord]);

  if (reducedMotion) {
    return (
      <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[6.5rem] font-semibold tracking-tight leading-[0.95] max-w-4xl">
        {fullText.split(gradientWord)[0]}
        <span className="text-gradient-hero">{gradientWord}</span>
      </h1>
    );
  }

  return (
    <h1
      className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[6.5rem] font-semibold tracking-tight leading-[0.95] max-w-4xl"
      aria-label={fullText}
    >
      {segments.map((seg, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...getTransition(),
            delay: 0.15 + i * 0.12,
          }}
          className={cn(seg.gradient && "text-gradient-hero")}
        >
          {seg.text}
        </motion.span>
      ))}
    </h1>
  );
}

export function Hero({
  eyebrow,
  headline,
  gradientWord,
  subhead,
  primaryCta,
  secondaryCta,
  accent,
  className,
}: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className={cn(
        "relative min-h-[85vh] flex items-center overflow-hidden gradient-mesh noise-grain",
        className,
      )}
    >
      <SceneCanvasWrapper
        density="high"
        accent={accent}
        accentIntensity={1.12}
        className="opacity-70"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-bg-void/30 via-bg-void/60 to-bg-void pointer-events-none" />

      <div className="container-wide relative z-10 section-padding w-full">
        <div className="max-w-4xl">
          <motion.p
            className="text-eyebrow mb-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...getTransition(!!reducedMotion), delay: 0.05 }}
          >
            {eyebrow}
          </motion.p>

          <SplitHeadline words={headline} gradientWord={gradientWord} />

          <motion.p
            className="mt-6 md:mt-8 text-lg md:text-xl text-ink-muted max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...getTransition(!!reducedMotion), delay: 0.45 }}
          >
            {subhead}
          </motion.p>

          <motion.div
            className="mt-8 md:mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...getTransition(!!reducedMotion), delay: 0.6 }}
          >
            <Button href={primaryCta.href} external={primaryCta.external} size="lg">
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryCta && (
              <Button href={secondaryCta.href} external={secondaryCta.external} variant="outline" size="lg">
                {secondaryCta.label}
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
