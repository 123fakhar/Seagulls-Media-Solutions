export const dataSolutionsContent = {
  meta: {
    title: "Data Solutions",
    description:
      "Understand your audience with Seagulls Media Solutions — data enrichment, identity resolution, and real-time activity signals powering smarter acquisition decisions.",
  },
  hero: {
    eyebrow: "Solutions · Data",
    headline: ["Understand Your", "Audience"],
    gradientWord: "Audience",
    subhead:
      "Seagulls transforms raw consumer signals into actionable intelligence. Our data platform enriches, resolves, and activates audience insights in real time — so every marketing dollar works harder.",
    primaryCta: { label: "Request Info", href: "/contact?type=advertiser" },
    secondaryCta: { label: "Customer Acquisition", href: "/customer-acquisition" },
    accent: { primary: "#0F2A54", secondary: "#C6A15B" },
  },
  capabilities: {
    eyebrow: "Capabilities",
    headline: "Data that drives decisions",
    description:
      "Three interconnected capabilities form the Seagulls data layer — each designed to improve targeting precision, reduce wasted spend, and unlock new audience segments.",
    items: [
      {
        icon: "database" as const,
        title: "Data Enrichment",
        description:
          "Append demographic, financial, and behavioral attributes to your first-party data. Fill gaps in your CRM and build richer audience profiles for precision targeting.",
      },
      {
        icon: "fingerprint" as const,
        title: "Identity Resolution",
        description:
          "Connect fragmented consumer touchpoints across devices and channels into unified profiles. Resolve anonymous traffic to known audiences with our proprietary identity graph.",
      },
      {
        icon: "activity" as const,
        title: "Real-Time Activity Signals",
        description:
          "Ingest and act on live consumer behavior — search queries, site visits, form starts, and life-event triggers — to reach prospects at the moment of highest intent.",
      },
    ],
  },
  stats: [
    { value: 60, suffix: "B+", label: "Signals Processed Monthly" },
    { value: 100, suffix: "M+", label: "Consumer Profiles in Graph" },
    { value: 200, suffix: "+", label: "Data Attributes Available" },
    { value: 50, suffix: "ms", label: "Average Decision Latency" },
  ],
  valueProp: {
    eyebrow: "The Data Advantage",
    headline: "From signals to outcomes in milliseconds",
    body: "Most platforms batch-process data overnight. Seagulls evaluates billions of signals in real time — enriching profiles, resolving identities, and triggering acquisition actions before intent fades. The result: higher conversion rates, lower CPAs, and audiences your competitors can't reach.",
    bullets: [
      "Proprietary identity graph spanning 100M+ U.S. consumers",
      "Real-time API integration with your existing MarTech stack",
      "Privacy-compliant data handling with full opt-out respect",
      "Custom model training on your conversion data for continuous improvement",
    ],
  },
  compliance: {
    eyebrow: "Data Privacy & Governance",
    headline: "Responsible data, by design",
    description:
      "Seagulls Media Solutions adheres to the highest standards of data privacy and governance — ensuring your audience intelligence is powerful, compliant, and ethically sourced.",
    items: [
      {
        title: "Privacy-First Architecture",
        description:
          "All data processing respects consumer opt-outs, CCPA/CPRA requirements, and industry self-regulatory guidelines.",
      },
      {
        title: "Consent-Aware Enrichment",
        description:
          "Identity resolution and enrichment only operate on consented, permissioned data sources.",
      },
      {
        title: "Data Governance",
        description:
          "Role-based access controls, audit logging, and data retention policies enforced across the platform.",
      },
      {
        title: "Third-Party Audits",
        description:
          "Regular independent audits of data sourcing, handling practices, and compliance posture.",
      },
    ],
  },
  cta: {
    eyebrow: "Unlock Your Data",
    headline: "Ready to understand your audience?",
    description:
      "Connect with the Seagulls data team to explore enrichment, identity resolution, and real-time signal activation for your brand.",
    primaryCta: { label: "Request Info", href: "/contact?type=advertiser" },
    secondaryCta: { label: "View Acquisition Channels", href: "/customer-acquisition" },
  },
} as const;
