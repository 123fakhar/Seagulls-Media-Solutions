"use client";

import type { VerticalConfig } from "@/lib/content/verticals";
import {
  CTABand,
  FeatureCards,
  Hero,
  StatCounter,
} from "@/components/sections";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { motion } from "framer-motion";
import { fadeUpVariants, getTransition } from "@/lib/motion";

type VerticalPageTemplateProps = {
  vertical: VerticalConfig;
};

export function VerticalPageTemplate({ vertical }: VerticalPageTemplateProps) {
  return (
    <>
      <Hero
        eyebrow={`Industries · ${vertical.name}`}
        headline={[...vertical.hero.headline]}
        gradientWord={vertical.hero.gradientWord}
        subhead={vertical.hero.subhead}
        primaryCta={{ label: "Request Info", href: `/contact?vertical=${vertical.slug}` }}
        secondaryCta={{ label: "Customer Acquisition", href: "/customer-acquisition" }}
        accent={vertical.hero.accent}
      />

      <section className="section-padding bg-bg-surface border-b border-line-hairline">
        <div className="container-site max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUpVariants}
            transition={getTransition()}
          >
            <SectionHeader
              eyebrow={vertical.whyVertical.eyebrow}
              headline={vertical.whyVertical.headline}
              className="mb-6"
            />
            <p className="text-base md:text-lg text-ink-muted leading-relaxed">
              {vertical.whyVertical.body}
            </p>
          </motion.div>
        </div>
      </section>

      <FeatureCards
        eyebrow="Differentiators"
        headline={`Why Seagulls for ${vertical.name}`}
        features={vertical.differentiators}
        columns={3}
      />

      <StatCounter stats={[vertical.stat]} single />

      <CTABand
        eyebrow={vertical.cta.eyebrow}
        headline={vertical.cta.headline}
        description={vertical.cta.description}
        primaryCta={{ label: "Request Info", href: `/contact?vertical=${vertical.slug}` }}
        secondaryCta={{ label: "Explore All Verticals", href: "/#verticals" }}
      />
    </>
  );
}
