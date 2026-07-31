"use client";

import { motion } from "framer-motion";
import { Brain, Layers, Zap, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpVariants, staggerContainerVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

const pillarIcons: Record<string, LucideIcon> = {
  brain: Brain,
  layers: Layers,
  zap: Zap,
};

type Pillar = {
  icon?: string;
  title: string;
  description: string;
};

type PillarCardsProps = {
  eyebrow: string;
  headline: string;
  items: Pillar[];
  className?: string;
};

export function PillarCards({
  eyebrow,
  headline,
  items,
  className,
}: PillarCardsProps) {
  return (
    <section className={cn("section-padding", className)}>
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
            className="mb-12 md:mb-16"
          />
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {items.map((pillar) => {
            const Icon = pillar.icon ? pillarIcons[pillar.icon] : undefined;
            return (
              <motion.div key={pillar.title} variants={fadeUpVariants}>
                <Card className="h-full p-6 md:p-8 text-center">
                  {Icon && (
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/20 to-brand-accent/10 text-brand-primary mb-5">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                  )}
                  <h3 className="font-display text-xl font-semibold text-ink-primary mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm md:text-base text-ink-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
