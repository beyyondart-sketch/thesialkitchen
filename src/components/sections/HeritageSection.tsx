"use client";

import { RevealText } from "@/components/motion/RevealText";
import { Reveal, DrawOnScroll } from "@/components/motion/Reveal";
import {
  Tiger,
  Peacock,
  Lotus,
  Palace,
  Cardamom,
  Cinnamon,
  Saffron,
  StarAnise,
  Paisley,
  Divider,
} from "@/components/art/Illustrations";
import { Vine } from "@/components/art/Vine";

/**
 * SECTION 11 — INDIAN HERITAGE ILLUSTRATION SECTION
 * An artistic tapestry of original hand-drawn cherry-red and burnt-orange line
 * art on a warm cream background. As the visitor scrolls, every SVG path draws
 * itself onto the page like an artist sketching live.
 */
export function HeritageSection() {
  return (
    <section
      aria-labelledby="heritage-heading"
      className="relative overflow-hidden bg-cream py-28 text-cherry sm:py-36 lg:py-44"
    >
      {/* Decorative double border frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-cherry/20 sm:inset-8 lg:inset-12"
      >
        <div className="absolute inset-1.5 border border-ember/25" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Top lotus & eyebrow */}
        <DrawOnScroll className="flex flex-col items-center text-center">
          <Lotus className="h-16 w-28 text-ember" />
          <p className="eyebrow mt-4 text-cherry">Chapter 03 · Living Heritage</p>
        </DrawOnScroll>

        {/* Oversized headline */}
        <div className="mx-auto mt-6 max-w-5xl text-center">
          <RevealText
            as="h2"
            id="heritage-heading"
            className="display-xl text-cherry"
          >
            Rooted in India. Inspired by Everything.
          </RevealText>
          <Reveal className="mx-auto mt-6 max-w-2xl">
            <p className="lede text-cocoa/85">
              Our dining room is a love letter to the craft guilds, spice routes, palace courtyards and wild botanicals of the subcontinent — drawn by hand and brought to life at the table.
            </p>
          </Reveal>
        </div>

        {/* Travelling horizontal botanical vine */}
        <Vine variant="wave" className="mx-auto my-10 h-20 w-full max-w-5xl" />

        {/* 3-Panel Grand Illustration Tapestry */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Panel I: The Bengal Tiger — Courage & Fire */}
          <DrawOnScroll
            scrub={1}
            start="top 85%"
            end="bottom 55%"
            className="flex flex-col justify-between border border-cherry/25 bg-cream/60 p-8 sm:p-10 lg:col-span-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="eyebrow text-[0.6rem] text-ember">Motif I · The Spirit</span>
              <span className="italic-serif text-base text-cherry">Sher-e-Bangal</span>
            </div>

            <div className="my-8 flex items-center justify-center">
              <Tiger className="h-60 w-60 text-cherry" strokeWidth={1.3} />
            </div>

            <div>
              <h3 className="font-display text-2xl text-cocoa">The Royal Bengal Tiger</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/75">
                Fierce, patient and untamed — a symbol of the intense fire of our tandoor and the bold character of our masalas.
              </p>
            </div>
          </DrawOnScroll>

          {/* Panel II: Palace Arches & Lotus — Royal Architecture */}
          <DrawOnScroll
            scrub={1}
            start="top 85%"
            end="bottom 55%"
            className="flex flex-col justify-between border border-cherry/25 bg-cream/60 p-8 sm:p-10 lg:col-span-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="eyebrow text-[0.6rem] text-ember">Motif II · The Courtyard</span>
              <span className="italic-serif text-base text-cherry">Jharokha &amp; Kamal</span>
            </div>

            <div className="my-8 flex flex-col items-center justify-center gap-4">
              <Palace className="h-48 w-64 text-ember" strokeWidth={1.35} />
              <Lotus className="h-14 w-24 text-cherry" strokeWidth={1.3} />
            </div>

            <div>
              <h3 className="font-display text-2xl text-cocoa">Palace Arches &amp; Sacred Lotus</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/75">
                Inspired by the cusped arches of Jaipur and Lucknow, where every doorway frames a gathering and every lotus welcomes a guest.
              </p>
            </div>
          </DrawOnScroll>

          {/* Panel III: The Indian Peacock — Grace & Celebration */}
          <DrawOnScroll
            scrub={1}
            start="top 85%"
            end="bottom 55%"
            className="flex flex-col justify-between border border-cherry/25 bg-cream/60 p-8 sm:p-10 lg:col-span-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="eyebrow text-[0.6rem] text-ember">Motif III · The Mehfil</span>
              <span className="italic-serif text-base text-cherry">Mayura</span>
            </div>

            <div className="my-8 flex items-center justify-center">
              <Peacock className="h-60 w-64 text-cherry" strokeWidth={1.25} />
            </div>

            <div>
              <h3 className="font-display text-2xl text-cocoa">The Dancing Peacock</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/75">
                Guardian of monsoon gardens and royal banquets — celebrating colour, beauty and the theatre of Indian dining.
              </p>
            </div>
          </DrawOnScroll>
        </div>

        {/* Bottom Botanical Spice Herbarium Strip */}
        <DrawOnScroll
          scrub={1}
          start="top 90%"
          end="bottom 60%"
          className="mt-12 border border-cherry/20 bg-ivory/50 px-6 py-10 sm:px-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-2 border-b border-cherry/15 pb-4 sm:flex-row sm:items-baseline">
            <span className="eyebrow text-cherry">The Spice Herbarium · Drawn from Our Larder</span>
            <span className="italic-serif text-base text-cocoa/75">
              Roasted whole each morning before the doors open
            </span>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            <div className="flex flex-col items-center text-center">
              <Cardamom className="h-20 w-14 text-cherry" />
              <p className="mt-3 font-display text-lg text-cocoa">Green Cardamom</p>
              <p className="text-xs italic text-cocoa/65">Elaichi · Idukki Hills</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <Saffron className="h-20 w-16 text-ember" />
              <p className="mt-3 font-display text-lg text-cocoa">Kashmiri Saffron</p>
              <p className="text-xs italic text-cocoa/65">Kesar · Pampore</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <Cinnamon className="h-20 w-28 text-cherry" />
              <p className="mt-3 font-display text-lg text-cocoa">Cassia &amp; Cinnamon</p>
              <p className="text-xs italic text-cocoa/65">Dalchini · Malabar</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <StarAnise className="h-20 w-20 text-ember" />
              <p className="mt-3 font-display text-lg text-cocoa">Star Anise</p>
              <p className="text-xs italic text-cocoa/65">Chakri Phool · Arunachal</p>
            </div>

            <div className="col-span-2 flex flex-col items-center text-center sm:col-span-1">
              <Paisley className="h-20 w-16 text-cherry" />
              <p className="mt-3 font-display text-lg text-cocoa">Royal Botanicals</p>
              <p className="text-xs italic text-cocoa/65">Rose, Kewra &amp; Fenugreek</p>
            </div>
          </div>
        </DrawOnScroll>

        <DrawOnScroll className="mt-14 flex justify-center text-cherry">
          <Divider className="h-6 w-60" />
        </DrawOnScroll>
      </div>
    </section>
  );
}
