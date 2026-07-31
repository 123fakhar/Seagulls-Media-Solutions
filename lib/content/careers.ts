import { careersPortalLink } from "./portal-links";

export type JobListing = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Remote" | "Hybrid";
  description: string;
};

export const careersContent = {
  meta: {
    title: "Careers",
    description:
      "Join Seagulls Media Solutions — build the future of performance marketing with a team that values transparency, innovation, and measurable impact.",
  },
  hero: {
    eyebrow: "Company · Careers",
    headline: ["Build What", "Performs"],
    gradientWord: "Performs",
    subhead:
      "Seagulls Media Solutions is growing. We're looking for people who thrive in data-driven environments, care about outcomes, and want to shape the future of customer acquisition.",
    primaryCta: {
      label: "View Open Roles",
      href: careersPortalLink.href,
      external: careersPortalLink.external,
    },
    accent: { primary: "#14274A", secondary: "#C6A15B" },
  },
  culture: {
    eyebrow: "Life at Seagulls",
    headline: "A team built on performance and integrity",
    body: "At Seagulls, we move fast, measure everything, and celebrate wins together. Our culture is defined by transparency, continuous learning, and a shared commitment to delivering real results for our partners — without cutting corners on compliance or quality.",
    values: [
      "Data-informed decisions at every level",
      "Remote-friendly with Austin HQ anchor",
      "Competitive compensation and benefits",
      "Professional development budget",
      "No-meeting Wednesdays",
    ],
  },
  externalBoard: {
    label: careersPortalLink.external
      ? "Browse all openings on our careers portal"
      : "Jump to open roles below",
    href: careersPortalLink.href,
    external: careersPortalLink.external,
  },
  jobs: [
    {
      id: "sr-pm-insurance",
      title: "Senior Performance Manager — Insurance",
      department: "Account Management",
      location: "Austin, TX · Hybrid",
      type: "Hybrid" as const,
      description:
        "Lead acquisition strategy and optimization for insurance advertiser accounts. Manage pacing, compliance, and CPA targets across auto, home, and health verticals.",
    },
    {
      id: "data-engineer",
      title: "Data Engineer",
      department: "Engineering",
      location: "Remote · US",
      type: "Remote" as const,
      description:
        "Build and maintain real-time data pipelines processing billions of signals monthly. Work with our identity graph, enrichment APIs, and decisioning engine.",
    },
    {
      id: "publisher-dev",
      title: "Publisher Development Manager",
      department: "Partnerships",
      location: "Austin, TX · Hybrid",
      type: "Hybrid" as const,
      description:
        "Recruit, onboard, and optimize publisher and affiliate partners. Drive network growth while maintaining traffic quality and compliance standards.",
    },
    {
      id: "compliance-analyst",
      title: "Compliance Analyst",
      department: "Legal & Compliance",
      location: "Austin, TX",
      type: "Full-time" as const,
      description:
        "Monitor funnel compliance across verticals, audit publisher traffic, and maintain TCPA, CAN-SPAM, and state-level regulatory adherence.",
    },
    {
      id: "frontend-engineer",
      title: "Frontend Engineer",
      department: "Engineering",
      location: "Remote · US",
      type: "Remote" as const,
      description:
        "Build consumer-facing landing experiences and internal tools. React, TypeScript, and performance optimization expertise required.",
    },
  ] satisfies JobListing[],
  cta: {
    eyebrow: "Don't see your role?",
    headline: "We're always looking for exceptional talent",
    description:
      "Send us your resume and tell us how you'd contribute to the Seagulls mission.",
    primaryCta: { label: "Get in Touch", href: "/contact?type=careers" },
  },
} as const;