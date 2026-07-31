import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/content/LegalPageTemplate";
import { codeOfConductContent } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: codeOfConductContent.meta.title,
  description: codeOfConductContent.meta.description,
};

export default function CodeOfConductPage() {
  return <LegalPageTemplate content={codeOfConductContent} />;
}
