import type { Metadata } from "next";
import { publishersContent } from "@/lib/content/publishers";

export const metadata: Metadata = {
  title: publishersContent.meta.title,
  description: publishersContent.meta.description,
};

export default function PublishersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
