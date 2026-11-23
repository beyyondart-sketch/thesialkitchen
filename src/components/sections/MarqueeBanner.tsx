"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const WORDS = ["TRADITION", "SPICE", "CULTURE", "CRAFT", "FLAVOUR", "TOGETHERNESS"] as const;

function MarqueeTrack({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center justify-around gap-8 pr-8 sm:gap-12 sm:pr-12"
    >
      {WORDS.map((word) => (
        <span key={word} className="inline-flex items-center gap-8 sm:gap-12">
          <span className="font-display text-xl tracking-[0.26em] sm:text-2xl">{word}</span>
          <span className="text-ember group-data-[variant=ember]:text-cherry" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * SECTION 7 — ANIMATED MARQUEE
 * Continuously moving horizontal marquee directly below the hero.
 * Pauses on hover/focus and features an explicit accessible pause button.
 */
export function MarqueeBanner({ variant = "cherry" }: { variant?: "cherry" | "ember" }) {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="marquee"
      aria-label="Brand pillars"
      data-variant={variant}
      className={cn(
        "group relative overflow-hidden border-y border-cream/15 py-4 text-cream",
        variant === "cherry" ? "bg-cherry" : "bg-ember text-cream",
        paused && "marquee-paused",
      )}
    >
      <div
        className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
        style={{ "--marquee-duration": "34s" } as React.CSSProperties}
      >
        <MarqueeTrack />
        <MarqueeTrack ariaHidden />
        <MarqueeTrack ariaHidden />
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Resume scrolling banner" : "Pause scrolling banner"}
        className="sr-only focus:not-sr-only focus:absolute focus:right-3 focus:top-1/2 focus:-translate-y-1/2 focus:bg-cocoa focus:px-3 focus:py-1.5 focus:text-[0.6rem] focus:uppercase focus:tracking-widest focus:text-cream"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}
