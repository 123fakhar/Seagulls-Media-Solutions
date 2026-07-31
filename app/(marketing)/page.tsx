import type { Metadata } from "next";
import {
  CTABand,
  Hero,
  LogoMarquee,
  PillarCards,
  SplitSection,
  StatCounter,
  TestimonialCarousel,
  VerticalGrid,
} from "@/components/sections";
import { homeContent } from "@/lib/content/home";
import { testimonials } from "@/lib/content/testimonials";
import { siteConfig } from "@/lib/content/site";
import { buildCanonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Performance Marketing & Customer Acquisition",
  description: siteConfig.description,
  alternates: { canonical: buildCanonical("/") },
  openGraph: {
    title: `${siteConfig.name} | Own Your Outcome`,
    description: siteConfig.description,
    url: buildCanonical("/"),
  },
};

export default function HomePage() {
  const { hero, verticals, difference, pillars, stats, testimonials: testimonialSection, cta } =
    homeContent;

  return (
    <>
      <Hero
        eyebrow={hero.eyebrow}
        headline={[...hero.headline]}
        gradientWord={hero.gradientWord}
        subhead={hero.subhead}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
      />

      <LogoMarquee />

      <VerticalGrid
        id="verticals"
        eyebrow={verticals.eyebrow}
        headline={verticals.headline}
        description={verticals.description}
      />

      <StatCounter stats={[...stats]} />

      <SplitSection
        eyebrow={difference.eyebrow}
        headline={difference.headline}
        body={difference.body}
        bullets={[...difference.bullets]}
      />

      <PillarCards
        eyebrow={pillars.eyebrow}
        headline={pillars.headline}
        items={[...pillars.items]}
      />

      <TestimonialCarousel
        eyebrow={testimonialSection.eyebrow}
        headline={testimonialSection.headline}
        testimonials={testimonials}
      />

      <CTABand
        eyebrow={cta.eyebrow}
        headline={cta.headline}
        description={cta.description}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
      />
    </>
  );
}
