"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

let registered = false;

function ensureGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

type ParallaxOptions = {
  /** Vertical shift amount in px at full scroll through viewport */
  distance?: number;
  /** Scrub smoothness — true or number of seconds to catch up */
  scrub?: boolean | number;
};

/**
 * GSAP ScrollTrigger parallax — disabled when prefers-reduced-motion.
 * Returns a ref to attach to the element that should shift on scroll.
 */
export function useParallax<T extends HTMLElement>({
  distance = 48,
  scrub = 0.6,
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    ensureGsap();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [distance, scrub]);

  return ref;
}

/**
 * Subtle opacity + y reveal driven by GSAP scroll (for hero panels).
 */
export function useScrollFadeIn<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    ensureGsap();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}
