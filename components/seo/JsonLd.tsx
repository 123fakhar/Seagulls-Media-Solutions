import {
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

export function JsonLd() {
  const schemas = [organizationJsonLd(), websiteJsonLd()];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
