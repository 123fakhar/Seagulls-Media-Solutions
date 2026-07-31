"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Layout,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Share2,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import {
  CTABand,
  ComplianceBand,
  FeatureCards,
  Hero,
} from "@/components/sections";
import { PayoutModelCard } from "@/components/content/PayoutModelCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { publishersContent } from "@/lib/content/publishers";
import { fadeUpVariants, staggerContainerVariants, getTransition } from "@/lib/motion";

const channelIcons: Record<string, LucideIcon> = {
  mail: Mail,
  "share-2": Share2,
  layout: Layout,
  search: Search,
  smartphone: Smartphone,
  phone: Phone,
  "message-square": MessageSquare,
};

export default function PublishersPage() {
  const content = publishersContent;

  return (
    <>
      <Hero
        eyebrow={content.hero.eyebrow}
        headline={[...content.hero.headline]}
        gradientWord={content.hero.gradientWord}
        subhead={content.hero.subhead}
        primaryCta={content.hero.primaryCta}
        secondaryCta={content.hero.secondaryCta}
        accent={content.hero.accent}
      />

      {/* Exclusive Access vertical chips */}
      <section className="section-padding bg-bg-surface border-b border-line-hairline">
        <div className="container-site">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUpVariants}
            transition={getTransition()}
          >
            <SectionHeader
              eyebrow={content.verticals.eyebrow}
              headline={content.verticals.headline}
              description={content.verticals.description}
              className="mb-8"
            />
          </motion.div>
          <div className="flex flex-wrap gap-3">
            {content.verticals.chips.map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                className="px-4 py-2 rounded-full border border-line-hairline text-sm text-ink-muted hover:text-brand-accent hover:border-brand-accent/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Payout models */}
      <section className="section-padding">
        <div className="container-site">
          <SectionHeader
            eyebrow="Maximize Earnings"
            headline="Flexible payout models"
            description="Choose the monetization model that fits your traffic — or mix and match across campaigns."
            className="mb-12"
          />
          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {content.payoutModels.map((model) => (
              <motion.div key={model.title} variants={fadeUpVariants}>
                <PayoutModelCard {...model} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Multichannel */}
      <section className="section-padding bg-bg-surface-alt border-y border-line-hairline">
        <div className="container-site">
          <SectionHeader
            eyebrow="Multichannel Expertise"
            headline="Every channel, optimized"
            align="center"
            className="mb-10"
          />
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-4 max-w-4xl mx-auto">
            {content.channels.map((channel) => {
              const Icon = channelIcons[channel.icon];
              return (
                <div
                  key={channel.label}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg border border-line-hairline bg-bg-surface hover:border-brand-primary/30 transition-colors"
                >
                  <Icon className="h-6 w-6 text-brand-primary" aria-hidden="true" />
                  <span className="text-xs text-ink-muted font-medium">{channel.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FeatureCards
        eyebrow="Advanced Technology"
        headline="Tools built for serious publishers"
        features={[...content.technology]}
        columns={2}
      />

      <ComplianceBand
        eyebrow={content.compliance.eyebrow}
        headline={content.compliance.headline}
        description={content.compliance.description}
        items={[...content.compliance.items]}
      />

      <CTABand
        eyebrow={content.cta.eyebrow}
        headline={content.cta.headline}
        description={content.cta.description}
        primaryCta={content.cta.primaryCta}
        secondaryCta={content.cta.secondaryCta}
      />
    </>
  );
}
