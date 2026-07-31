"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Testimonial } from "@/lib/content/testimonials";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TestimonialCarouselProps = {
  eyebrow: string;
  headline: string;
  testimonials: Testimonial[];
  className?: string;
};

export function TestimonialCarousel({
  eyebrow,
  headline,
  testimonials,
  className,
}: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [next, reducedMotion]);

  const current = testimonials[index];

  return (
    <section
      className={cn(
        "section-padding bg-bg-surface-alt border-y border-line-hairline",
        className,
      )}
    >
      <div className="container-site">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUpVariants}
          transition={getTransition()}
        >
          <SectionHeader
            eyebrow={eyebrow}
            headline={headline}
            align="center"
            className="mb-12"
          />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <Quote
            className="absolute -top-2 -left-2 md:-left-8 h-10 w-10 text-brand-primary/20"
            aria-hidden="true"
          />

          <div className="min-h-[200px] flex items-center" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={getTransition(!!reducedMotion)}
                className="text-center px-4 md:px-8"
              >
                <p className="text-lg md:text-xl text-ink-primary leading-relaxed font-medium">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <footer className="mt-6">
                  <cite className="not-italic text-sm text-ink-muted">
                    {current.role}, {current.company}
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line-hairline text-ink-muted hover:text-ink-primary hover:border-brand-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Testimonials">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-md transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                  )}
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-all duration-300",
                      i === index
                        ? "w-6 bg-brand-primary"
                        : "w-2 bg-line-hairline",
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line-hairline text-ink-muted hover:text-ink-primary hover:border-brand-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
