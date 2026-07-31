import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/content/LegalPageTemplate";
import { termsContent } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: termsContent.meta.title,
  description: termsContent.meta.description,
};

export default function TermsPage() {
  return <LegalPageTemplate content={termsContent} />;
}
