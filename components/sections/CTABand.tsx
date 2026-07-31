"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type CTABandProps = {
  eyebrow?: string;
  headline: string;
  description?: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
  className?: string;
};

export function CTABand({
  eyebrow,
  headline,
  description,
  primaryCta,
  secondaryCta,
  className,
}: CTABandProps) {
  return (
    <section
      className={cn(
        "relative section-padding overflow-hidden border-t border-line-hairline",
        className,
      )}
    >
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 noise-grain" aria-hidden="true" />

      <div className="container-site relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUpVariants}
          transition={getTransition()}
        >
          {eyebrow && <p className="text-eyebrow mb-3">{eyebrow}</p>}
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink-primary">
            {headline}
          </h2>
          {description && (
            <p className="mt-4 text-base md:text-lg text-ink-muted leading-relaxed">
              {description}
            </p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={primaryCta.href} external={primaryCta.external} size="lg">
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryCta && (
              <Button
                href={secondaryCta.href}
                external={secondaryCta.external}
                variant="outline"
                size="lg"
                className="border-ink-primary/20 text-ink-primary hover:border-brand-accent/60"
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
