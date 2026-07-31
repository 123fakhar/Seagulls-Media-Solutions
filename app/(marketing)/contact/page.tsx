import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { contactContent } from "@/lib/content/contact";
import { siteConfig } from "@/lib/content/site";

export const metadata: Metadata = {
  title: contactContent.meta.title,
  description: contactContent.meta.description,
};

function AbstractMapGraphic() {
  return (
    <div
      className="relative h-48 rounded-xl border border-line-hairline overflow-hidden bg-bg-surface-alt"
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(15,42,84,0.25)_0%,transparent_70%)]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 192">
        {[...Array(8)].map((_, i) =>
          [...Array(12)].map((_, j) => (
            <circle
              key={`${i}-${j}`}
              cx={j * 34 + 17}
              cy={i * 24 + 12}
              r="1.5"
              fill="rgba(255,255,255,0.08)"
            />
          )),
        )}
        <circle cx="200" cy="96" r="40" fill="none" stroke="#0F2A54" strokeWidth="1" opacity="0.4" />
        <circle cx="200" cy="96" r="8" fill="#C6A15B" opacity="0.8" />
        <line x1="200" y1="96" x2="280" y2="60" stroke="#C6A15B" strokeWidth="0.5" opacity="0.3" />
        <line x1="200" y1="96" x2="120" y2="130" stroke="#0F2A54" strokeWidth="0.5" opacity="0.3" />
      </svg>
    </div>
  );
}

export default function ContactPage() {
  return (
    <section className="section-padding min-h-[calc(100vh-4.5rem)]">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left: copy + info */}
          <div>
            <p className="text-eyebrow mb-3">{contactContent.hero.eyebrow}</p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink-primary mb-4">
              {contactContent.hero.headline}
            </h1>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed mb-8">
              {contactContent.hero.subhead}
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-ink-primary">Phone</p>
                  <a href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`} className="text-sm text-ink-muted hover:text-brand-accent transition-colors">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </li>
              {siteConfig.contact.emails.map((entry) => (
                <li key={entry.email} className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-ink-primary">{entry.label}</p>
                    <a href={`mailto:${entry.email}`} className="text-sm text-ink-muted hover:text-brand-accent transition-colors break-all">
                      {entry.email}
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <AbstractMapGraphic />
          </div>

          {/* Right: form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
