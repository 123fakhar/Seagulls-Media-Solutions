"use client";

import Link from "next/link";
import { Globe, Radio, Share2 } from "lucide-react";
import { siteConfig } from "@/lib/content/site";
import { footerNav, socialLinks } from "@/lib/content/navigation";
import { Logo } from "@/components/layout/Logo";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case "LinkedIn":
      return <Share2 className="h-4 w-4" aria-hidden="true" />;
    case "YouTube":
      return <Radio className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

type FooterColumnProps = {
  title: string;
  links: readonly { label: string; href: string; external?: boolean }[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink-primary mb-4">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <AnimatedLink href={link.href} external={link.external}>
              {link.label}
            </AnimatedLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="border-t border-line-hairline bg-bg-surface">
      <div className="container-wide section-padding pb-8">
        {/* Top section: blurb + newsletter */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] pb-12 border-b border-line-hairline">
          <div>
            <Logo className="mb-5" />
            <p className="text-sm text-ink-muted leading-relaxed max-w-md">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-line-hairline text-ink-muted hover:text-brand-accent hover:border-brand-accent/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-primary mb-2">
              Stay in the loop
            </h3>
            <p className="text-sm text-ink-muted mb-4">
              Industry insights and product updates from Seagulls Media Solutions.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4 border-b border-line-hairline">
          <FooterColumn title="About" links={footerNav.about} />
          <FooterColumn title="Logins" links={footerNav.logins} />
          <FooterColumn title="Legal" links={footerNav.legal} />
          <FooterColumn title="Contact" links={footerNav.contact} />
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-muted max-w-xl">
            Seagulls™ and Seagulls Media Solutions™ are trademarks of Seagulls
            Media Solutions. All other trademarks are property of their
            respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
