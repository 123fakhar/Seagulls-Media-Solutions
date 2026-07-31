import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VerticalPageTemplate } from "@/components/content/VerticalPageTemplate";
import {
  getVerticalBySlug,
  verticalSlugs,
} from "@/lib/content/verticals";
import { buildCanonical } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return verticalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);
  if (!vertical) return {};

  const path = `/verticals/${slug}`;

  return {
    title: vertical.name,
    description: vertical.meta.description,
    alternates: { canonical: buildCanonical(path) },
    openGraph: {
      title: `${vertical.name} | Seagulls Media Solutions`,
      description: vertical.meta.description,
      url: buildCanonical(path),
    },
  };
}

export default async function VerticalPage({ params }: PageProps) {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);

  if (!vertical) notFound();

  return <VerticalPageTemplate vertical={vertical} />;
}
