export const contactContent = {
  meta: {
    title: "Contact",
    description:
      "Get in touch with Seagulls Media Solutions — request information about customer acquisition, publisher partnerships, or general inquiries.",
  },
  hero: {
    eyebrow: "Contact",
    headline: "Let's start a conversation",
    subhead:
      "Whether you're an advertiser looking to scale acquisition, a publisher ready to monetize traffic, or have a general inquiry — the Seagulls team is here to help.",
  },
  verticalOptions: [
    { value: "", label: "Select a vertical (optional)" },
    { value: "auto-home-insurance", label: "Auto & Home Insurance" },
    { value: "health-insurance", label: "Health Insurance" },
    { value: "consumer-finance", label: "Consumer Finance" },
    { value: "home-services", label: "Home Services" },
    { value: "education", label: "Education" },
    { value: "other", label: "Other / Multiple" },
    { value: "publisher", label: "Publisher / Affiliate Partnership" },
  ],
} as const;
