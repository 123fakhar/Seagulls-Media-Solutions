"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SceneCanvasWrapper } from "@/components/three/SceneCanvasWrapper";
import { ParallaxPanel } from "@/components/sections/ParallaxPanel";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  fadeUpVariants,
  staggerContainerVariants,
  scaleInVariants,
  getTransition,
  VIEWPORT_DEFAULT,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type SplitSectionProps = {
  eyebrow: string;
  headline: string;
  body: string;
  bullets: string[];
  className?: string;
};

export function SplitSection({
  eyebrow,
  headline,
  body,
  bullets,
  className,
}: SplitSectionProps) {
  return (
    <section
      className={cn(
        "section-padding bg-bg-surface border-y border-line-hairline gradient-mesh",
        className,
      )}
    >
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_DEFAULT}
            variants={staggerContainerVariants}
          >
            <motion.div variants={fadeUpVariants} transition={getTransition()}>
              <SectionHeader
                eyebrow={eyebrow}
                headline={headline}
                className="mb-6"
              />
            </motion.div>
            <motion.p
              variants={fadeUpVariants}
              transition={getTransition()}
              className="text-ink-muted text-base md:text-lg leading-relaxed mb-8"
            >
              {body}
            </motion.p>
            <motion.ul
              className="space-y-3"
              variants={staggerContainerVariants}
            >
              {bullets.map((bullet) => (
                <motion.li
                  key={bullet}
                  variants={fadeUpVariants}
                  transition={getTransition()}
                  className="flex items-start gap-3 text-sm md:text-base text-ink-primary"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent mt-0.5">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {bullet}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <ParallaxPanel className="relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_DEFAULT}
              variants={scaleInVariants}
              transition={getTransition()}
              className="relative h-[320px] md:h-[420px] rounded-2xl border border-line-hairline overflow-hidden bg-bg-void shadow-[0_12px_24px_rgba(10,22,40,0.12)]"
            >
              <SceneCanvasWrapper
                density="high"
                accent={{ primary: "#0F2A54", secondary: "#C6A15B" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-surface/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-eyebrow mb-1">Global Reach</p>
                <p className="font-display text-xl font-semibold text-ink-primary">
                  Signals across every market
                </p>
              </div>
            </motion.div>
          </ParallaxPanel>
        </div>
      </div>
    </section>
  );
}
