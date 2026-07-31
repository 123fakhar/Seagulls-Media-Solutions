import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import {
  CTABand,
  Hero,
} from "@/components/sections";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { careersContent } from "@/lib/content/careers";

export const metadata: Metadata = {
  title: careersContent.meta.title,
  description: careersContent.meta.description,
};

export default function CareersPage() {
  const content = careersContent;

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
            eyebrow={content.culture.eyebrow}
            headline={content.culture.headline}
            className="mb-6"
          />
          <p className="text-base md:text-lg text-ink-muted leading-relaxed mb-6">
            {content.culture.body}
          </p>
          <ul className="space-y-2">
            {content.culture.values.map((value) => (
              <li key={value} className="flex items-center gap-2 text-sm text-ink-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" aria-hidden="true" />
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="open-roles" className="section-padding bg-bg-surface border-y border-line-hairline scroll-mt-28">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <SectionHeader
              eyebrow="Open Roles"
              headline="Current opportunities"
              className="mb-0"
            />
            <Button
              href={content.externalBoard.href}
              external={content.externalBoard.external}
              variant="outline"
              size="sm"
            >
              {content.externalBoard.label}
              {content.externalBoard.external && (
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </Button>
          </div>

          <Accordion
            items={content.jobs.map((job) => ({
              id: job.id,
              title: job.title,
              subtitle: `${job.department} · ${job.location}`,
              content: job.description,
            }))}
          />
        </div>
      </section>

      <CTABand
        eyebrow={content.cta.eyebrow}
        headline={content.cta.headline}
        description={content.cta.description}
        primaryCta={content.cta.primaryCta}
      />
    </>
  );
}
