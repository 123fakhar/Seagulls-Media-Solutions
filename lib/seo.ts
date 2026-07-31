import { siteConfig } from "@/lib/content/site";

/** Canonical site URL — override with NEXT_PUBLIC_SITE_URL on Vercel/preview. */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return fromEnv ?? siteConfig.url;
}

export function buildCanonical(path = ""): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url,
    logo: `${url}${siteConfig.logo.src}`,
    description: siteConfig.description,
    contactPoint: siteConfig.contact.emails.map((entry) => ({
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      email: entry.email,
      contactType: entry.label,
    })),
  };
}

export function websiteJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url,
    },
  };
}
