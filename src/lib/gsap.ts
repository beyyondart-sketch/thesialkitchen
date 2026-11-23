"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

/** Luxurious custom eases used across the site */
export const EASE = {
  silk: "power4.out",
  curtain: "expo.inOut",
  soft: "sine.inOut",
} as const;

/** Media query helpers for gsap.matchMedia() */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Shared smooth-scroll instance (set by <SmoothScroll />) */
export const scroller: { lenis: import("lenis").default | null } = { lenis: null };

/** Intro (preloader) state so hero animations can wait for it */
export const intro = {
  done: false,
  finish() {
    this.done = true;
    window.dispatchEvent(new Event("mehfil:intro-done"));
  },
  onDone(cb: () => void) {
    if (this.done || document.documentElement.classList.contains("intro-seen")) {
      this.done = true;
      cb();
      return () => {};
    }
    window.addEventListener("mehfil:intro-done", cb, { once: true });
    return () => window.removeEventListener("mehfil:intro-done", cb);
  },
};
