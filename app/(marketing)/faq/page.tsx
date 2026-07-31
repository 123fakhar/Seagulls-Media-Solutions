import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/content/LegalPageTemplate";
import { faqContent } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: faqContent.meta.title,
  description: faqContent.meta.description,
};

export default function FAQPage() {
  return <LegalPageTemplate content={faqContent} />;
}
