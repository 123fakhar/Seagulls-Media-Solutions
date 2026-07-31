export type VerticalConfig = {
  slug: string;
  name: string;
  shortDescription: string;
  href: string;
  icon: "car" | "heart-pulse" | "credit-card" | "wrench" | "graduation-cap";
  meta: {
    description: string;
  };
  hero: {
    headline: [string, string];
    gradientWord: string;
    subhead: string;
    accent: { primary: string; secondary: string };
  };
  stat: { value: number; suffix: string; label: string };
  whyVertical: {
    eyebrow: string;
    headline: string;
    body: string;
  };
  differentiators: { title: string; description: string }[];
  cta: {
    eyebrow: string;
    headline: string;
    description: string;
  };
};

export const verticals: VerticalConfig[] = [
  {
    slug: "auto-home-insurance",
    name: "Auto & Home Insurance",
    shortDescription: "High-intent policy shoppers ready to compare and bind",
    href: "/verticals/auto-home-insurance",
    icon: "car",
    meta: {
      description:
        "Acquire auto and home insurance customers at scale with Seagulls Media Solutions — intent-qualified traffic, geo-targeted routing, and compliance-first lead capture.",
    },
    hero: {
      headline: ["Insurance Buyers", "Ready to Bind"],
      gradientWord: "Bind",
      subhead:
        "Seagulls connects carriers and agencies to consumers actively comparing auto, home, and bundled policies — with TCPA-compliant capture and real-time geo-routing built in.",
      accent: { primary: "#0F2A54", secondary: "#C6A15B" },
    },
    stat: { value: 12, suffix: "M+", label: "Monthly Insurance Inquiries" },
    whyVertical: {
      eyebrow: "Why Insurance",
      headline: "Capture intent before competitors do",
      body: "Insurance shoppers research extensively before committing. Seagulls connects carriers and agencies to consumers actively comparing coverage — with full consent and compliance built in. Our decisioning engine routes every inquiry to the carrier or agency best positioned to bind the policy.",
    },
    differentiators: [
      {
        title: "Intent-Qualified Traffic",
        description:
          "Reach consumers mid-funnel who have declared interest in auto, home, or bundled policies.",
      },
      {
        title: "Geo-Targeted Distribution",
        description:
          "Route inquiries by state, carrier appetite, and licensing constraints in real time.",
      },
      {
        title: "Compliance-First Capture",
        description:
          "TCPA-compliant consent flows, call recording, and audit-ready lead documentation.",
      },
    ],
    cta: {
      eyebrow: "Scale Insurance Acquisition",
      headline: "Ready to grow your policyholder base?",
      description:
        "Partner with Seagulls Media Solutions to access high-intent insurance consumers across all 50 states.",
    },
  },
  {
    slug: "health-insurance",
    name: "Health Insurance",
    shortDescription: "ACA, Medicare, and supplemental health audiences",
    href: "/verticals/health-insurance",
    icon: "heart-pulse",
    meta: {
      description:
        "Reach ACA, Medicare, and supplemental health insurance consumers with Seagulls Media Solutions — enrollment-optimized funnels and licensed agent transfers.",
    },
    hero: {
      headline: ["Health Coverage", "Seekers"],
      gradientWord: "Seekers",
      subhead:
        "Seagulls delivers qualified health insurance consumers to brokers and carriers during enrollment windows and life-change moments — ACA, Medicare, and supplemental products.",
      accent: { primary: "#4A6B8A", secondary: "#C6A15B" },
    },
    stat: { value: 8, suffix: "M+", label: "Annual Health Insurance Leads" },
    whyVertical: {
      eyebrow: "Why Health Insurance",
      headline: "Reach consumers when coverage matters most",
      body: "Health insurance decisions are personal and time-sensitive. Seagulls delivers qualified consumers to brokers and carriers during OEP, AEP, and special enrollment periods — with product-level routing that matches each prospect to the right plan type.",
    },
    differentiators: [
      {
        title: "Enrollment Window Optimization",
        description:
          "Scale acquisition during OEP, AEP, and SEP with pre-built compliant funnels.",
      },
      {
        title: "Multi-Product Routing",
        description:
          "Segment ACA, Medicare Advantage, Medigap, and ancillary products dynamically.",
      },
      {
        title: "Licensed Agent Transfers",
        description:
          "Connect warm callers directly to licensed agents with full context transfer.",
      },
    ],
    cta: {
      eyebrow: "Grow Health Enrollment",
      headline: "Ready to reach health insurance consumers?",
      description:
        "Seagulls Media Solutions powers acquisition for brokers, carriers, and FMOs across every health product line.",
    },
  },
  {
    slug: "consumer-finance",
    name: "Consumer Finance",
    shortDescription: "Personal loans, credit, and financial products",
    href: "/verticals/consumer-finance",
    icon: "credit-card",
    meta: {
      description:
        "Drive consumer finance acquisition with Seagulls Media Solutions — personal loans, credit cards, and debt solutions with credit-tier segmentation and real-time pacing.",
    },
    hero: {
      headline: ["Finance Customers", "On Demand"],
      gradientWord: "Demand",
      subhead:
        "Seagulls matches lenders and fintech brands with consumers actively seeking personal loans, credit cards, debt consolidation, and mortgage refi — optimized by credit tier and capacity.",
      accent: { primary: "#0F2A54", secondary: "#C6A15B" },
    },
    stat: { value: 15, suffix: "M+", label: "Monthly Finance Inquiries" },
    whyVertical: {
      eyebrow: "Why Consumer Finance",
      headline: "Match the right product to every applicant",
      body: "Financial product buyers expect speed and transparency. Seagulls matches lenders and fintech brands with consumers actively seeking loans, cards, and debt solutions — routing each applicant to the product and lender best suited to their profile.",
    },
    differentiators: [
      {
        title: "Credit-Tier Segmentation",
        description:
          "Route applicants to appropriate products based on self-reported and enriched credit signals.",
      },
      {
        title: "Multi-Product Lenders",
        description:
          "Personal loans, debt consolidation, credit cards, and mortgage refi in one platform.",
      },
      {
        title: "Real-Time Pacing",
        description:
          "Cap volume by lender capacity, geo, and product availability throughout the day.",
      },
    ],
    cta: {
      eyebrow: "Scale Finance Acquisition",
      headline: "Ready to fund more loans and accounts?",
      description:
        "Connect with Seagulls to access high-intent finance consumers with precision targeting and transparent reporting.",
    },
  },
  {
    slug: "home-services",
    name: "Home Services",
    shortDescription: "HVAC, roofing, solar, and home improvement",
    href: "/verticals/home-services",
    icon: "wrench",
    meta: {
      description:
        "Generate home services leads with Seagulls Media Solutions — HVAC, roofing, solar, and home improvement with zip-level routing and pay-per-call flexibility.",
    },
    hero: {
      headline: ["Homeowners", "With Projects"],
      gradientWord: "Projects",
      subhead:
        "Seagulls connects home service providers to homeowners with verified project intent — HVAC, roofing, solar, windows, and more — routed by zip code and service category.",
      accent: { primary: "#C6A15B", secondary: "#0F2A54" },
    },
    stat: { value: 6, suffix: "M+", label: "Monthly Service Requests" },
    whyVertical: {
      eyebrow: "Why Home Services",
      headline: "Local leads with verified project intent",
      body: "Homeowners searching for contractors need trust and urgency. Seagulls connects service providers to homeowners with verified project intent and geographic precision — so your sales team talks to prospects ready to schedule, not tire-kickers.",
    },
    differentiators: [
      {
        title: "Project-Type Targeting",
        description:
          "Filter by service category — HVAC, roofing, solar, windows, and more.",
      },
      {
        title: "Local Market Focus",
        description:
          "Zip-level routing ensures providers receive leads in their service territories.",
      },
      {
        title: "Call & Form Flexibility",
        description:
          "Pay-per-call, pay-per-lead, or hybrid models matched to your sales process.",
      },
    ],
    cta: {
      eyebrow: "Fill Your Pipeline",
      headline: "Ready for more home service leads?",
      description:
        "Partner with Seagulls Media Solutions to grow your book of business across every home services category.",
    },
  },
  {
    slug: "education",
    name: "Education",
    shortDescription: "Degree programs, certifications, and online learning",
    href: "/verticals/education",
    icon: "graduation-cap",
    meta: {
      description:
        "Reach prospective students with Seagulls Media Solutions — degree programs, certifications, and online learning with program-level matching and compliance-ready consent.",
    },
    hero: {
      headline: ["Students Ready", "To Enroll"],
      gradientWord: "Enroll",
      subhead:
        "Seagulls helps schools and ed-tech platforms reach motivated learners across degree programs, certifications, and online learning — with program-level routing and DOE-aligned consent.",
      accent: { primary: "#14274A", secondary: "#C6A15B" },
    },
    stat: { value: 4, suffix: "M+", label: "Annual Education Inquiries" },
    whyVertical: {
      eyebrow: "Why Education",
      headline: "Connect with learners at the moment of decision",
      body: "Prospective students research programs across channels before enrolling. Seagulls helps schools and ed-tech platforms reach motivated learners at the right moment — routing inquiries by degree type, modality, and area of study automatically.",
    },
    differentiators: [
      {
        title: "Program-Level Matching",
        description:
          "Route inquiries by degree type, modality, and area of study automatically.",
      },
      {
        title: "Compliance-Ready Consent",
        description:
          "DOE-aligned disclosures and opt-in documentation for every inquiry.",
      },
      {
        title: "Multi-Channel Reach",
        description:
          "Search, social, native, and content syndication to reach diverse student demographics.",
      },
    ],
    cta: {
      eyebrow: "Grow Enrollment",
      headline: "Ready to reach prospective students?",
      description:
        "Seagulls Media Solutions powers student acquisition for universities, bootcamps, and online learning platforms nationwide.",
    },
  },
];

export function getVerticalBySlug(slug: string): VerticalConfig | undefined {
  return verticals.find((v) => v.slug === slug);
}

export const verticalSlugs = verticals.map((v) => v.slug);
