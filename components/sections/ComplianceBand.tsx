"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpVariants, staggerContainerVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ComplianceItem = {
  title: string;
  description: string;
};

type ComplianceBandProps = {
  eyebrow: string;
  headline: string;
  description: string;
  items: ComplianceItem[];
  className?: string;
  light?: boolean;
};

export function ComplianceBand({
  eyebrow,
  headline,
  description,
  items,
  className,
  light = true,
}: ComplianceBandProps) {
  return (
    <section
      className={cn(
        "section-padding border-y",
        light
          ? "bg-bg-surface-light border-line-hairline-light"
          : "bg-bg-surface border-line-hairline",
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
            description={description}
            align="center"
            className="mb-12 md:mb-16"
          />
        </motion.div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUpVariants}
              className={cn(
                "rounded-lg border p-6",
                light
                  ? "border-line-hairline-light bg-bg-surface-alt-light/50"
                  : "border-line-hairline bg-bg-surface-alt/50",
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-md mb-4",
                  light
                    ? "bg-brand-primary/10 text-brand-primary"
                    : "bg-brand-accent/10 text-brand-accent",
                )}
              >
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3
                className={cn(
                  "font-display font-semibold mb-2",
                  light ? "text-ink-primary-light" : "text-ink-primary",
                )}
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  "text-sm leading-relaxed",
                  light ? "text-ink-muted-light" : "text-ink-muted",
                )}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
