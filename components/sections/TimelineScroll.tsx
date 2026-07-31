"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Milestone = {
  year: string;
  title: string;
  description: string;
};

type TimelineScrollProps = {
  milestones: Milestone[];
  className?: string;
};

export function TimelineScroll({ milestones, className }: TimelineScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className={cn("section-padding bg-bg-surface border-y border-line-hairline", className)}>
      <div className="container-site">
        <SectionHeader
          eyebrow="Our Journey"
          headline="Milestones"
          align="center"
          className="mb-12 md:mb-16"
        />

        <div ref={ref} className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-line-hairline md:-translate-x-px"
            aria-hidden="true"
          />

          {milestones.map((milestone, i) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...getTransition(), delay: i * 0.1 }}
              className={cn(
                "relative pl-12 md:pl-0 pb-10 last:pb-0",
                i % 2 === 0 ? "md:pr-[calc(50%+2rem)] md:text-right" : "md:pl-[calc(50%+2rem)]",
              )}
            >
              <div
                className="absolute left-2.5 md:left-1/2 top-1.5 h-3 w-3 rounded-full bg-brand-primary ring-4 ring-bg-surface md:-translate-x-1.5"
                aria-hidden="true"
              />
              <span className="text-eyebrow">{milestone.year}</span>
              <h3 className="font-display text-lg font-bold text-ink-primary mt-1">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {milestone.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
