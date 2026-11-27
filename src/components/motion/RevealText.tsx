"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, MQ, intro } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Tag = "div" | "h1" | "h2" | "h3" | "h4" | "p" | "span";

type Props = {
  as?: Tag;
  children: ReactNode;
  className?: string;
  split?: "lines" | "words" | "chars";
  delay?: number;
  stagger?: number;
  start?: string;
  /** Play immediately (after the intro) rather than on scroll */
  immediate?: boolean;
  id?: string;
};

/**
 * Editorial text reveal: each line (or word / char) rises from behind a mask.
 * Uses GSAP SplitText with autoSplit so lines re-flow correctly on resize and
 * after web fonts load. Respects prefers-reduced-motion.
 */
export function RevealText({
  as: TagEl = "div",
  children,
  className,
  split = "lines",
  delay = 0,
  stagger,
  start = "top 85%",
  immediate = false,
  id,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        let cleanupIntro = () => {};
        const st = SplitText.create(el, {
          type: split === "chars" ? "words,chars" : split,
          mask: split === "chars" ? "words" : split,
          autoSplit: true,
          linesClass: "split-line",
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            const targets = split === "lines" ? self.lines : split === "words" ? self.words : self.chars;
            const tween = gsap.from(targets, {
              yPercent: 115,
              rotate: split === "chars" ? 6 : 1.5,
              duration: split === "chars" ? 1 : 1.15,
              ease: "power4.out",
              stagger: stagger ?? (split === "chars" ? 0.025 : split === "words" ? 0.05 : 0.1),
              delay,
              paused: immediate,
              scrollTrigger: immediate ? undefined : { trigger: el, start, toggleActions: "play none none none", once: true },
            });
            if (immediate) cleanupIntro = intro.onDone(() => tween.play());
            return tween;
          },
        });
        return () => {
          cleanupIntro();
          st.revert();
        };
      });
      mm.add(MQ.reduced, () => {
        gsap.set(el, { visibility: "visible" });
      });
    },
    { scope: ref },
  );

  return (
    <TagEl ref={ref as never} id={id} className={cn("reveal-text", className)} data-split="">
      {children}
    </TagEl>
  );
}
