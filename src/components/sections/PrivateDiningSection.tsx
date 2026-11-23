"use client";

import { useActionState } from "react";
import Image from "next/image";
import { occasions } from "@/content/collections";
import { images } from "@/content/images";
import { site } from "@/config/site";
import { submitEnquiry } from "@/app/actions";
import { initialFormState } from "@/lib/validation";
import { toISODate } from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal, MaskReveal, DrawOnScroll } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Lotus, Paisley, Rosette, ArchOutline } from "@/components/art/Illustrations";

/**
 * SECTION 14 — PRIVATE DINING & CELEBRATIONS
 * Rich cherry-red section dedicated to special occasions, featuring warm cream
 * typography, original floral illustrations, restaurant photography and a
 * server-validated private dining enquiry form.
 */
export function PrivateDiningSection({ showFullForm = true }: { showFullForm?: boolean }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialFormState);
  const tableImg = images["interior-table"];
  const minDate = toISODate(new Date());

  return (
    <section
      id="private-dining"
      aria-labelledby="private-dining-heading"
      className="relative overflow-hidden bg-cherry py-24 text-cream sm:py-32 lg:py-40"
    >
      <div className="grain-local" />
      <Rosette className="pointer-events-none absolute -left-32 top-16 h-96 w-96 text-cream/8" />
      <Paisley className="pointer-events-none absolute -right-12 bottom-16 h-72 w-56 text-ember/20" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4 text-ember">Chapter 06 · Private Dining &amp; Celebrations</p>
            <RevealText as="h2" id="private-dining-heading" className="display-xl text-cream">
              Good Food. Great Company. Beautiful Memories.
            </RevealText>
          </div>
          <div className="lg:col-span-4">
            <p className="lede text-cream/85">
              From candlelit tables for two to forty guests feasting behind carved jali screens — let us dress the room for your occasion.
            </p>
          </div>
        </div>

        {/* Photographic showcase + 6 Occasions */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Arch-framed celebratory table */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[480px]">
              <ArchOutline
                className="pointer-events-none absolute -inset-3 z-20 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-ember/75"
                strokeWidth={1.1}
                preserveAspectRatio="none"
              />
              <MaskReveal className="arch-mughal relative aspect-[4/5] w-full bg-cocoa">
                <Image
                  src={tableImg.src}
                  alt={tableImg.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="object-cover"
                />
              </MaskReveal>
            </div>
            <DrawOnScroll className="mt-6 flex items-center justify-between border-t border-cream/20 pt-4 text-xs text-cream/80">
              <span className="eyebrow text-[0.58rem] text-ember">The Jharokha Room</span>
              <Lotus className="h-7 w-12 text-ember" />
              <span className="italic-serif text-base">Seated up to 40 guests</span>
            </DrawOnScroll>
          </div>

          {/* 6 Occasion pillars */}
          <div className="lg:col-span-7">
            <Reveal className="grid grid-cols-1 gap-px bg-cream/20 sm:grid-cols-2">
              {occasions.map((occ, idx) => (
                <div
                  key={occ.title}
                  data-stagger
                  className="group bg-cherry p-8 transition-colors duration-300 hover:bg-cherry-deep"
                >
                  <span className="font-serif text-sm italic text-ember">0{idx + 1}</span>
                  <h3 className="mt-2 font-display text-2xl text-cream group-hover:text-ember">
                    {occ.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/80">{occ.text}</p>
                </div>
              ))}
            </Reveal>

            {!showFullForm ? (
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton href="/private-dining#enquiry" variant="cream" cursorLabel="Enquire">
                  Enquire for Private Dining
                </MagneticButton>
                <a
                  href={`mailto:${site.contact.eventsEmail}`}
                  className="eyebrow border-b border-cream/40 pb-1 text-cream hover:border-ember hover:text-ember"
                >
                  Or email {site.contact.eventsEmail}
                </a>
              </div>
            ) : null}
          </div>
        </div>

        {/* Private Dining Enquiry Form */}
        {showFullForm ? (
          <div
            id="enquiry"
            className="mt-20 border border-cream/25 bg-cherry-deep/75 p-8 sm:p-12 lg:p-16"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow text-ember">Private Events Desk</p>
                <h3 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
                  Plan Your Celebration
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">
                  Tell us about your gathering and our events curator will craft a bespoke feasting menu, drinks pairing and room layout.
                </p>
                <div className="mt-6 space-y-2 border-t border-cream/15 pt-5 text-xs text-cream/75">
                  <p>
                    <span className="eyebrow text-[0.56rem] text-ember">Direct Events Line:</span>{" "}
                    <a href={`tel:${site.contact.phone}`} className="underline">
                      {site.contact.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="eyebrow text-[0.56rem] text-ember">Email:</span>{" "}
                    <a href={`mailto:${site.contact.eventsEmail}`} className="underline">
                      {site.contact.eventsEmail}
                    </a>
                  </p>
                </div>
              </div>

              <form action={action} noValidate className="space-y-6 lg:col-span-8">
                <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <label htmlFor="enq-name" className="eyebrow block text-[0.6rem] text-cream/80">
                      Your Name *
                    </label>
                    <input
                      id="enq-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Aarav Mehta"
                      aria-invalid={Boolean(state.fieldErrors?.name)}
                      className="field text-cream"
                    />
                    {state.fieldErrors?.name ? (
                      <p className="mt-1 text-xs text-ember">{state.fieldErrors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="enq-email" className="eyebrow block text-[0.6rem] text-cream/80">
                      Email Address *
                    </label>
                    <input
                      id="enq-email"
                      name="email"
                      type="email"
                      required
                      placeholder="aarav@domain.com"
                      aria-invalid={Boolean(state.fieldErrors?.email)}
                      className="field text-cream"
                    />
                    {state.fieldErrors?.email ? (
                      <p className="mt-1 text-xs text-ember">{state.fieldErrors.email}</p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="enq-phone" className="eyebrow block text-[0.6rem] text-cream/80">
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+44 7700 900000"
                      aria-invalid={Boolean(state.fieldErrors?.phone)}
                      className="field text-cream"
                    />
                    {state.fieldErrors?.phone ? (
                      <p className="mt-1 text-xs text-ember">{state.fieldErrors.phone}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="enq-type" className="eyebrow block text-[0.6rem] text-cream/80">
                      Occasion *
                    </label>
                    <select
                      id="enq-type"
                      name="eventType"
                      required
                      defaultValue="Birthday Celebration"
                      aria-invalid={Boolean(state.fieldErrors?.eventType)}
                      className="field text-cream"
                    >
                      {occasions.map((o) => (
                        <option key={o.title} value={o.title}>
                          {o.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enq-date" className="eyebrow block text-[0.6rem] text-cream/80">
                      Preferred Date *
                    </label>
                    <input
                      id="enq-date"
                      name="eventDate"
                      type="date"
                      min={minDate}
                      required
                      defaultValue={minDate}
                      aria-invalid={Boolean(state.fieldErrors?.eventDate)}
                      className="field text-cream"
                    />
                    {state.fieldErrors?.eventDate ? (
                      <p className="mt-1 text-xs text-ember">{state.fieldErrors.eventDate}</p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="enq-guests" className="eyebrow block text-[0.6rem] text-cream/80">
                      Estimated Guests *
                    </label>
                    <input
                      id="enq-guests"
                      name="guests"
                      type="number"
                      min={2}
                      max={200}
                      defaultValue={16}
                      required
                      aria-invalid={Boolean(state.fieldErrors?.guests)}
                      className="field text-cream"
                    />
                    {state.fieldErrors?.guests ? (
                      <p className="mt-1 text-xs text-ember">{state.fieldErrors.guests}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-message" className="eyebrow block text-[0.6rem] text-cream/80">
                    Tell Us About Your Event (Dietary Needs, Menu Ideas, Timings)
                  </label>
                  <textarea
                    id="enq-message"
                    name="message"
                    rows={3}
                    placeholder="We would love a family-style feasting menu with vegetarian options and a welcome cocktail…"
                    className="field text-cream"
                  />
                </div>

                {state.message ? (
                  <div
                    role="status"
                    className="border border-ember/60 bg-cocoa-deep/90 p-4 text-xs leading-relaxed text-cream"
                  >
                    {state.message}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-cream/65">
                    Server-validated enquiry · When no Supabase backend is connected, submissions run in clearly labelled demo mode.
                  </p>
                  <MagneticButton type="submit" disabled={pending} variant="cream">
                    {pending ? "Sending Enquiry…" : "Send Private Dining Enquiry"}
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
