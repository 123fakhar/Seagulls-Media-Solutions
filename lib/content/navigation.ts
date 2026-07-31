import {
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Car,
  CreditCard,
  Database,
  GraduationCap,
  HeartPulse,
  LogIn,
  Megaphone,
  Newspaper,
  Target,
  UserPlus,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "./site";
import {
  careersPortalLink,
  partnerPortalLink,
  publisherApplyLink,
  publisherLoginLink,
} from "./portal-links";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
  external?: boolean;
};

export type NavGroup = {
  label: string;
  href?: string;
  items: NavLink[];
};

export const primaryNav: NavGroup[] = [
  {
    label: "Solutions",
    items: [
      {
        label: "Customer Acquisition",
        href: "/customer-acquisition",
        description: "Clicks, calls, and consent-based leads at scale",
        icon: Target,
      },
      {
        label: "Data Solutions",
        href: "/data-solutions",
        description: "Enrichment, identity resolution, and real-time signals",
        icon: Database,
      },
    ],
  },
  {
    label: "Industries",
    items: [
      {
        label: "Auto & Home Insurance",
        href: "/verticals/auto-home-insurance",
        description: "High-intent policy shoppers across auto and property",
        icon: Car,
      },
      {
        label: "Health Insurance",
        href: "/verticals/health-insurance",
        description: "ACA, Medicare, and supplemental health audiences",
        icon: HeartPulse,
      },
      {
        label: "Consumer Finance",
        href: "/verticals/consumer-finance",
        description: "Personal loans, credit, and financial products",
        icon: CreditCard,
      },
      {
        label: "Home Services",
        href: "/verticals/home-services",
        description: "HVAC, roofing, solar, and home improvement",
        icon: Wrench,
      },
      {
        label: "Education",
        href: "/verticals/education",
        description: "Degree programs, certifications, and online learning",
        icon: GraduationCap,
      },
    ],
  },
  {
    label: "Company",
    items: [
      {
        label: "About",
        href: "/about",
        description: "Our mission, story, and leadership principles",
        icon: Building2,
      },
      {
        label: "Insights",
        href: "/insights",
        description: "Articles, research, and industry perspectives",
        icon: BookOpen,
      },
      {
        label: "Events",
        href: "/insights?filter=events",
        description: "Conferences, webinars, and industry gatherings",
        icon: Calendar,
      },
      {
        label: "Press",
        href: "/insights?filter=press",
        description: "News releases and media coverage",
        icon: Newspaper,
      },
      {
        label: "Careers",
        href: "/careers",
        description: "Join the Seagulls team",
        icon: Briefcase,
      },
    ],
  },
  {
    label: "Publishers",
    items: [
      {
        label: "For Publishers",
        href: "/publishers",
        description: "Monetize traffic with Seagulls' partner network",
        icon: Megaphone,
      },
      {
        label: "Apply Now",
        href: publisherApplyLink.href,
        description: "Join our affiliate and publisher program",
        icon: UserPlus,
        external: publisherApplyLink.external,
      },
      {
        label: "Publisher Login",
        href: publisherLoginLink.href,
        description: "Access your partner dashboard",
        icon: LogIn,
        external: publisherLoginLink.external,
      },
    ],
  },
];

export const footerNav = {
  about: [
    { label: "News", href: "/insights?filter=press" },
    { label: "Insights", href: "/insights" },
    { label: "FAQs", href: "/faq" },
  ],
  logins: [
    {
      label: "Publisher Portal",
      href: publisherLoginLink.href,
      external: publisherLoginLink.external,
    },
    {
      label: "Partner Portal",
      href: partnerPortalLink.href,
      external: partnerPortalLink.external,
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Code of Conduct", href: "/code-of-conduct" },
    {
      label: "Human Rights Statement",
      href: "/code-of-conduct#human-rights",
    },
  ],
  contact: [
    { label: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}` },
    ...siteConfig.contact.emails.map((entry) => ({
      label: entry.email,
      href: `mailto:${entry.email}`,
    })),
    { label: "Careers", href: "/careers" },
    { label: "Become an Advertiser", href: "/contact?type=advertiser" },
    { label: "Become a Publisher", href: "/publishers" },
    { label: "Events", href: "/insights?filter=events" },
  ],
} as const;

// TODO: Replace with real company profile URLs when social accounts are live.
export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/company/seagulls-media" },
  { label: "X", href: "https://x.com/seagullsmedia" },
  { label: "YouTube", href: "https://youtube.com/@seagullsmedia" },
] as const;
