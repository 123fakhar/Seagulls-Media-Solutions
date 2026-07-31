export const siteConfig = {
  name: "Seagulls Media Solutions",
  shortName: "Seagulls",
  tagline:
    "Performance marketing powered by proprietary data and real-time decisioning.",
  description:
    "Seagulls Media Solutions connects brands to high-intent consumers across insurance, finance, home services, education, and health — and empowers publishers with advanced technology to maximize earnings.",
  url: "https://seagullsmediasolutions.com",
  logo: {
    src: "/logo.png",
    alt: "Seagulls Media Solutions logo",
    width: 160,
    height: 64,
  },
  contact: {
    phone: "+1 725 239 2383",
    emails: [
      {
        label: "General Inquiries",
        email: "info@seagullsmediasolutions.com",
      },
      {
        label: "Direct Contact",
        email: "chris.martin@seagullsmediasolutions.com",
      },
    ],
    email: "info@seagullsmediasolutions.com",
  },
  /** Portal URLs are resolved in lib/content/portal-links.ts (env-driven). */
} as const;
