"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { gallery, type GalleryItem } from "@/content/collections";
import { getImage } from "@/content/images";
import { RevealText } from "@/components/motion/RevealText";
import { MaskReveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Lotus } from "@/components/art/Illustrations";
import { cn } from "@/lib/utils";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const CATEGORIES = ["All", "Food", "Interiors", "Kitchen", "Ingredients", "Gatherings"] as const;

/**
 * SECTION 13 — CREATIVE EDITORIAL GALLERY
 * Unconventional magazine masonry mixing portrait, landscape and arch-masked
 * frames with smooth hover animations and a full-screen keyboard-accessible lightbox.
 */
export function GallerySection({ limit, showFilters = false }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = gallery.filter((g) => (filter === "All" ? true : g.category === filter));
  const items: GalleryItem[] = limit ? filtered.slice(0, limit) : filtered;

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length],
  );
  const next = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, close, prev, next]);

  // Asymmetric 12-column editorial layout map
  const spanClasses = [
    "lg:col-span-7 aspect-[16/10]",
    "lg:col-span-5 aspect-[4/5] arch-mughal",
    "lg:col-span-4 aspect-[4/5]",
    "lg:col-span-4 aspect-square arch-window",
    "lg:col-span-4 aspect-[4/5]",
    "lg:col-span-5 aspect-[4/5] arch-window",
    "lg:col-span-7 aspect-[16/10]",
    "lg:col-span-6 aspect-[16/10]",
    "lg:col-span-6 aspect-[16/10]",
  ];

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;
  const activeAsset = activeItem ? getImage(activeItem.image) : null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-cream py-24 text-cocoa sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-cocoa/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-3 text-ember">Chapter 05 · Visual Anthology</p>
            <RevealText as="h2" id="gallery-heading" className="display-lg text-cherry">
              Frames from The Sial Kitchen.
            </RevealText>
          </div>

          {showFilters ? (
            <div role="tablist" aria-label="Filter gallery by category" className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(cat);
                      setLightboxIdx(null);
                    }}
                    className={cn(
                      "px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-colors",
                      active
                        ? "bg-cherry text-cream"
                        : "border border-cocoa/20 text-cocoa hover:border-cherry hover:text-cherry",
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          ) : (
            <MagneticButton href="/gallery" variant="outline" cursorLabel="Gallery">
              View Full Gallery
            </MagneticButton>
          )}
        </div>

        {/* Unconventional Editorial Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {items.map((entry, idx) => {
            const asset = getImage(entry.image);
            if (!asset) return null;
            const layout = spanClasses[idx % spanClasses.length];
            return (
              <figure
                key={`${entry.image}-${idx}`}
                className={cn("group relative flex flex-col", layout.split(" ")[0])}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  data-cursor="Expand"
                  aria-label={`Open photograph: ${entry.caption}`}
                  className="relative block w-full text-left focus:outline-none"
                >
                  <MaskReveal
                    className={cn(
                      "relative w-full overflow-hidden bg-cocoa",
                      layout.split(" ").slice(1).join(" "),
                    )}
                  >
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 94vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-silk)] group-hover:scale-108"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-deep/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-cherry text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </MaskReveal>
                </button>

                <figcaption className="mt-3 flex items-baseline justify-between border-b border-cocoa/15 pb-2.5 text-xs">
                  <span className="font-serif text-base italic text-cocoa">{entry.caption}</span>
                  <span className="eyebrow text-[0.56rem] text-ember">{entry.category}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX */}
      {lightboxIdx !== null && activeItem && activeAsset ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-cocoa-deep/96 p-6 text-cream backdrop-blur-md sm:p-10"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lotus className="h-7 w-12 text-ember" />
              <span className="eyebrow text-cream/75">
                {lightboxIdx + 1} / {items.length} · {activeItem.category}
              </span>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="inline-flex items-center gap-2 border border-cream/30 px-4 py-2 text-xs uppercase tracking-widest text-cream hover:border-ember hover:text-ember"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative mx-auto my-6 h-[68vh] w-full max-w-5xl">
            <Image
              src={activeAsset.src}
              alt={activeAsset.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-t border-cream/15 pt-4">
            <div>
              <p className="font-display text-2xl text-cream">{activeItem.caption}</p>
              <p className="text-xs text-cream/65">{activeAsset.alt}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="flex h-11 w-11 items-center justify-center border border-cream/30 text-cream hover:border-ember hover:bg-ember"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="flex h-11 w-11 items-center justify-center border border-cream/30 text-cream hover:border-ember hover:bg-ember"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
