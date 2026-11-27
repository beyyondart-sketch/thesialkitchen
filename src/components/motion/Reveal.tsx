"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Fades & lifts children into view (staggering direct children with [data-stagger]). */
export function Reveal({
  children,
  className,
  y = 40,
  delay = 0,
  stagger = 0.1,
  start = "top 88%",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  as?: "div" | "section" | "ul" | "li" | "article" | "footer" | "header" | "aside";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const kids = el.querySelectorAll(":scope > [data-stagger]");
        const targets = kids.length ? kids : [el];
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          delay,
          stagger,
          scrollTrigger: { trigger: el, start, toggleActions: "play none none none", once: true },
        });
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}

/** Scroll-linked vertical drift for depth. */
export function Parallax({
  children,
  className,
  speed = 12,
  scale,
}: {
  children: ReactNode;
  className?: string;
  /** yPercent travel; negative moves up faster */
  speed?: number;
  scale?: [number, number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          el,
          { yPercent: -speed / 2, scale: scale?.[0] ?? 1 },
          {
            yPercent: speed / 2,
            scale: scale?.[1] ?? 1,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

/**
 * Cinematic image mask: the frame opens from the bottom like a rising curtain,
 * while the image inside settles from a gentle zoom.
 */
export function MaskReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  start = "top 85%",
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "center";
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const inner = el.firstElementChild;
      const from = {
        up: "inset(100% 0% 0% 0%)",
        down: "inset(0% 0% 100% 0%)",
        left: "inset(0% 0% 0% 100%)",
        right: "inset(0% 100% 0% 0%)",
        center: "inset(50% 50% 50% 50%)",
      }[direction];
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start, toggleActions: "play none none none", once: true }, delay });
        tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out" });
        if (inner) tl.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0.05);
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}

/** Draws every `.draw` path inside its children as the element scrolls into view. */
export function DrawOnScroll({
  children,
  className,
  scrub = true,
  start = "top 85%",
  end = "bottom 40%",
  stagger = 0.04,
}: {
  children: ReactNode;
  className?: string;
  scrub?: boolean | number;
  start?: string;
  end?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const paths = el.querySelectorAll<SVGGeometryElement>(".draw");
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.to(paths, {
          strokeDashoffset: 0,
          ease: scrub ? "none" : "power2.inOut",
          duration: scrub ? 1 : 2.4,
          stagger,
          scrollTrigger: { trigger: el, start, end, scrub: scrub === true ? 1 : scrub || false, toggleActions: "play none none reverse" },
        });
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
