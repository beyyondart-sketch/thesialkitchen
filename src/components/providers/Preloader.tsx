"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, intro, scroller } from "@/lib/gsap";
import { site } from "@/config/site";
import { ArchOutline } from "@/components/art/Illustrations";

const KEY = "mehfil-intro-seen";

/**
 * CINEMATIC OPENING
 * First-time visitors only (remembered in localStorage). A thin Mughal arch
 * draws itself around the logo, the tagline appears word by word, and two
 * cherry-red curtains part to reveal the page. ~3.5 seconds, skippable.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const html = document.documentElement;
      let seen = false;
      try {
        seen = localStorage.getItem(KEY) === "1";
      } catch {}
      if (seen || html.classList.contains("intro-seen")) {
        html.classList.add("intro-seen");
        intro.finish();
        setGone(true);
        return;
      }

      html.classList.add("intro-pending");
      scroller.lenis?.stop();
      const finish = () => {
        try {
          localStorage.setItem(KEY, "1");
        } catch {}
        html.classList.remove("intro-pending");
        html.classList.add("intro-seen");
        scroller.lenis?.start();
        setGone(true);
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const paths = el.querySelectorAll<SVGPathElement>(".draw");
      const words = el.querySelectorAll("[data-word]");

      if (reduced) {
        tl.current = gsap
          .timeline({ onComplete: finish })
          .set(paths, { strokeDashoffset: 0 })
          .to(el, { autoAlpha: 0, duration: 0.5, delay: 0.8, onStart: () => intro.finish() });
        return;
      }

      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      tl.current = gsap
        .timeline({ onComplete: finish, defaults: { ease: "power3.out" } })
        .to(paths, { strokeDashoffset: 0, duration: 1.5, stagger: 0.12, ease: "power2.inOut" })
        .from("[data-logo]", { yPercent: 110, duration: 1, ease: "power4.out" }, 0.4)
        .from("[data-descriptor]", { autoAlpha: 0, y: 10, duration: 0.8 }, 0.9)
        .from(words, { yPercent: 120, duration: 0.8, stagger: 0.09, ease: "power4.out" }, 1.15)
        .to("[data-inner]", { scale: 1.08, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, 2.75)
        .add(() => intro.finish(), 3.05)
        .to("[data-curtain='l']", { xPercent: -101, duration: 1.2, ease: "expo.inOut" }, 3.0)
        .to("[data-curtain='r']", { xPercent: 101, duration: 1.2, ease: "expo.inOut" }, 3.0);
    },
    { scope: root },
  );

  const skip = () => {
    tl.current?.progress(1);
  };

  if (gone) return null;

  return (
    <div ref={root} className="preloader fixed inset-0 z-[110] overflow-hidden text-cream" role="presentation">
      <div data-curtain="l" className="absolute inset-y-0 left-0 w-1/2 bg-cherry" />
      <div data-curtain="r" className="absolute inset-y-0 right-0 w-1/2 bg-cherry" />
      <div className="grain-local" />
      <div data-inner className="relative flex h-full flex-col items-center justify-center px-6">
        <div className="relative flex h-[min(62vh,440px)] w-[min(64vw,310px)] items-center justify-center px-6">
          <ArchOutline className="absolute inset-0 h-full w-full text-cream/90" strokeWidth={1} />
          <div className="relative mt-8 flex flex-col items-center text-center">
            <span className="line-mask">
              <span data-logo className="font-display text-3xl uppercase tracking-[0.08em] sm:text-4xl">
                {site.name}
              </span>
            </span>
            <span data-descriptor className="eyebrow mt-4 text-[0.58rem] text-cream/70">
              {site.descriptor}
            </span>
          </div>
        </div>
        <p className="mt-10 flex flex-wrap justify-center gap-x-[0.3em] font-serif text-2xl italic sm:text-3xl" aria-label={site.tagline}>
          {site.tagline.split(" ").map((w, i) => (
            <span key={i} className="line-mask" aria-hidden="true">
              <span data-word>{w}</span>
            </span>
          ))}
        </p>
      </div>
      <button
        type="button"
        onClick={skip}
        className="eyebrow absolute bottom-8 right-8 text-cream/60 transition-colors hover:text-cream"
      >
        Skip intro
      </button>
    </div>
  );
}
