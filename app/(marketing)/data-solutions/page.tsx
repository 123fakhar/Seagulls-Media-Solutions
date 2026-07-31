import type { Metadata } from "next";
import {
  CTABand,
  ComplianceBand,
  FeatureCards,
  Hero,
  SplitSection,
  StatCounter,
} from "@/components/sections";
import { dataSolutionsContent } from "@/lib/content/data-solutions";

const content = dataSolutionsContent;

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
};

export default function DataSolutionsPage() {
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

      <FeatureCards
        eyebrow={content.capabilities.eyebrow}
        headline={content.capabilities.headline}
        description={content.capabilities.description}
        features={[...content.capabilities.items]}
      />

      <StatCounter stats={[...content.stats]} light />

      <SplitSection
        eyebrow={content.valueProp.eyebrow}
        headline={content.valueProp.headline}
        body={content.valueProp.body}
        bullets={[...content.valueProp.bullets]}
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
