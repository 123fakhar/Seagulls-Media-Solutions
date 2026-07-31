import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/content/LegalPageTemplate";
import { privacyPolicyContent } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: privacyPolicyContent.meta.title,
  description: privacyPolicyContent.meta.description,
};

export default function PrivacyPolicyPage() {
  return <LegalPageTemplate content={privacyPolicyContent} />;
}
