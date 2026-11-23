"use client";

import { useState, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { menu, dietaryLabels, type Dietary } from "@/content/menu";
import { site, reserveHref } from "@/config/site";
import { formatPrice, cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Lotus, Rosette, Divider, Palace } from "@/components/art/Illustrations";
import { Download, Sparkles } from "lucide-react";

function SpiceIndicator({ level = 0 }: { level?: 0 | 1 | 2 | 3 }) {
  if (!level) return null;
  const titles = ["Mild", "Gentle spice", "Medium spice", "Fiery"];
  return (
    <span
      className="inline-flex items-center gap-1"
      title={`Spice level: ${titles[level]}`}
      aria-label={`Spice level: ${titles[level]}`}
    >
      {Array.from({ length: level }, (_, i) => (
        <span key={i} className="h-2 w-2 rotate-45 bg-ember" aria-hidden="true" />
      ))}
    </span>
  );
}

/**
 * SECTION 10 — EXTRAORDINARY INTERACTIVE PRINTED-MENU SHOWCASE
 * Inspired by a hand-bound royal dining menu:
 * - Interactive category filter tabs (All + 8 categories)
 * - Quick dietary filter (All / Vegetarian / Vegan / Gluten-Free)
 * - Smooth GSAP transitions when switching categories
 * - Dotted leader lines, native Hindi/Urdu subtitles, spice & allergen notes
 * - Optional downloadable PDF menu button when `site.menuPdf` is set.
 */
export function InteractiveMenu() {
  const [activeCat, setActiveCat] = useState<string>("all");
  const [dietFilter, setDietFilter] = useState<Dietary | "ALL">("ALL");
  const listRef = useRef<HTMLDivElement>(null);

  const switchCategory = (id: string) => {
    setActiveCat(id);
    const el = listRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" },
    );
  };

  const visibleCategories = menu
    .filter((cat) => activeCat === "all" || cat.id === activeCat)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) =>
        dietFilter === "ALL" ? true : item.dietary?.includes(dietFilter),
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <section aria-label="Restaurant Menu" className="relative bg-cream py-16 text-cocoa sm:py-24">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Sticky Category & Dietary Filter Bar */}
        <div className="sticky top-[68px] z-30 -mx-6 border-y border-cherry/20 bg-cream/95 px-6 py-4 backdrop-blur-md sm:mx-0 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCat === "all"}
                onClick={() => switchCategory("all")}
                className={cn(
                  "shrink-0 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-colors",
                  activeCat === "all"
                    ? "bg-cherry text-cream"
                    : "border border-cocoa/20 text-cocoa hover:border-cherry hover:text-cherry",
                )}
              >
                All Courses
              </button>
              {menu.map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchCategory(cat.id)}
                    className={cn(
                      "shrink-0 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-colors",
                      active
                        ? "bg-cherry text-cream"
                        : "border border-cocoa/20 text-cocoa hover:border-cherry hover:text-cherry",
                    )}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            {/* Dietary filter pills */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by dietary requirement">
              {(["ALL", "V", "VG", "GF"] as const).map((d) => {
                const active = dietFilter === d;
                const label = d === "ALL" ? "All Diets" : `${d} · ${dietaryLabels[d]}`;
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDietFilter(d)}
                    className={cn(
                      "px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] transition-colors",
                      active
                        ? "bg-cocoa text-cream"
                        : "border border-cocoa/20 text-cocoa/80 hover:border-cocoa",
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Luxury Printed Menu Folio */}
        <div
          ref={listRef}
          className="relative mt-12 border border-cherry/30 bg-ivory/80 p-6 shadow-sm sm:p-12 lg:p-16"
        >
          {/* Inner double hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-ember/30 sm:inset-4"
          />
          <Rosette className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 text-cherry/6" />

          {/* Menu Folio Header */}
          <div className="relative border-b border-cherry/20 pb-10 text-center">
            <Lotus className="mx-auto h-12 w-20 text-ember" />
            <p className="eyebrow mt-3 text-cherry">
              {site.name} · Bill of Fare
            </p>
            <p className="italic-serif mt-2 text-lg text-cocoa/75">
              Whole spices roasted each dawn · Breads baked to order in our 480°C clay tandoor
            </p>

            {site.menuPdf ? (
              <div className="mt-6">
                <a
                  href={site.menuPdf}
                  download
                  className="inline-flex items-center gap-2 border border-cherry px-5 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cherry transition-colors hover:bg-cherry hover:text-cream"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Printed Menu (PDF)</span>
                </a>
              </div>
            ) : null}
          </div>

          {/* Menu Sections */}
          <div className="relative space-y-20 pt-12">
            {visibleCategories.map((cat, cIdx) => (
              <section key={cat.id} id={cat.id} aria-labelledby={`cat-${cat.id}`}>
                {/* Category header with Indian motif */}
                <div className="flex flex-col items-center text-center">
                  <span className="eyebrow text-[0.6rem] text-ember">
                    Course 0{cIdx + 1} · {cat.native}
                  </span>
                  <h2
                    id={`cat-${cat.id}`}
                    className="mt-2 font-display text-4xl text-cherry sm:text-5xl"
                  >
                    {cat.title}
                  </h2>
                  <p className="mt-2 max-w-xl font-serif text-lg italic text-cocoa/80">
                    {cat.intro}
                  </p>
                  <Divider className="mt-5 h-5 w-48 text-cherry/50" />
                </div>

                {/* 2-Column Printed Menu Dish Grid */}
                <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-2">
                  {cat.items.map((item) => (
                    <article
                      key={item.id}
                      className="group relative flex flex-col justify-between border-b border-cocoa/10 pb-6"
                    >
                      <div>
                        {/* Title + Dotted leader + Price */}
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-display text-2xl text-cocoa transition-colors group-hover:text-cherry">
                            {item.name}
                          </h3>
                          {item.signature ? (
                            <span
                              title={`${site.name} Signature Dish`}
                              className="inline-flex items-center gap-1 bg-cherry px-2 py-0.5 text-[0.54rem] font-semibold uppercase tracking-[0.2em] text-cream"
                            >
                              <Sparkles className="h-2.5 w-2.5 text-ember" />
                              Signature
                            </span>
                          ) : null}
                          <span className="leader" aria-hidden="true" />
                          <span className="font-display text-2xl text-cherry">
                            {formatPrice(item.price)}
                          </span>
                        </div>

                        {/* Story note if present */}
                        {item.note ? (
                          <p className="italic-serif mt-0.5 text-sm text-ember">
                            {item.note}
                          </p>
                        ) : null}

                        {/* Description */}
                        <p className="mt-2 text-sm leading-relaxed text-cocoa/80">
                          {item.description}
                        </p>
                      </div>

                      {/* Dietary badges · Spice diamonds · Allergen disclosure */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.dietary?.map((d) => (
                            <span
                              key={d}
                              title={dietaryLabels[d]}
                              className="border border-cherry/35 px-2 py-0.5 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-cherry"
                            >
                              {d}
                            </span>
                          ))}
                          <SpiceIndicator level={item.spice} />
                        </div>

                        {item.allergens?.length ? (
                          <span className="text-[0.65rem] text-cocoa/60">
                            Allergens: {item.allergens.join(", ")}
                          </span>
                        ) : (
                          <span className="text-[0.65rem] text-cocoa/50">
                            No major allergens declared
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Menu Folio Footer Legend & Allergen Notice */}
          <div className="relative mt-20 border-t border-cherry/25 pt-10 text-center">
            <Palace className="mx-auto h-20 w-36 text-cherry/60" />
            <div className="mt-4 flex flex-wrap justify-center gap-6 text-xs text-cocoa/75">
              <span>
                <strong className="text-cherry">V</strong> Vegetarian
              </span>
              <span>
                <strong className="text-cherry">VG</strong> Vegan
              </span>
              <span>
                <strong className="text-cherry">VGO</strong> Vegan on Request
              </span>
              <span>
                <strong className="text-cherry">GF</strong> Gluten-Free
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rotate-45 bg-ember" /> Spice Warmth (1–3)
              </span>
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-cocoa/65">
              Please inform your server of any allergy or dietary requirement when ordering. Because our kitchen roasts whole spices and bakes fresh breads in a shared clay tandoor, we cannot guarantee the complete absence of trace allergens.
            </p>
            <div className="mt-8">
              <MagneticButton href={reserveHref} variant="primary">
                Reserve Your Table
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
