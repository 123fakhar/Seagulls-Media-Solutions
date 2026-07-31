import type { Metadata } from "next";
import {
  CTABand,
  ComplianceBand,
  FeatureCards,
  Hero,
  SplitSection,
  StatCounter,
} from "@/components/sections";
import { customerAcquisitionContent } from "@/lib/content/customer-acquisition";

const content = customerAcquisitionContent;

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
};

export default function CustomerAcquisitionPage() {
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
        eyebrow={content.products.eyebrow}
        headline={content.products.headline}
        description={content.products.description}
        features={[...content.products.items]}
      />

      <StatCounter stats={[...content.stats]} />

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
