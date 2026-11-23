"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger, scroller } from "@/lib/gsap";
import { site } from "@/config/site";

type Ctx = { navigate: (href: string) => void };
const TransitionContext = createContext<Ctx>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

/**
 * Elegant page transitions: a cherry-red curtain with the arch monogram falls
 * over the page, the route changes, and the curtain lifts to reveal the next page.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const first = useRef(true);

  const revealing = useRef(false);

  const reveal = useCallback(() => {
    const el = curtain.current;
    if (!el || revealing.current) return;
    revealing.current = true;
    window.scrollTo(0, 0);
    scroller.lenis?.scrollTo(0, { immediate: true, force: true });
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(el, { display: "none", yPercent: 100 });
          busy.current = false;
          revealing.current = false;
          scroller.lenis?.start();
          ScrollTrigger.refresh();
        },
      })
      .to(el.querySelector("[data-curtain-mark]"), { autoAlpha: 0, y: -20, duration: 0.3 })
      .to(el, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, "-=0.1");
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const el = curtain.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!el || reduced || busy.current) {
        router.push(href);
        return;
      }
      busy.current = true;
      scroller.lenis?.stop();
      gsap.set(el, { display: "flex", yPercent: 100 });
      gsap
        .timeline()
        .to(el, { yPercent: 0, duration: 0.75, ease: "expo.inOut" })
        .fromTo(el.querySelector("[data-curtain-mark]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 }, "-=0.3")
        .add(() => router.push(href));
      // Safety: never leave the curtain down
      window.setTimeout(() => {
        if (busy.current) reveal();
      }, 4000);
    },
    [router, reveal],
  );

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (busy.current) reveal();
    else ScrollTrigger.refresh();
  }, [pathname, reveal]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="fixed inset-0 z-[95] hidden items-center justify-center bg-cherry text-cream"
        style={{ transform: "translateY(100%)" }}
      >
        <div data-curtain-mark className="flex flex-col items-center gap-4 opacity-0">
          <svg viewBox="0 0 60 84" className="h-16 w-12" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4,84 V36 C4,22 16,16 24,12 C28,10 29,6 30,2 C31,6 32,10 36,12 C44,16 56,22 56,36 V84" />
          </svg>
          <span className="eyebrow text-cream/80">{site.name}</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
