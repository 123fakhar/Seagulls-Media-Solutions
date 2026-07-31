export const customerAcquisitionContent = {
  meta: {
    title: "Customer Acquisition",
    description:
      "Scale customer acquisition with Seagulls Media Solutions — performance clicks, live call transfers, and consent-based lead capture across every major vertical.",
  },
  hero: {
    eyebrow: "Solutions · Customer Acquisition",
    headline: ["Acquire Customers", "At Scale"],
    gradientWord: "Scale",
    subhead:
      "Seagulls connects your brand to high-intent consumers through three proven acquisition channels — performance clicks, live call transfers, and consent-based digital inquiries — optimized by real-time decisioning.",
    primaryCta: { label: "Request Info", href: "/contact?type=advertiser" },
    secondaryCta: { label: "View Data Solutions", href: "/data-solutions" },
    accent: { primary: "#0F2A54", secondary: "#C6A15B" },
  },
  products: {
    eyebrow: "Acquisition Channels",
    headline: "Three ways to grow your customer base",
    description:
      "Every channel is built for measurable outcomes — not vanity metrics. Choose the format that matches your sales process, or combine all three for full-funnel coverage.",
    items: [
      {
        icon: "mouse-pointer-click" as const,
        title: "Performance Clicks",
        description:
          "Drive high-intent consumers directly to your landing pages through optimized media placements. Pay only for qualified click-throughs with full subID tracking and conversion attribution.",
      },
      {
        icon: "phone-call" as const,
        title: "Live Call Transfers",
        description:
          "Connect warm, pre-qualified callers to your sales team in real time. IVR screening, geo-routing, and call recording ensure every transfer meets your quality standards.",
      },
      {
        icon: "form-input" as const,
        title: "ConsentFlow Inquiries",
        description:
          "Multi-step, TCPA-compliant lead capture forms that collect verified consumer intent data. Full consent documentation and real-time delivery to your CRM or call center.",
      },
    ],
  },
  stats: [
    { value: 100, suffix: "M+", label: "Monthly Consumers Reached" },
    { value: 2, suffix: "M+", label: "Calls Transferred Monthly" },
    { value: 5, suffix: "M+", label: "Digital Inquiries Delivered" },
    { value: 98, suffix: "%", label: "Lead Delivery Uptime" },
  ],
  valueProp: {
    eyebrow: "Why Seagulls",
    headline: "Acquisition built for performance marketers",
    body: "Generic traffic vendors sell volume. Seagulls sells outcomes. Our decisioning engine evaluates intent signals, historical conversion data, and real-time capacity to ensure every click, call, and inquiry has the highest probability of converting — before you pay for it.",
    bullets: [
      "Real-time bid optimization across all three channel types",
      "Vertical-specific compliance frameworks built into every funnel",
      "Transparent reporting with subID, pixel, and postback integration",
      "Dedicated account teams with deep category expertise",
    ],
  },
  compliance: {
    eyebrow: "Compliance & Quality",
    headline: "Trust is non-negotiable",
    description:
      "Seagulls Media Solutions operates with enterprise-grade compliance at every layer — from consumer consent capture to call recording, lead validation, and ongoing monitoring.",
    items: [
      {
        title: "Consent Management",
        description:
          "TCPA, CAN-SPAM, and state-level opt-in requirements enforced at capture with audit-ready documentation.",
      },
      {
        title: "Lead Validation",
        description:
          "Real-time deduplication, phone verification, and fraud detection before delivery to your systems.",
      },
      {
        title: "Compliance Monitoring",
        description:
          "Dedicated legal and compliance team with continuous funnel auditing and publisher quality scoring.",
      },
      {
        title: "Call Recording & QA",
        description:
          "Full call recording, IVR compliance checks, and quality assurance on every transferred call.",
      },
    ],
  },
  cta: {
    eyebrow: "Start Acquiring",
    headline: "Ready to scale your customer acquisition?",
    description:
      "Tell us about your vertical, KPIs, and volume goals — the Seagulls team will build a custom acquisition strategy within 48 hours.",
    primaryCta: { label: "Request Info", href: "/contact?type=advertiser" },
    secondaryCta: { label: "Explore Verticals", href: "/#verticals" },
  },
} as const;
