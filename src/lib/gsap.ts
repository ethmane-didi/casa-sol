"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once, client-side only. Every animated component imports from here
// so plugin registration is guaranteed before use.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.4 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Media queries shared by all animated components (used with gsap.matchMedia). */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Brand eases — slow, silk-like settles. */
export const EASE = {
  silk: "expo.out",
  drift: "power3.inOut",
  soft: "power2.out",
} as const;

export { gsap, ScrollTrigger, useGSAP };
