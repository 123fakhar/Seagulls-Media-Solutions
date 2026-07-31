import type { Metadata } from "next";
import { Suspense } from "react";
import InsightsPage from "./InsightsClient";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "News, press releases, events, and industry perspectives from Seagulls Media Solutions.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="section-padding container-site text-ink-muted">Loading…</div>}>
      <InsightsPage />
    </Suspense>
  );
}
