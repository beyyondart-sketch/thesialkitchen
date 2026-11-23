"use client";

import { useState, useCallback } from "react";
import { reviews, housePromise } from "@/content/reviews";
import { site } from "@/config/site";
import { RevealText } from "@/components/motion/RevealText";
import { Lotus, Divider } from "@/components/art/Illustrations";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * SECTION 15 — GUEST TESTIMONIALS & HOUSE PROMISE
 * Strictly adheres to the authenticity rule:
 * - Only displays genuine customer reviews, ratings and review counts when
 *   provided in `src/content/reviews.ts` and `src/config/site.ts`.
 * - Never invents customer testimonials or claims unverified Google ratings.
 * - When `reviews` is empty, the carousel gracefully presents the four pillars
 *   of the Mehfil House Promise, with full keyboard & button navigation.
 */
export function TestimonialsSection() {
  const hasGenuineReviews = reviews.length > 0;
  const count = hasGenuineReviews ? reviews.length : housePromise.length;
  const [index, setIndex] = useState(0);

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      onKeyDown={onKeyDown}
      className="relative overflow-hidden bg-cream py-24 text-cocoa sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-center text-center">
          <Lotus className="h-12 w-20 text-ember" />
          <p className="eyebrow mt-4 text-cherry">
            {hasGenuineReviews ? "Words from Our Guests" : `The ${site.name} Vow · Hospitality Principles`}
          </p>
          <RevealText as="h2" id="testimonials-heading" className="display-md mt-3 text-cherry">
            {hasGenuineReviews ? "Voices Around the Table." : "Four Promises We Keep Every Evening."}
          </RevealText>

          {site.reviews.aggregate ? (
            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-cocoa/70">
              Rated {site.reviews.aggregate.ratingValue} / 5 from {site.reviews.aggregate.reviewCount} verified reviews on{" "}
              {site.reviews.aggregate.source}
            </p>
          ) : null}
        </div>

        {/* Carousel stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={hasGenuineReviews ? "Guest reviews" : "House hospitality promises"}
          className="relative mx-auto mt-12 max-w-4xl border border-cherry/20 bg-ivory/70 px-8 py-14 text-center sm:px-16 sm:py-20"
        >
          {/* Oversized decorative quotation marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-8xl leading-none text-cherry/20 sm:text-9xl"
          >
            “
          </span>

          <div aria-live="polite" className="-mt-8">
            {hasGenuineReviews ? (
              <>
                <blockquote className="font-serif text-2xl italic leading-relaxed text-cocoa sm:text-4xl">
                  {reviews[index].quote}
                </blockquote>
                <p className="eyebrow mt-8 text-cherry">
                  — {reviews[index].author}
                  {reviews[index].source ? ` · ${reviews[index].source}` : ""}
                </p>
              </>
            ) : (
              <>
                <p className="eyebrow mb-3 text-ember">
                  Promise 0{index + 1} of 0{count}
                </p>
                <h3 className="font-display text-3xl text-cherry sm:text-4xl">
                  {housePromise[index].title}
                </h3>
                <p className="mx-auto mt-5 max-w-2xl font-serif text-2xl italic leading-relaxed text-cocoa/90 sm:text-3xl">
                  {housePromise[index].text}
                </p>
              </>
            )}
          </div>

          <Divider className="mx-auto mt-10 h-5 w-48 text-cherry/50" />

          {/* Accessible controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center border border-cherry/30 text-cherry transition-colors hover:border-cherry hover:bg-cherry hover:text-cream"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
              {Array.from({ length: count }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 rotate-45 border border-cherry transition-colors ${
                    i === index ? "bg-cherry" : "bg-transparent hover:bg-cherry/30"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center border border-cherry/30 text-cherry transition-colors hover:border-cherry hover:bg-cherry hover:text-cream"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
