"use client";

import { useEffect, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DataPulseBackground } from "@/components/backgrounds/DataPulseBackground";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroProps = {
  eyebrow: string;
  headline: string[];
  gradientWord: string;
  subhead: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
  /** @deprecated Accent overrides reserved for future theming */
  accent?: { primary: string; secondary: string };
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
        text: word,
        gradient: word === gradientWord,
      });
    });
    return parts;
  }, [words, gradientWord]);

  if (reducedMotion) {
    return (
      <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[6.5rem] font-semibold tracking-tight leading-[0.95] max-w-4xl break-words">
        {fullText.split(gradientWord)[0]}
        <span className="text-gradient-hero">{gradientWord}</span>
      </h1>
    );
  }

  return (
    <h1
      className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[6.5rem] font-semibold tracking-tight leading-[0.95] max-w-4xl break-words"
      aria-label={fullText}
    >
      {segments.map((seg, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...getTransition(),
            delay: 0.15 + i * 0.12,
          }}
          className={cn(
            "block",
            seg.gradient && "text-gradient-hero",
          )}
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
  className,
}: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className={cn(
        "relative min-h-[85vh] flex flex-col justify-center overflow-x-clip overflow-y-hidden gradient-mesh noise-grain",
        className,
      )}
    >
      <DataPulseBackground
        density="high"
        intensity={1.08}
        className="opacity-95"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-bg-void/20 via-bg-void/50 to-bg-void pointer-events-none" />

      <div className="container-wide relative z-10 section-padding w-full min-w-0">
        <div className="max-w-4xl min-w-0">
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
