import type { MetadataRoute } from "next";
import { verticals } from "@/lib/content/verticals";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  const staticRoutes = [
    "",
    "/customer-acquisition",
    "/data-solutions",
    "/publishers",
    "/publisher-portal",
    "/about",
    "/contact",
    "/careers",
    "/insights",
    "/privacy-policy",
    "/terms",
    "/code-of-conduct",
    "/faq",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...verticals.map((v) => ({
      url: `${base}${v.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
