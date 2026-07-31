"use client";

import {
  Activity,
  Database,
  Fingerprint,
  FormInput,
  MousePointerClick,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpVariants, staggerContainerVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

const featureIcons: Record<string, LucideIcon> = {
  "mouse-pointer-click": MousePointerClick,
  "phone-call": PhoneCall,
  "form-input": FormInput,
  database: Database,
  fingerprint: Fingerprint,
  activity: Activity,
};

export type FeatureItem = {
  icon?: string;
  title: string;
  description: string;
};

type FeatureCardsProps = {
  eyebrow?: string;
  headline?: string;
  description?: string;
  features: FeatureItem[];
  columns?: 2 | 3;
  className?: string;
};

export function FeatureCards({
  eyebrow,
  headline,
  description,
  features,
  columns = 3,
  className,
}: FeatureCardsProps) {
  return (
    <section className={cn("section-padding", className)}>
      <div className="container-site">
        {(eyebrow || headline) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUpVariants}
            transition={getTransition()}
          >
            <SectionHeader
              eyebrow={eyebrow ?? ""}
              headline={headline ?? ""}
              description={description}
              className="mb-12 md:mb-16"
            />
          </motion.div>
        )}

        <motion.div
          className={cn(
            "grid gap-6",
            columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
          )}
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {features.map((feature) => {
            const Icon = feature.icon ? featureIcons[feature.icon] : undefined;
            return (
              <motion.div key={feature.title} variants={fadeUpVariants}>
                <Card className="h-full p-6 md:p-8">
                  {Icon && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary mb-4">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  )}
                  <h3 className="font-display text-lg font-semibold text-ink-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-ink-muted leading-relaxed">
                    {feature.description}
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
