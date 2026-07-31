import { siteConfig } from "./site";
import {
  publisherApplyLink,
  publisherLoginLink,
} from "./portal-links";

export type PublisherPortalIntent = "login" | "apply";

export const publisherPortalContent = {
  meta: {
    title: "Publisher Portal",
    description:
      "Access the Seagulls Media Solutions publisher portal or request publisher access to our affiliate network.",
  },
  login: {
    eyebrow: "Publishers · Portal Access",
    headline: "Publisher portal",
    subhead:
      "The Seagulls publisher dashboard is available to approved partners. If you already have credentials, our team can help you regain access while the external portal is being finalized.",
    bullets: [
      "Real-time reporting, subID tracking, and payout visibility",
      "Dedicated partner support for optimization and compliance",
      "Secure access for approved publishers only",
    ],
    formHeading: "Request portal access",
    formDescription:
      "Tell us about your traffic sources and we'll follow up with login instructions or onboarding steps.",
    defaultMessage:
      "Publisher Access Request — I am an approved Seagulls publisher and need help accessing the partner dashboard, or I would like to confirm my portal credentials.",
    mailtoSubject: "Publisher Portal Access Request",
  },
  apply: {
    eyebrow: "Publishers · Apply",
    headline: "Apply to the network",
    subhead:
      "Join the Seagulls publisher program to monetize traffic across insurance, finance, home services, education, and health. Applications are reviewed within 48 hours for qualified partners.",
    bullets: [
      "Competitive payouts across high-intent verticals",
      "Advanced tracking, APIs, and transparent reporting",
      "Compliance-first onboarding and dedicated support",
    ],
    formHeading: "Start your application",
    formDescription:
      "Share your traffic profile and partnership goals. Our publisher development team will respond within one business day.",
    defaultMessage:
      "Publisher Application — I would like to apply to the Seagulls Media Solutions affiliate and publisher network.",
    mailtoSubject: "Publisher Network Application",
  },
  sidebar: {
    phoneLabel: "Publisher partnerships",
    emailLabel: "General inquiries",
    email: siteConfig.contact.email,
  },
} as const;

export function getPublisherPortalCopy(intent: PublisherPortalIntent = "apply") {
  return intent === "login"
    ? publisherPortalContent.login
    : publisherPortalContent.apply;
}

export const publisherPortalRoutes = {
  login: publisherLoginLink,
  apply: publisherApplyLink,
} as const;
