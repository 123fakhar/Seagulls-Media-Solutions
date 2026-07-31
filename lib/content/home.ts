export const homeContent = {
  hero: {
    eyebrow: "Performance Marketing Platform",
    headline: ["Own Your", "Outcome"],
    gradientWord: "Outcome",
    subhead:
      "Seagulls Media Solutions connects brands to high-intent consumers and empowers publishers with proprietary data, media, and real-time decisioning — across every major vertical.",
    primaryCta: { label: "Request Info", href: "/contact" },
    secondaryCta: { label: "For Publishers", href: "/publishers" },
  },
  verticals: {
    eyebrow: "Our Core Verticals",
    headline: "Where performance meets precision",
    description:
      "Seagulls operates across the highest-intent consumer categories — delivering measurable outcomes for advertisers and sustainable revenue for publishers.",
  },
  difference: {
    eyebrow: "The Difference",
    headline: "Built for outcomes, not impressions",
    body: "Most networks optimize for volume. Seagulls optimizes for what happens after the click — binding policies, funded loans, enrolled students, and booked service calls. Our proprietary decisioning engine evaluates every signal in milliseconds to match the right consumer with the right brand at the right price.",
    bullets: [
      "Real-time bid optimization across 60B+ monthly signals",
      "Proprietary identity graph spanning 100M+ consumers",
      "End-to-end compliance monitoring and audit trails",
      "Dedicated vertical teams with deep category expertise",
    ],
  },
  pillars: {
    eyebrow: "Our Formula",
    headline: "Three pillars of performance",
    items: [
      {
        icon: "brain" as const,
        title: "Intelligence",
        description:
          "Proprietary data assets and machine-learning models that predict conversion probability before you pay for a click.",
      },
      {
        icon: "layers" as const,
        title: "Infrastructure",
        description:
          "Enterprise-grade routing, pacing, and reporting APIs built for brands that operate at national scale.",
      },
      {
        icon: "zap" as const,
        title: "Execution",
        description:
          "Vertical-specialist teams who understand your KPIs — CPA, CPL, CPCall — and optimize toward them daily.",
      },
    ],
  },
  stats: [
    { value: 60, suffix: "B+", label: "Signals Processed Monthly" },
    { value: 100, suffix: "M+", label: "Consumers in Network" },
    { value: 500, suffix: "+", label: "Brand & Publisher Partners" },
    { value: 15, suffix: "+", label: "Years of Performance Expertise" },
  ],
  testimonials: {
    eyebrow: "What Partners Say",
    headline: "Results that speak for themselves",
  },
  cta: {
    eyebrow: "Ready to Scale?",
    headline: "Let's build your acquisition engine",
    description:
      "Whether you're a brand looking for qualified consumers or a publisher ready to monetize traffic — Seagulls Media Solutions has the technology and team to deliver.",
    primaryCta: { label: "Request Info", href: "/contact" },
    secondaryCta: { label: "Apply as Publisher", href: "/publishers" },
  },
} as const;
