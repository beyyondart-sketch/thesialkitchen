"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { site, reserveHref } from "@/config/site";
import { images } from "@/content/images";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Cardamom, StarAnise, Saffron } from "@/components/art/Illustrations";

/**
 * SECTION 6 — CINEMATIC HERO
 * Asymmetrical editorial composition on a deep chocolate-brown & cherry canvas:
 * - Left: oversized headline ("India, Served Beautifully.") that overlaps the
 *   architectural arch frame, supporting lede, and dual CTAs.
 * - Right: palace-arch composition framing the candlelit Indian feast with
 *   slow Ken-Burns movement, rising steam wisps, floating hand-drawn spices,
 *   delicate ornamental borders and an animated scroll indicator.
 */
export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const feast = images["hero-banner"];

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            el.querySelectorAll("[data-hero-eyebrow]"),
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9 },
          )
          .fromTo(
            el.querySelectorAll("[data-hero-line]"),
            { yPercent: 115, rotate: 1.5 },
            { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.1 },
            "-=0.6",
          )
          .fromTo(
            el.querySelectorAll("[data-hero-copy]"),
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1 },
            "-=0.75",
          )
          .fromTo(
            el.querySelector("[data-hero-img]"),
            { scale: 1.12 },
            { scale: 1.02, duration: 2.4, ease: "power2.out" },
            0,
          );

        // Slow cinematic Ken-Burns + scroll parallax
        gsap.to(el.querySelector("[data-hero-img]"), {
          yPercent: 10,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(el.querySelectorAll("[data-hero-spice]"), {
          yPercent: -35,
          rotate: 14,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label="Introduction"
      className="relative min-h-dvh overflow-hidden bg-cocoa-deep text-cream"
    >
      {/* Full-bleed hero image with subtle warm brown fade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div data-hero-img className="relative h-full w-full will-change-transform">
          <Image
            src={feast.src}
            alt={feast.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-cocoa-deep/92 via-cocoa-deep/65 to-cocoa-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa-deep/85 via-cocoa-deep/15 to-cocoa-deep/45" />
      </div>

      <div className="grain-local" />

      {/* Floating hand-drawn spice illustrations */}
      <div data-hero-spice aria-hidden="true" className="pointer-events-none absolute left-[6%] top-[20%] hidden text-ember/45 lg:block">
        <StarAnise className="float-slow h-16 w-16" />
      </div>
      <div data-hero-spice aria-hidden="true" className="pointer-events-none absolute right-[7%] top-[16%] hidden text-cream/35 lg:block">
        <Cardamom className="float-slow h-20 w-12" />
      </div>
      <div data-hero-spice aria-hidden="true" className="pointer-events-none absolute bottom-[14%] left-[44%] hidden text-ember/40 lg:block">
        <Saffron className="float-slow h-20 w-16" />
      </div>

      {/* Main editorial grid */}
      <div className="relative mx-auto grid min-h-dvh max-w-[1440px] grid-cols-1 items-center gap-10 px-6 pb-24 pt-32 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-14 lg:pb-28 lg:pt-40">
        {/* Left column: overlapping editorial headline */}
        <div className="relative z-20 lg:col-span-7">
          <div data-hero-eyebrow className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-ember" aria-hidden="true" />
            <p className="eyebrow text-ember">
              {site.name} — {site.descriptor}
            </p>
          </div>

          <h1 className="display-hero text-cream">
            <span className="line-mask">
              <span data-hero-line>India,</span>
            </span>
            <span className="line-mask">
              <span data-hero-line className=" flex flex-wrap items-baseline gap-x-4">
                <span className="italic-serif font-light text-ember">Served</span>
              </span>
            </span>
            <span className="line-mask">
              <span data-hero-line>Beautifully.</span>
            </span>
          </h1>

          <p
            data-hero-copy
            className="lede mt-8 max-w-xl text-cream/85"
          >
            A celebration of timeless traditions, extraordinary flavours and the art of Indian hospitality.
          </p>

          <div data-hero-copy className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
            <MagneticButton href={reserveHref} variant="primary" cursorLabel="Book">
              RESERVE YOUR TABLE
            </MagneticButton>
            <MagneticButton href="/menu" variant="outline" cursorLabel="Menu">
              EXPLORE THE MENU
            </MagneticButton>
          </div>

          {/* Editorial metadata strip */}
          <div
            data-hero-copy
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/15 pt-6 text-xs text-cream/70"
          >
            <div>
              <p className="eyebrow text-[0.58rem] text-ember">Craft</p>
              <p className="mt-1 font-serif text-base text-cream">Spices ground at dawn</p>
            </div>
            <div>
              <p className="eyebrow text-[0.58rem] text-ember">Fire</p>
              <p className="mt-1 font-serif text-base text-cream">480°C clay tandoor</p>
            </div>
            <div>
              <p className="eyebrow text-[0.58rem] text-ember">Spirit</p>
              <p className="mt-1 font-serif text-base text-cream">Atithi Devo Bhava</p>
            </div>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <a
        href="#marquee"
        aria-label="Scroll to explore"
        className="group absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/70 transition-colors hover:text-ember"
      >
        <span className="eyebrow text-[0.56rem]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-cream/20">
          <span className="scroll-cue absolute inset-0 bg-ember" />
        </span>
      </a>
    </section>
  );
}
