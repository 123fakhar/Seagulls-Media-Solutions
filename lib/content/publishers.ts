import { publisherApplyLink, publisherLoginLink } from "./portal-links";
import { verticals } from "./verticals";

export const publishersContent = {
  meta: {
    title: "For Publishers",
    description:
      "Join the Seagulls Media Solutions publisher network — monetize traffic across insurance, finance, home services, and education with advanced technology and competitive payouts.",
  },
  hero: {
    eyebrow: "Publishers · Affiliate Network",
    headline: ["Monetize Traffic", "With Seagulls"],
    gradientWord: "Seagulls",
    subhead:
      "Join the Seagulls publisher network and earn competitive payouts across high-intent verticals. Advanced tracking, transparent reporting, and dedicated partner support — built for affiliates who demand more.",
    primaryCta: {
      label: "Apply Now",
      href: publisherApplyLink.href,
      external: publisherApplyLink.external,
    },
    secondaryCta: {
      label: "Publisher Login",
      href: publisherLoginLink.href,
      external: publisherLoginLink.external,
    },
    accent: { primary: "#4A6B8A", secondary: "#C6A15B" },
  },
  verticals: {
    eyebrow: "Exclusive Access",
    headline: "Monetize across every major vertical",
    description:
      "Seagulls publishers gain access to exclusive offers across our core verticals — each with dedicated compliance support and optimized landing experiences.",
    chips: verticals.map((v) => ({ label: v.name, href: v.href })),
  },
  payoutModels: [
    {
      title: "Revenue Share",
      description:
        "Earn a percentage of the advertiser's payout on every conversion you drive. Ideal for partners with high-quality, converting traffic.",
      highlight: "Up to 80% rev share",
    },
    {
      title: "CPM",
      description:
        "Get paid per thousand impressions on display and native placements. Predictable earnings for publishers with strong reach.",
      highlight: "Premium CPM rates",
    },
    {
      title: "PPC / PPL",
      description:
        "Pay-per-click and pay-per-lead models with transparent rate cards. Scale volume with confidence knowing your rate upfront.",
      highlight: "Competitive rate cards",
    },
    {
      title: "Pay-Per-Call",
      description:
        "Earn for every qualified call transfer that meets duration and quality thresholds. Perfect for call-focused publishers.",
      highlight: "High call payouts",
    },
  ],
  channels: [
    { icon: "mail" as const, label: "Email" },
    { icon: "share-2" as const, label: "Social" },
    { icon: "layout" as const, label: "Native" },
    { icon: "search" as const, label: "Search" },
    { icon: "smartphone" as const, label: "Mobile" },
    { icon: "phone" as const, label: "Calls" },
    { icon: "message-square" as const, label: "SMS" },
  ],
  technology: [
    {
      title: "Custom APIs",
      description:
        "Programmatic access to offers, reporting, and lead delivery via RESTful APIs with full documentation.",
    },
    {
      title: "SubID Reporting",
      description:
        "Granular subID tracking down to placement level — know exactly what's converting and optimize in real time.",
    },
    {
      title: "Dynamic Pixels",
      description:
        "Server-side and client-side pixel firing with custom event mapping for accurate attribution.",
    },
    {
      title: "Call Tracking",
      description:
        "Dedicated DIDs, IVR integration, and call duration reporting for pay-per-call campaigns.",
    },
  ],
  compliance: {
    eyebrow: "Publisher Compliance",
    headline: "Quality traffic, protected partnerships",
    description:
      "Seagulls maintains strict publisher quality standards to protect advertiser relationships and ensure long-term partnership success.",
    items: [
      {
        title: "Traffic Quality Scoring",
        description:
          "Continuous monitoring of conversion rates, complaint ratios, and compliance adherence.",
      },
      {
        title: "Prohibited Practices",
        description:
          "Clear guidelines on incentivized traffic, brand bidding, and consent requirements.",
      },
      {
        title: "Dedicated Partner Managers",
        description:
          "Every approved publisher gets a dedicated contact for optimization and support.",
      },
      {
        title: "Timely Payouts",
        description:
          "Net-15 and Net-30 payment terms with transparent invoicing and reporting.",
      },
    ],
  },
  cta: {
    eyebrow: "Join the Network",
    headline: "Ready to maximize your earnings?",
    description:
      "Apply to the Seagulls publisher network today. Approval typically within 48 hours for qualified partners.",
    primaryCta: {
      label: "Apply Now",
      href: publisherApplyLink.href,
      external: publisherApplyLink.external,
    },
    secondaryCta: { label: "Request Info", href: "/contact?type=publisher" },
  },
} as const;
