import type { Metadata } from "next";
import { Check, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import {
  getPublisherPortalCopy,
  publisherPortalContent,
  type PublisherPortalIntent,
} from "@/lib/content/publisher-portal";
import { siteConfig } from "@/lib/content/site";

type PageProps = {
  searchParams: Promise<{ intent?: string }>;
};

export const metadata: Metadata = {
  title: publisherPortalContent.meta.title,
  description: publisherPortalContent.meta.description,
};

function resolveIntent(raw?: string): PublisherPortalIntent {
  return raw === "login" ? "login" : "apply";
}

export default async function PublisherPortalPage({ searchParams }: PageProps) {
  const { intent: rawIntent } = await searchParams;
  const intent = resolveIntent(rawIntent);
  const copy = getPublisherPortalCopy(intent);
  const mailto = `mailto:${publisherPortalContent.sidebar.email}?subject=${encodeURIComponent(copy.mailtoSubject)}`;

  return (
    <section className="section-padding min-h-[calc(100vh-4.5rem)]">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <p className="text-eyebrow mb-3">{copy.eyebrow}</p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink-primary mb-4">
              {copy.headline}
            </h1>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed mb-8">
              {copy.subhead}
            </p>

            <ul className="space-y-3 mb-8">
              {copy.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm md:text-base text-ink-primary">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent mt-0.5">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="surface-card p-5 space-y-4">
              <p className="text-sm text-ink-muted">
                Prefer email? Reach our partnerships team directly.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-ink-primary">
                      {publisherPortalContent.sidebar.phoneLabel}
                    </p>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                      className="text-sm text-ink-muted hover:text-brand-accent transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-ink-primary">
                      {publisherPortalContent.sidebar.emailLabel}
                    </p>
                    <a
                      href={mailto}
                      className="text-sm text-ink-muted hover:text-brand-accent transition-colors break-all"
                    >
                      {publisherPortalContent.sidebar.email}
                    </a>
                  </div>
                </li>
              </ul>
              <Button href={mailto} variant="outline" size="sm" className="w-full sm:w-auto">
                Email partnerships team
              </Button>
            </div>
          </div>

          <div>
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold text-ink-primary mb-2">
                {copy.formHeading}
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">{copy.formDescription}</p>
            </div>
            <ContactForm
              defaultValues={{
                vertical: "publisher",
                message: copy.defaultMessage,
              }}
              submitLabel={
                intent === "login" ? "Request Portal Access" : "Submit Application"
              }
              successTitle={
                intent === "login" ? "Access request received" : "Application received"
              }
              successMessage="Our publisher partnerships team will follow up within one business day with next steps."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
