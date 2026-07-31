/**
 * Centralized portal URL resolution.
 *
 * Set NEXT_PUBLIC_PUBLISHER_PORTAL_URL when a live external publisher platform exists —
 * all Publisher Login / Apply Now / Partner Portal links will point there automatically.
 *
 * Optional overrides:
 * - NEXT_PUBLIC_PUBLISHER_APPLY_URL — apply/signup URL if different from {PORTAL}/affiliate/signup
 * - NEXT_PUBLIC_CAREERS_PORTAL_URL — external ATS; otherwise links to /careers#open-roles
 */

export type PortalLink = {
  href: string;
  external: boolean;
};

const INTERNAL_PUBLISHER_PORTAL = "/publisher-portal";

function trimEnv(value?: string): string {
  return value?.trim() ?? "";
}

function normalizeBase(url: string): string {
  return url.replace(/\/+$/, "");
}

/** External publisher platform base URL, or null when using the internal landing page. */
export function getPublisherPortalBaseUrl(): string | null {
  const url = trimEnv(process.env.NEXT_PUBLIC_PUBLISHER_PORTAL_URL);
  return url ? normalizeBase(url) : null;
}

export function getPublisherLoginLink(): PortalLink {
  const base = getPublisherPortalBaseUrl();
  if (base) {
    const href = base.endsWith("/login") ? base : `${base}/login`;
    return { href, external: true };
  }
  return { href: `${INTERNAL_PUBLISHER_PORTAL}?intent=login`, external: false };
}

export function getPublisherApplyLink(): PortalLink {
  const applyOverride = trimEnv(process.env.NEXT_PUBLIC_PUBLISHER_APPLY_URL);
  if (applyOverride) {
    return { href: applyOverride, external: true };
  }

  const base = getPublisherPortalBaseUrl();
  if (base) {
    return { href: `${base}/affiliate/signup`, external: true };
  }

  return { href: `${INTERNAL_PUBLISHER_PORTAL}?intent=apply`, external: false };
}

/** Footer "Partner Portal" — same destination as publisher login. */
export function getPartnerPortalLink(): PortalLink {
  return getPublisherLoginLink();
}

export function getCareersPortalLink(): PortalLink {
  const url = trimEnv(process.env.NEXT_PUBLIC_CAREERS_PORTAL_URL);
  if (url) {
    return { href: url, external: true };
  }
  return { href: "/careers#open-roles", external: false };
}

/** Resolved once at build time — import these in navigation/content configs. */
export const publisherLoginLink = getPublisherLoginLink();
export const publisherApplyLink = getPublisherApplyLink();
export const partnerPortalLink = getPartnerPortalLink();
export const careersPortalLink = getCareersPortalLink();
