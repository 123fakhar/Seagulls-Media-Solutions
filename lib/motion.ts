import type { Transition, Variants, ViewportOptions } from "framer-motion";

/** Shared easing — matches CSS --ease-out-expo */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Standard viewport for whileInView reveals */
export const VIEWPORT_DEFAULT: ViewportOptions = {
  once: true,
  margin: "-80px",
};

/** Check if user prefers reduced motion (SSR-safe) */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Standard fade+rise reveal for sections */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/** Scale-in reveal for panels */
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

/** Stagger container for child reveals */
export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/** Tighter stagger for dense grids */
export const staggerFastVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

/** Default transition respecting reduced motion */
export const defaultTransition: Transition = {
  duration: 0.6,
  ease: EASE_OUT_EXPO,
};

/** Slightly faster for UI micro-interactions */
export const microTransition: Transition = {
  duration: 0.35,
  ease: EASE_OUT_EXPO,
};

/** Instant transition for reduced-motion fallback */
export const reducedMotionTransition: Transition = {
  duration: 0.01,
};

export function getTransition(reduced = false): Transition {
  return reduced ? reducedMotionTransition : defaultTransition;
}

/** Page transition variants */
export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};
