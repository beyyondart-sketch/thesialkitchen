"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { experienceChapters } from "@/content/collections";
import { getImage } from "@/content/images";
import { site, reserveHref } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArchOutline, Lotus } from "@/components/art/Illustrations";
import { cn } from "@/lib/utils";

/**
 * SECTION 12 — IMMERSIVE DINING EXPERIENCE
 * Full-screen pinned photographic storytelling sequence on desktop, with smooth
 * crossfades, subtle zoom and architectural arch framing across 5 chapters.
 * On mobile/tablet, renders as a tactile editorial story stream.
 */
export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const slides = gsap.utils.toArray<HTMLElement>("[data-exp-slide]", el);
      const imgs = gsap.utils.toArray<HTMLElement>("[data-exp-img]", el);

      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.set(slides.slice(1), { autoAlpha: 0 });
        gsap.set(imgs.slice(1), { scale: 1.15 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${slides.length * 85}%`,
            pin: true,
            scrub: 0.9,
            onUpdate: (self) => {
              const idx = Math.min(slides.length - 1, Math.floor(self.progress * slides.length));
              setActive(idx);
            },
          },
        });

        slides.forEach((slide, i) => {
          if (i === 0) return;
          tl.to(slides[i - 1], { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, i - 0.5)
            .fromTo(
              slide,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.8, ease: "power2.inOut" },
              i - 0.5,
            )
            .fromTo(
              imgs[i],
              { scale: 1.16 },
              { scale: 1.0, duration: 1.2, ease: "none" },
              i - 0.6,
            );
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-cocoa-deep text-cream"
    >
      {/* Desktop pinned full-screen stage */}
      <div className="relative hidden min-h-dvh w-full lg:flex lg:flex-col lg:justify-between">
        {/* Stacked full-bleed photographic chapters */}
        {experienceChapters.map((ch) => {
          const asset = getImage(ch.image);
          if (!asset) return null;
          return (
            <div
              key={ch.title}
              data-exp-slide
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div data-exp-img className="relative h-full w-full will-change-transform">
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-cocoa-deep/90 via-cocoa-deep/65 to-cocoa-deep/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-deep via-transparent to-cocoa-deep/70" />
            </div>
          );
        })}

        <div className="grain-local" />

        {/* Central architectural arch window overlay */}
        <div className="pointer-events-none absolute inset-y-12 right-14 z-10 flex w-[38vw] max-w-[520px] items-center justify-center">
          <ArchOutline className="h-full w-full text-ember/55" strokeWidth={0.9} preserveAspectRatio="none" />
        </div>

        {/* Top header bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-14 pt-24">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-ember" />
            <p className="eyebrow text-ember">Chapter 04 · The Dining Room</p>
          </div>
          <p className="eyebrow text-cream/70">
            0{active + 1} / 0{experienceChapters.length}
          </p>
        </div>

        {/* Centre headline + active chapter narrative */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-end gap-10 px-14">
          <div className="col-span-7">
            <h2 id="experience-heading" className="display-lg text-cream">
              More Than a Meal.{" "}
              <span className="italic-serif font-light text-ember">A Moment to Remember.</span>
            </h2>

            <div className="mt-8 max-w-xl border-l-2 border-ember pl-6">
              <p className="eyebrow text-ember">{experienceChapters[active].eyebrow}</p>
              <h3 className="mt-2 font-display text-3xl text-cream">
                {experienceChapters[active].title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-cream/80">
                {experienceChapters[active].text}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href={reserveHref} variant="primary" cursorLabel="Reserve">
                Reserve Your Table
              </MagneticButton>
              <MagneticButton href="/experience" variant="outline" cursorLabel="Explore">
                Explore the Experience
              </MagneticButton>
            </div>
          </div>

          {/* Chapter progress list */}
          <div className="col-span-5 flex flex-col items-end">
            <ul className="w-full max-w-xs space-y-3 border-t border-cream/20 pt-4">
              {experienceChapters.map((ch, idx) => (
                <li
                  key={ch.eyebrow}
                  className={cn(
                    "flex items-center justify-between border-b border-cream/15 pb-2.5 text-xs transition-opacity duration-300",
                    idx === active ? "text-ember opacity-100" : "text-cream/60 opacity-65",
                  )}
                >
                  <span className="eyebrow text-[0.58rem]">{ch.eyebrow}</span>
                  <span className="font-serif italic">{ch.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom flourish */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-14 pb-10 text-xs text-cream/60">
          <Lotus className="h-8 w-14 text-ember" />
          <span className="eyebrow text-[0.56rem]">Scroll through the five chapters of an evening at {site.name}</span>
        </div>
      </div>

      {/* Mobile & Tablet layout: tactile vertical story sequence */}
      <div className="relative px-6 py-24 sm:px-10 lg:hidden">
        <p className="eyebrow mb-3 text-ember">Chapter 04 · The Dining Room</p>
        <h2 className="display-lg text-cream">
          More Than a Meal. <span className="italic-serif text-ember">A Moment to Remember.</span>
        </h2>

        <div className="mt-12 space-y-12">
          {experienceChapters.map((ch) => {
            const asset = getImage(ch.image);
            if (!asset) return null;
            return (
              <article key={ch.title} className="space-y-4 border-b border-cream/15 pb-10">
                <div className="arch-window relative aspect-[16/10] w-full overflow-hidden bg-cocoa">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="94vw"
                    className="object-cover"
                  />
                </div>
                <p className="eyebrow text-ember">{ch.eyebrow}</p>
                <h3 className="font-display text-2xl text-cream">{ch.title}</h3>
                <p className="text-sm leading-relaxed text-cream/80">{ch.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <MagneticButton href={reserveHref} variant="primary">
            Reserve Your Table
          </MagneticButton>
          <MagneticButton href="/experience" variant="outline">
            Full Experience
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
