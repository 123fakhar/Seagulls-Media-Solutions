export type ArticleCategory = "press" | "events" | "featured" | "insights";

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  tag: string;
  date: string;
  gradient: [string, string];
};

export const articles: Article[] = [
  {
    id: "1",
    title: "Seagulls Media Solutions Processes 60 Billion Signals Monthly",
    excerpt:
      "Company milestone reflects growing scale of proprietary data platform and real-time decisioning capabilities.",
    category: "press",
    tag: "Press Release",
    date: "2026-03-15",
    gradient: ["#0F2A54", "#C6A15B"],
  },
  {
    id: "2",
    title: "The Future of Performance Marketing in Insurance",
    excerpt:
      "How real-time decisioning and compliance-first capture are reshaping insurance customer acquisition.",
    category: "featured",
    tag: "Featured",
    date: "2026-02-28",
    gradient: ["#0F2A54", "#4A6B8A"],
  },
  {
    id: "3",
    title: "Seagulls to Sponsor LeadsCon 2026",
    excerpt:
      "Join the Seagulls team at LeadsCon in Las Vegas — booth demos, speaking sessions, and partner meetups.",
    category: "events",
    tag: "Event",
    date: "2026-04-10",
    gradient: ["#C6A15B", "#0F2A54"],
  },
  {
    id: "4",
    title: "Publisher Network Surpasses 500 Active Partners",
    excerpt:
      "Growth driven by transparent reporting, competitive payouts, and dedicated partner support.",
    category: "press",
    tag: "Press Release",
    date: "2026-01-20",
    gradient: ["#4A6B8A", "#0F2A54"],
  },
  {
    id: "5",
    title: "Identity Resolution: The Missing Layer in Acquisition",
    excerpt:
      "Why connecting fragmented consumer touchpoints is the key to lower CPAs and higher LTV.",
    category: "insights",
    tag: "Insights",
    date: "2026-02-10",
    gradient: ["#0F2A54", "#C6A15B"],
  },
  {
    id: "6",
    title: "Webinar: Maximizing Publisher Earnings in Q2",
    excerpt:
      "Live session covering payout optimization, traffic quality, and new vertical launches for affiliate partners.",
    category: "events",
    tag: "Webinar",
    date: "2026-04-22",
    gradient: ["#C6A15B", "#4A6B8A"],
  },
  {
    id: "7",
    title: "Seagulls Expands into Education Vertical",
    excerpt:
      "New program-level routing and DOE-aligned consent flows now available for schools and ed-tech platforms.",
    category: "press",
    tag: "Press Release",
    date: "2025-12-05",
    gradient: ["#14274A", "#C6A15B"],
  },
  {
    id: "8",
    title: "5 Metrics Every Performance Marketer Should Track",
    excerpt:
      "Beyond CPA — the KPIs that actually predict campaign profitability and scale potential.",
    category: "featured",
    tag: "Featured",
    date: "2026-01-30",
    gradient: ["#0F2A54", "#4A6B8A"],
  },
  {
    id: "9",
    title: "Affiliate Summit West 2026 — Meet Seagulls",
    excerpt:
      "Schedule a meeting with our partnerships team at Affiliate Summit West in Las Vegas.",
    category: "events",
    tag: "Event",
    date: "2026-05-18",
    gradient: ["#4A6B8A", "#C6A15B"],
  },
];

export const insightFilters = [
  { id: "all", label: "All" },
  { id: "press", label: "Press Releases" },
  { id: "events", label: "Events" },
  { id: "featured", label: "Featured" },
] as const;

export type InsightFilterId = (typeof insightFilters)[number]["id"];

export function filterArticles(
  filter: InsightFilterId,
  limit?: number,
): Article[] {
  const filtered =
    filter === "all"
      ? articles
      : articles.filter((a) => a.category === filter);
  return limit ? filtered.slice(0, limit) : filtered;
}
