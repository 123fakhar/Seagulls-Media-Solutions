import type { Metadata } from "next";
import {
  CTABand,
  Hero,
  TimelineScroll,
} from "@/components/sections";
import { RoleCard } from "@/components/content/RoleCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutContent } from "@/lib/content/about";

export const metadata: Metadata = {
  title: aboutContent.meta.title,
  description: aboutContent.meta.description,
};

export default function AboutPage() {
  const content = aboutContent;

  return (
    <>
      <Hero
        eyebrow={content.hero.eyebrow}
        headline={[...content.hero.headline]}
        gradientWord={content.hero.gradientWord}
        subhead={content.hero.subhead}
        primaryCta={content.hero.primaryCta}
        accent={content.hero.accent}
      />

      <section className="section-padding">
        <div className="container-site max-w-3xl">
          <SectionHeader
            eyebrow={content.mission.eyebrow}
            headline={content.mission.headline}
            className="mb-6"
          />
          <p className="text-base md:text-lg text-ink-muted leading-relaxed mb-4">
            {content.mission.body}
          </p>
          <p className="text-base md:text-lg text-ink-muted leading-relaxed">
            {content.mission.body2}
          </p>
        </div>
      </section>

      <section className="section-padding bg-bg-surface border-y border-line-hairline">
        <div className="container-site">
          <SectionHeader
            eyebrow="Leadership Principles"
            headline="What guides every decision"
            align="center"
            className="mb-12 md:mb-16"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.principles.map((principle) => (
              <RoleCard key={principle.title} {...principle} />
            ))}
          </div>
        </div>
      </section>

      <TimelineScroll milestones={[...content.milestones]} />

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
