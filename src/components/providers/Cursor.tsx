"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Custom desktop cursor: a fine dot with a trailing ring. The ring swells over
 * interactive elements and can display a label via data-cursor="View".
 * Only active for fine pointers and when motion is allowed.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !dot.current || !ring.current) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const d = dot.current;
    const r = ring.current;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

    let visible = false;
    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], [role='button'], label, summary");
      const text = t?.dataset.cursor ?? "";
      if (label.current) label.current.textContent = text;
      gsap.to(r, {
        scale: t ? (text ? 2.6 : 1.7) : 1,
        backgroundColor: text ? "rgba(163,22,50,0.92)" : "rgba(163,22,50,0)",
        borderColor: text ? "rgba(163,22,50,0)" : "rgba(232,106,37,0.9)",
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(d, { scale: t ? 0 : 1, duration: 0.25 });
    };
    const leave = () => {
      visible = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-1.5 w-1.5 rounded-full bg-ember [@media(hover:hover)_and_(pointer:fine)]:block" style={{ opacity: 0 }} />
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 items-center justify-center rounded-full border border-ember/90 [@media(hover:hover)_and_(pointer:fine)]:flex"
        style={{ opacity: 0 }}
      >
        <span ref={label} className="text-[5px] font-semibold uppercase tracking-[0.2em] text-cream" />
      </div>
    </>
  );
}
