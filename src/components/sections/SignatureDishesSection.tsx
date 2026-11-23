"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { signatures, findMenuItem, dietaryLabels } from "@/content/menu";
import { getImage } from "@/content/images";
import { formatPrice, cn } from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Lotus, Saffron, Rosette, ArchOutline } from "@/components/art/Illustrations";

function SpiceLevel({ level = 0 }: { level?: 0 | 1 | 2 | 3 }) {
  const labels = ["Mild", "Gentle warmth", "Medium spice", "Fiery"];
  return (
    <span className="inline-flex items-center gap-1.5" title={`Spice level: ${labels[level]}`} aria-label={`Spice level: ${labels[level]}`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          aria-hidden="true"
          className={cn(
            "h-2 w-2 rotate-45 border border-ember transition-colors",
            n <= level ? "bg-ember" : "bg-transparent opacity-35",
          )}
        />
      ))}
      <span className="ml-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream/70">{labels[level]}</span>
    </span>
  );
}

/**
 * SECTION 9 — INTERACTIVE SIGNATURE DISHES
 * Desktop: pinned GSAP horizontal exhibition gallery where each dish is framed
 * like a piece of culinary artwork under a palace arch.
 * Mobile / Tablet: touch-friendly horizontal snap showcase.
 */
export function SignatureDishesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const items = signatures
    .map((sig) => {
      const found = findMenuItem(sig.menuId);
      if (!found) return null;
      return {
        ...sig,
        item: found.item,
        category: found.category,
        asset: sig.image ? getImage(sig.image) : undefined,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="signatures-heading"
      className="relative overflow-hidden bg-cocoa text-cream"
    >
      <div className="grain-local" />
      <Rosette className="pointer-events-none absolute -right-32 top-16 h-96 w-96 text-cream/6" />

      <div className="relative flex min-h-dvh flex-col justify-between py-20 lg:py-16">
        {/* Top header bar */}
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-cream/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow mb-3 text-ember">Chapter 02 · Culinary Artwork</p>
              <RevealText as="h2" id="signatures-heading" className="display-lg text-cream">
                Made with Soul. Served with Love.
              </RevealText>
            </div>
            <div className="flex items-center gap-6">
              <p className="hidden max-w-xs text-xs leading-relaxed text-cream/70 sm:block">
                Eight signature plates from our clay tandoor, dum handis and slow-simmered copper pots.
              </p>
              <MagneticButton href="/menu" variant="cherry" cursorLabel="Full Menu">
                Full Menu
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Horizontal Exhibition Track */}
        <div className="mt-10 lg:mt-8">
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-8 overflow-x-auto px-6 pb-6 sm:px-10 lg:w-max lg:overflow-visible lg:px-14"
          >
            {items.map((entry, idx) => {
              const { item, category, asset, story } = entry;
              return (
                <article
                  key={item.id}
                  data-cursor="Explore"
                  className="group relative flex w-[82vw] max-w-[390px] shrink-0 snap-start flex-col justify-between border-l border-cream/15 pl-6 pr-2 transition-colors duration-500 hover:border-ember sm:w-[360px] lg:w-[380px]"
                >
                  {/* Top index & category */}
                  <div>
                    <div className="mb-4 flex items-baseline justify-between">
                      <span className="font-serif text-lg italic text-ember">
                        No. 0{idx + 1} · {category.native}
                      </span>
                      <span className="font-display text-2xl text-cream">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    {/* Arch artwork frame */}
                    <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden">
                      <ArchOutline
                        className="pointer-events-none absolute inset-0 z-20 h-full w-full text-cream/25 transition-colors duration-500 group-hover:text-ember"
                        strokeWidth={1.1}
                        preserveAspectRatio="none"
                      />

                      <div className="arch-mughal relative h-full w-full overflow-hidden bg-cocoa-deep">
                        {asset ? (
                          <Image
                            src={asset.src}
                            alt={asset.alt}
                            fill
                            sizes="(min-width: 1024px) 380px, 82vw"
                            className="object-cover transition-transform duration-700 ease-[var(--ease-silk)] group-hover:scale-110"
                          />
                        ) : (
                          /* Hand-drawn illustration composition when a dish is presented as pure royal line art */
                          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-cherry-deep via-cocoa-deep to-cocoa p-8 text-center">
                            <Rosette className="absolute h-64 w-64 text-ember/15 transition-transform duration-1000 group-hover:rotate-45" />
                            <Saffron className="relative h-24 w-20 text-ember transition-transform duration-500 group-hover:scale-110" />
                            <p className="eyebrow relative mt-4 text-[0.58rem] text-cream/70">
                              {category.title}
                            </p>
                            <p className="italic-serif relative mt-2 text-lg text-cream/90">
                              “{story}”
                            </p>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-deep via-cocoa-deep/20 to-transparent opacity-80" />

                        {/* Hover poetic story reveal */}
                        <div className="absolute inset-x-0 bottom-0 z-20 translate-y-3 p-5 transition-transform duration-500 ease-[var(--ease-silk)] group-hover:translate-y-0">
                          <p className="italic-serif text-base text-ember">“{story}”</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dish title, description & dietary/spice metadata */}
                  <div className="mt-5 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-cream transition-colors group-hover:text-ember sm:text-3xl">
                        {item.name}
                      </h3>
                      {item.dietary?.length ? (
                        <div className="flex gap-1.5">
                          {item.dietary.map((d) => (
                            <span
                              key={d}
                              title={dietaryLabels[d]}
                              className="border border-cream/30 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-cream/85"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <p className="text-sm leading-relaxed text-cream/75">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-cream/10 pt-3">
                      <SpiceLevel level={item.spice ?? 0} />
                      <Lotus className="h-5 w-9 text-ember/70 transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom caption */}
        <div className="mx-auto mt-6 flex w-full max-w-[1440px] items-center justify-between px-6 text-xs text-cream/55 sm:px-10 lg:px-14">
          <span className="eyebrow text-[0.58rem]">Scroll or drag to view all 8 signatures</span>
          <span className="hidden sm:inline">V Vegetarian · VG Vegan · GF Gluten-Free</span>
        </div>
      </div>
    </section>
  );
}
