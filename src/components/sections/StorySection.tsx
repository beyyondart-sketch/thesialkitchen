"use client";

import Image from "next/image";
import { images } from "@/content/images";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal, Parallax, MaskReveal, DrawOnScroll } from "@/components/motion/Reveal";
import { Vine } from "@/components/art/Vine";
import { Lotus, Paisley, Sprig, Divider } from "@/components/art/Illustrations";
import { TLink } from "@/components/ui/TLink";
import { ArrowUpRight } from "lucide-react";

/**
 * SECTION 8 — OUR STORY
 * Warm cream editorial spread with oversized cherry-red typography, asymmetrical
 * arch-masked chef photography, hand-drawn botanical illustrations and the
 * signature burnt-orange vine weaving through the layout.
 */
export function StorySection() {
  const tadka = images["chef-tadka"];
  const spices = images["spices-brass"];
  const tandoor = images["chef-tandoor"];

  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="relative overflow-hidden bg-cream py-24 text-cocoa sm:py-32 lg:py-40"
    >
      {/* Signature travelling burnt-orange vine connecting headline to photographs */}
      <Vine
        variant="vertical"
        className="pointer-events-none absolute left-1/2 top-12 hidden h-[92%] w-44 -translate-x-1/2 opacity-80 lg:block"
      />

      {/* Background botanical watermark */}
      <DrawOnScroll className="pointer-events-none absolute -right-20 top-20 hidden text-cherry/12 lg:block">
        <Paisley className="h-80 w-60" />
      </DrawOnScroll>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Eyebrow + Oversized editorial headline */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Reveal className="mb-5 flex items-center gap-4">
              <span className="eyebrow text-ember">Chapter 01 · Our Philosophy</span>
              <span className="h-px w-12 bg-cherry/35" aria-hidden="true" />
            </Reveal>

            <RevealText
              as="h2"
              id="story-heading"
              className="display-xl text-cherry"
            >
              Every Flavour Has a Story.
            </RevealText>
          </div>

          <DrawOnScroll className="flex items-end justify-start lg:col-span-3 lg:justify-end">
            <Lotus className="h-20 w-28 text-cherry" />
          </DrawOnScroll>
        </div>

        {/* Asymmetrical editorial composition */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Arch-masked chef tempering spices */}
          <div className="relative lg:col-span-5">
            <MaskReveal className="arch-mughal relative aspect-[4/5] w-full bg-cocoa">
              <Parallax speed={12} className="relative h-full w-full">
                <Image
                  src={tadka.src}
                  alt={tadka.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="object-cover"
                />
              </Parallax>
            </MaskReveal>

            {/* Overlapping editorial caption */}
            <div className="mt-4 flex items-baseline justify-between border-b border-cocoa/15 pb-3 text-xs">
              <span className="eyebrow text-[0.6rem] text-cherry">Fig. 01 — The Tadka</span>
              <span className="italic-serif text-base text-cocoa/80">
                Mustard seed, curry leaf &amp; Kashmiri chilli in hot ghee
              </span>
            </div>
          </div>

          {/* Column 2: Editorial narrative + Discover Our Story link + secondary photos */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <Reveal className="space-y-6">
              <p data-stagger className="lede text-cocoa">
                From the fragrant kitchens of India to the warmth of our table, every dish carries generations of tradition, carefully selected spices and a passion for bringing people together.
              </p>

              <p data-stagger className="text-base leading-relaxed text-cocoa/80">
                At <em className="italic-serif text-lg text-cherry">The Sial Kitchen</em>, every evening is conceived as an intimate gathering — a celebration of food, warmth and unhurried conversation inspired by the royal courtyards of India. We built our dining room in that image: a place where whole spices are toasted at dawn, dough is slapped onto the blistering walls of a clay tandoor, and copper pots arrive at the table sealed in saffron steam.
              </p>

              <div data-stagger className="pt-3">
                <TLink
                  href="/story"
                  data-cursor="Read"
                  className="group inline-flex items-center gap-4 border-b border-cherry pb-2 text-xs font-semibold uppercase tracking-[0.28em] text-cherry transition-colors hover:border-ember hover:text-ember"
                >
                  <span>Discover Our Story</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </TLink>
              </div>
            </Reveal>

            {/* Staggered asymmetric pair: brass spice bowls + glowing tandoor */}
            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-6">
                <MaskReveal className="arch-window relative aspect-[4/5] w-full bg-cocoa">
                  <Parallax speed={-10} className="relative h-full w-full">
                    <Image
                      src={spices.src}
                      alt={spices.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 80vw"
                      className="object-cover"
                    />
                  </Parallax>
                </MaskReveal>
                <p className="mt-3 text-xs text-cocoa/70">
                  <span className="eyebrow text-[0.58rem] text-ember">Fig. 02</span> · Hand-selected saffron, green cardamom &amp; star anise.
                </p>
              </div>

              <div className="sm:col-span-6">
                <DrawOnScroll className="mb-6 flex justify-end text-ember">
                  <Sprig className="h-24 w-20" />
                </DrawOnScroll>
                <MaskReveal className="relative aspect-[3/2] w-full overflow-hidden bg-cocoa">
                  <Parallax speed={10} className="relative h-full w-full">
                    <Image
                      src={tandoor.src}
                      alt={tandoor.alt}
                      fill
                      sizes="(min-width: 1024px) 24vw, 85vw"
                      className="object-cover"
                    />
                  </Parallax>
                </MaskReveal>
                <p className="mt-3 text-xs text-cocoa/70">
                  <span className="eyebrow text-[0.58rem] text-ember">Fig. 03</span> · Breads pulled blistered from our 480°C clay oven.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DrawOnScroll className="mt-20 flex justify-center text-cherry/60">
          <Divider className="h-6 w-64" />
        </DrawOnScroll>
      </div>
    </section>
  );
}
