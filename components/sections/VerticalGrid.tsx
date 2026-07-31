"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { verticals } from "@/lib/content/verticals";
import { verticalIcons } from "@/lib/content/vertical-icons";
import { fadeUpVariants, staggerContainerVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type VerticalGridProps = {
  eyebrow: string;
  headline: string;
  description?: string;
  className?: string;
  id?: string;
};

export function VerticalGrid({
  eyebrow,
  headline,
  description,
  className,
  id,
}: VerticalGridProps) {
  return (
    <section id={id} className={cn("section-padding", className)}>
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
            className="mb-12 md:mb-16"
          />
        </motion.div>

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {verticals.map((vertical) => {
            const Icon = verticalIcons[vertical.icon];
            return (
              <motion.div key={vertical.slug} variants={fadeUpVariants}>
                <Link
                  href={vertical.href}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-lg"
                >
                  <Card className="h-full p-5 md:p-6 group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-primary/10 text-brand-accent mb-4">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-semibold text-ink-primary group-hover:text-brand-accent transition-colors duration-200">
                      {vertical.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-3">
                      {vertical.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
