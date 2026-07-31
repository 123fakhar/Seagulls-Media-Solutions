export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type LegalPageContent = {
  meta: {
    title: string;
    description: string;
  };
  title: string;
  lastUpdated: string;
  intro?: string;
  sections: LegalSection[];
};

export const privacyPolicyContent: LegalPageContent = {
  meta: {
    title: "Privacy Policy",
    description:
      "Seagulls Media Solutions privacy policy — how we collect, use, and protect personal information.",
  },
  title: "Privacy Policy",
  lastUpdated: "March 1, 2026",
  intro:
    "Seagulls Media Solutions (\"Seagulls,\" \"we,\" \"us,\" or \"our\") is committed to protecting the privacy of consumers, business partners, and website visitors. This Privacy Policy describes how we collect, use, disclose, and safeguard information when you visit seagullsmediasolutions.com, use our services, or interact with our advertising and publisher network.",
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "We collect information you provide directly, such as name, email address, phone number, company name, and inquiry details when you submit forms on our website or partner with us as an advertiser or publisher.",
        "We automatically collect certain technical information when you visit our website, including IP address, browser type, device identifiers, pages viewed, referring URLs, and interaction data collected through cookies and similar technologies.",
        "Through our performance marketing services, we may process consumer inquiry data submitted via partner landing pages and consent-based forms, including contact information and product interest signals, in accordance with applicable consent requirements.",
      ],
    },
    {
      id: "how-we-use-information",
      title: "How We Use Information",
      paragraphs: [
        "We use collected information to operate and improve our website, respond to inquiries, manage advertiser and publisher relationships, deliver and optimize marketing services, and comply with legal obligations.",
        "We use technical and behavioral data to analyze website performance, prevent fraud, enforce our terms, and improve user experience.",
        "We do not sell personal information to third parties for monetary consideration. We may share information with service providers, advertising partners, and affiliates as described in this policy and as permitted by law.",
      ],
    },
    {
      id: "cookies-and-tracking",
      title: "Cookies & Tracking Technologies",
      paragraphs: [
        "We use cookies, pixels, web beacons, and similar technologies to recognize browsers, measure campaign performance, and deliver relevant content. You may control cookie preferences through your browser settings.",
        "We honor Global Privacy Control (GPC) signals and applicable opt-out mechanisms where required by law. For more information about interest-based advertising opt-outs, visit the Digital Advertising Alliance or Network Advertising Initiative opt-out pages.",
      ],
    },
    {
      id: "data-sharing",
      title: "Information Sharing",
      paragraphs: [
        "We may share information with trusted third-party service providers who assist with hosting, analytics, payment processing, compliance monitoring, and customer support, subject to contractual confidentiality obligations.",
        "We may disclose information when required by law, regulation, legal process, or governmental request, or when we believe disclosure is necessary to protect our rights, safety, or the rights and safety of others.",
        "In the event of a merger, acquisition, or sale of assets, personal information may be transferred as part of that transaction, subject to continued protection consistent with this policy.",
      ],
    },
    {
      id: "your-rights",
      title: "Your Privacy Rights",
      paragraphs: [
        "Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal information, as well as the right to opt out of certain processing activities including targeted advertising.",
        "California residents may exercise rights under the CCPA/CPRA by contacting us at privacy@seagullsmediasolutions.com. We will verify requests in accordance with applicable law before responding.",
        "We will not discriminate against you for exercising your privacy rights.",
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention & Security",
      paragraphs: [
        "We retain personal information for as long as necessary to fulfill the purposes described in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.",
        "We implement administrative, technical, and physical safeguards designed to protect personal information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      id: "children",
      title: "Children's Privacy",
      paragraphs: [
        "Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.",
      ],
    },
    {
      id: "contact-privacy",
      title: "Contact Us",
      paragraphs: [
        "For privacy-related inquiries or to exercise your rights, contact Seagulls Media Solutions at privacy@seagullsmediasolutions.com or 1200 Innovation Drive, Suite 400, Austin, TX 78701.",
        "We may update this Privacy Policy periodically. Material changes will be posted on this page with an updated effective date.",
      ],
    },
  ],
};

export const termsContent: LegalPageContent = {
  meta: {
    title: "Terms of Service",
    description:
      "Terms of Service governing use of Seagulls Media Solutions website and services.",
  },
  title: "Terms of Service",
  lastUpdated: "March 1, 2026",
  intro:
    "These Terms of Service (\"Terms\") govern your access to and use of the Seagulls Media Solutions website and related services. By accessing or using our services, you agree to be bound by these Terms.",
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      paragraphs: [
        "By accessing seagullsmediasolutions.com or using any Seagulls Media Solutions service, you acknowledge that you have read, understood, and agree to these Terms and our Privacy Policy.",
        "If you are entering into these Terms on behalf of a company or organization, you represent that you have authority to bind that entity.",
      ],
    },
    {
      id: "services",
      title: "Description of Services",
      paragraphs: [
        "Seagulls Media Solutions provides performance marketing, customer acquisition, data solutions, and publisher network services connecting advertisers with consumers and distribution partners.",
        "Specific service terms, pricing, delivery standards, and compliance requirements for advertisers and publishers are governed by separate insertion orders, partner agreements, or master service agreements.",
      ],
    },
    {
      id: "use-restrictions",
      title: "Acceptable Use",
      paragraphs: [
        "You agree not to use our services for any unlawful purpose, to transmit misleading or fraudulent content, to violate any applicable advertising regulations, or to infringe the rights of others.",
        "Publishers and affiliates must comply with all Seagulls publisher guidelines, including prohibitions on incentivized traffic, brand bidding, and non-consented data collection.",
        "We reserve the right to suspend or terminate access to any user or partner who violates these Terms or applicable law.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      paragraphs: [
        "All content, trademarks, logos, software, and materials on seagullsmediasolutions.com are owned by or licensed to Seagulls Media Solutions and are protected by intellectual property laws.",
        "You may not reproduce, distribute, modify, or create derivative works from our content without prior written consent.",
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers",
      paragraphs: [
        "Our website and services are provided \"as is\" and \"as available\" without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement.",
        "We do not guarantee specific results from use of our marketing services. Performance metrics vary based on vertical, targeting, creative, and market conditions.",
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      paragraphs: [
        "To the maximum extent permitted by law, Seagulls Media Solutions shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services.",
        "Our total liability for any claim arising from these Terms or our services shall not exceed the amounts paid by you to Seagulls in the twelve months preceding the claim.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law & Disputes",
      paragraphs: [
        "These Terms are governed by the laws of the State of Texas, without regard to conflict of law principles.",
        "Any disputes arising from these Terms shall be resolved through binding arbitration in Austin, Texas, except that either party may seek injunctive relief in a court of competent jurisdiction.",
      ],
    },
    {
      id: "contact-terms",
      title: "Contact",
      paragraphs: [
        "Questions about these Terms may be directed to legal@seagullsmediasolutions.com or Seagulls Media Solutions, 1200 Innovation Drive, Suite 400, Austin, TX 78701.",
      ],
    },
  ],
};

export const codeOfConductContent: LegalPageContent = {
  meta: {
    title: "Code of Conduct",
    description:
      "Seagulls Media Solutions Code of Conduct — ethical standards for employees, partners, and business practices.",
  },
  title: "Code of Conduct",
  lastUpdated: "March 1, 2026",
  intro:
    "Seagulls Media Solutions is committed to conducting business with integrity, transparency, and respect for all stakeholders. This Code of Conduct applies to all employees, contractors, advertisers, publishers, and partners in the Seagulls network.",
  sections: [
    {
      id: "integrity",
      title: "Integrity & Honesty",
      paragraphs: [
        "We conduct all business dealings honestly and transparently. Misrepresentation of services, falsification of data, or deceptive marketing practices are strictly prohibited.",
        "All performance metrics, reporting, and communications with partners must accurately reflect actual results.",
      ],
    },
    {
      id: "compliance",
      title: "Regulatory Compliance",
      paragraphs: [
        "All Seagulls activities must comply with applicable federal, state, and local laws, including TCPA, CAN-SPAM, CCPA/CPRA, state insurance regulations, and industry-specific advertising standards.",
        "Partners must maintain compliant consent capture mechanisms and honor consumer opt-out requests promptly.",
      ],
    },
    {
      id: "consumer-protection",
      title: "Consumer Protection",
      paragraphs: [
        "We prioritize consumer trust. Marketing materials must be clear, accurate, and not misleading. Consumer data must be collected with appropriate consent and used only for disclosed purposes.",
        "We prohibit predatory targeting of vulnerable populations and require additional review for campaigns affecting sensitive consumer groups.",
      ],
    },
    {
      id: "fair-competition",
      title: "Fair Competition",
      paragraphs: [
        "We compete fairly and do not engage in anti-competitive practices, bribery, kickbacks, or conflicts of interest that compromise objective decision-making.",
        "Gifts and entertainment above nominal value must be disclosed and approved in accordance with company policy.",
      ],
    },
    {
      id: "human-rights",
      title: "Human Rights Statement",
      paragraphs: [
        "Seagulls Media Solutions is committed to respecting human rights in all jurisdictions where we operate. We oppose human trafficking, forced labor, child labor, and all forms of modern slavery.",
        "We expect our partners, vendors, and suppliers to uphold the same standards. We conduct due diligence on significant vendor relationships and address human rights concerns promptly.",
        "Employees and partners may report human rights concerns confidentially through ethics@seagullsmediasolutions.com without fear of retaliation.",
      ],
    },
    {
      id: "reporting",
      title: "Reporting Violations",
      paragraphs: [
        "Employees and partners who become aware of potential violations of this Code should report them to ethics@seagullsmediasolutions.com or their designated partner manager.",
        "Seagulls prohibits retaliation against anyone who reports concerns in good faith. Violations may result in termination of employment, partnership, or legal action.",
      ],
    },
  ],
};

export const faqContent: LegalPageContent = {
  meta: {
    title: "FAQs",
    description:
      "Frequently asked questions about Seagulls Media Solutions — services, partnerships, compliance, and getting started.",
  },
  title: "Frequently Asked Questions",
  lastUpdated: "March 1, 2026",
  intro:
    "Find answers to common questions about Seagulls Media Solutions, our services, and how to partner with us.",
  sections: [
    {
      id: "general",
      title: "General",
      paragraphs: [
        "What is Seagulls Media Solutions? — Seagulls is a performance marketing and customer acquisition company connecting brands to high-intent consumers across insurance, finance, home services, and education verticals.",
        "Who does Seagulls serve? — We serve two audiences: advertisers and brands seeking qualified consumers, and publishers/affiliates looking to monetize traffic through our partner network.",
        "Where is Seagulls located? — Our headquarters is in Austin, Texas, with remote team members across the United States.",
      ],
    },
    {
      id: "advertisers",
      title: "For Advertisers",
      paragraphs: [
        "What acquisition channels does Seagulls offer? — We offer performance clicks, live call transfers, and consent-based digital inquiries (ConsentFlow Leads), optimized by our real-time decisioning engine.",
        "How do I get started as an advertiser? — Submit a Request Info form on our contact page. Our team will schedule a discovery call and build a custom acquisition strategy within 48 hours.",
        "What verticals do you support? — Auto & home insurance, health insurance, consumer finance, home services, and education.",
        "How is lead quality ensured? — Real-time validation, deduplication, fraud detection, and compliance monitoring are built into every funnel before delivery to your systems.",
      ],
    },
    {
      id: "publishers",
      title: "For Publishers",
      paragraphs: [
        "How do I join the publisher network? — Apply through our publisher page or the publisher portal at seagullsmediasolutions.com/publisher-portal. Approval typically occurs within 48 hours for qualified partners.",
        "What payout models are available? — Revenue share, CPM, PPC/PPL, and pay-per-call models are available depending on campaign type and traffic quality.",
        "What tracking tools are provided? — SubID reporting, dynamic pixels, custom APIs, and call tracking with dedicated DIDs.",
        "When are payments issued? — Net-15 and Net-30 terms are available with transparent invoicing through the publisher portal.",
      ],
    },
    {
      id: "compliance-faq",
      title: "Compliance & Privacy",
      paragraphs: [
        "Is Seagulls TCPA compliant? — Yes. All consent-based lead capture flows include TCPA-compliant opt-in language, and call transfers include recording and IVR compliance checks.",
        "How does Seagulls handle consumer data? — In accordance with our Privacy Policy. We honor opt-out requests, GPC signals, and applicable state privacy laws including CCPA/CPRA.",
        "Can I review Seagulls legal policies? — Yes. Our Privacy Policy, Terms of Service, and Code of Conduct are available in the footer of every page.",
      ],
    },
    {
      id: "support",
      title: "Support & Contact",
      paragraphs: [
        "How do I contact Seagulls? — Email info@seagullsmediasolutions.com or chris.martin@seagullsmediasolutions.com, call +1 725 239 2383, or use the contact form on our website.",
        "I have a compliance concern — Email ethics@seagullsmediasolutions.com. Reports are handled confidentially and without retaliation.",
        "Where can I find news and updates? — Visit our Insights page for press releases, events, and industry perspectives.",
      ],
    },
  ],
};
