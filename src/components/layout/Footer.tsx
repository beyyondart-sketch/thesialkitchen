"use client";

import { useActionState, useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { site, navigation, reserveHref, orderHref, directionsUrl } from "@/config/site";
import { subscribeNewsletter } from "@/app/actions";
import { initialFormState } from "@/lib/validation";
import { groupedHours } from "@/lib/utils";
import { TLink } from "@/components/ui/TLink";
import { Lotus, Palace, Peacock, Rosette, Divider } from "@/components/art/Illustrations";
import { ArrowUpRight } from "lucide-react";

/**
 * EXTRAORDINARY OVERSIZED CHERRY-RED FOOTER
 * - Newsletter invitation with server-side validation
 * - Navigation, opening hours, contact & social links
 * - Hand-drawn Indian architectural & botanical line artwork
 * - Full-bleed editorial wordmark spanning the screen width
 * - Closing line "Come Hungry. Leave with a Story." with a scroll-triggered reveal
 */
export function Footer() {
  const root = useRef<HTMLElement>(null);
  const [state, action, pending] = useActionState(subscribeNewsletter, initialFormState);
  const hours = groupedHours();

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(el.querySelectorAll("[data-footer-word]"), {
          yPercent: 105,
          duration: 1.3,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
        });
        gsap.from(el.querySelector("[data-footer-brand]"), {
          yPercent: 40,
          autoAlpha: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el.querySelector("[data-footer-brand]"), start: "top 95%", toggleActions: "play none none reverse" },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden bg-cherry text-cream">
      <div className="grain-local" />
      <Rosette className="pointer-events-none absolute -left-36 top-16 h-96 w-96 text-cream/8" />
      <Peacock className="pointer-events-none absolute -right-20 bottom-24 h-96 w-96 text-ember/15" />

      {/* Top ornamental border */}
      <div className="border-b border-cream/15">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10 lg:px-12">
          <span className="eyebrow text-cream/70">{site.name} · {site.descriptor}</span>
          <Lotus className="h-9 w-16 text-ember" />
          <span className="eyebrow hidden text-cream/70 sm:inline">{site.tagline}</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pt-16 pb-12 sm:px-10 lg:px-12 lg:pt-24">
        {/* Newsletter & Final CTA row */}
        <div className="grid grid-cols-1 gap-12 border-b border-cream/15 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4 text-ember">Letters from the Kitchen</p>
            <h2 className="display-md max-w-2xl text-cream">
              Seasonal menus, supper-club invitations &amp; stories from our spice table.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <form action={action} className="space-y-3" noValidate>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <label htmlFor="footer-email" className="eyebrow block text-cream/75">
                Subscribe to the {site.name} Journal
              </label>
              <div className="flex items-end gap-4 border-b border-cream/40 pb-2 focus-within:border-ember">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  placeholder="your.name@domain.com"
                  aria-invalid={Boolean(state.fieldErrors?.email)}
                  className="w-full bg-transparent py-2 text-base text-cream placeholder:text-cream/45 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={pending}
                  className="eyebrow shrink-0 bg-cream px-5 py-3 text-cherry transition-colors hover:bg-ember hover:text-cream disabled:opacity-50"
                >
                  {pending ? "Sending…" : "Join"}
                </button>
              </div>
              {state.message ? (
                <p
                  role="status"
                  className="text-xs text-cream/90"
                >
                  {state.message}
                </p>
              ) : (
                <p className="text-xs text-cream/55">
                  Occasional letters only. Unsubscribe with one click.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Columns: Navigation · Hours · Contact · Social & Policies */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-ember">Explore</p>
            <ul className="space-y-3 font-serif text-2xl">
              {navigation.map((item) => (
                <li key={item.href}>
                  <TLink
                    href={item.href}
                    className="inline-flex items-center gap-2 text-cream/90 transition-colors hover:text-ember"
                  >
                    <span>{item.label}</span>
                  </TLink>
                </li>
              ))}
              <li>
                <TLink href="/reservations" className="inline-flex items-center gap-2 text-ember hover:underline">
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="h-4 w-4" />
                </TLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-ember">Opening Hours</p>
            <ul className="space-y-2.5 text-sm">
              {hours.map((g) => (
                <li key={g.days} className="flex justify-between gap-4 border-b border-cream/10 pb-2">
                  <span className="text-cream/70">{g.days}</span>
                  <span className="font-medium text-cream">{g.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-cream/65">
              Last kitchen seating {site.booking.lastSeatingBeforeClose} minutes before close.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-ember">Find Us</p>
            <address className="not-italic text-sm leading-relaxed text-cream/85">
              <p className="font-serif text-xl text-cream">{site.name}</p>
              <p>{site.contact.streetAddress}</p>
              <p>
                {site.contact.locality}, {site.contact.postalCode}
              </p>
            </address>
            <div className="mt-4 space-y-1.5 text-sm">
              <a href={`tel:${site.contact.phone}`} className="block hover:text-ember">
                {site.contact.phoneDisplay}
              </a>
              <a href={`mailto:${site.contact.email}`} className="block hover:text-ember">
                {site.contact.email}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.22em]">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-ember pb-1 text-cream hover:text-ember"
              >
                Get Directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <TLink
                href={orderHref}
                className="inline-flex items-center gap-1 border-b border-cream/40 pb-1 text-cream hover:border-ember hover:text-ember"
              >
                Order Online <ArrowUpRight className="h-3.5 w-3.5" />
              </TLink>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-3">
            <div>
              <p className="eyebrow mb-5 text-ember">Follow &amp; Connect</p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-ember"
                  >
                    <span>Instagram · {site.social.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                {site.social.facebook ? (
                  <li>
                    <a
                      href={site.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-ember"
                    >
                      <span>Facebook</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ) : null}
                <li>
                  <TLink href={reserveHref} className="inline-flex items-center gap-2 hover:text-ember">
                    <span>Table Reservations</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TLink>
                </li>
                <li>
                  <TLink href="/private-dining#enquiry" className="inline-flex items-center gap-2 hover:text-ember">
                    <span>Private Dining Enquiries</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TLink>
                </li>
              </ul>
            </div>

            <Palace className="mt-8 h-28 w-44 text-cream/35" />
          </div>
        </div>

        {/* Closing line */}
        <div className="py-10 text-center">
          <Divider className="mx-auto mb-6 h-5 w-48 text-ember" />
          <p
            className=" flex flex-wrap justify-center gap-x-[0.28em] font-serif text-3xl italic text-cream sm:text-5xl"
            aria-label={site.closingLine}
          >
            {site.closingLine.split(" ").map((word, i) => (
              <span key={i} className="line-mask" aria-hidden="true">
                <span data-footer-word>{word}</span>
              </span>
            ))}
          </p>
        </div>

        {/* Enormous screen-spanning editorial wordmark */}
        <div className="overflow-hidden border-t border-cream/15 pt-6">
          <p
            data-footer-brand
            aria-hidden="true"
            className="select-none text-center font-display text-[11.5vw] uppercase leading-[0.86] tracking-[-0.03em] text-cream/95"
          >
            {site.name}
          </p>
        </div>

        {/* Legal & Accessibility bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} — {site.descriptor}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <TLink href="/privacy" className="hover:text-cream">
              Privacy Policy
            </TLink>
            <TLink href="/accessibility" className="hover:text-cream">
              Accessibility Statement
            </TLink>
            <TLink href="/contact" className="hover:text-cream">
              Allergens &amp; Dietary Info
            </TLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
