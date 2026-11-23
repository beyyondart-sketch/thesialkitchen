"use client";

import { site, reserveHref, orderHref, directionsUrl, mapEmbedUrl } from "@/config/site";
import { displayTime } from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal, DrawOnScroll } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Palace, Lotus, Divider } from "@/components/art/Illustrations";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

/**
 * SECTION 17 — CONTACT & LOCATION
 * Editorial restaurant information spread with address, opening hours table,
 * direct contact details, embedded Google Maps frame and quick action buttons.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-cream py-24 text-cocoa sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-cocoa/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-3 text-ember">Chapter 08 · Visit &amp; Connect</p>
            <RevealText as="h2" id="contact-heading" className="display-lg text-cherry">
              Our Doors Are Open.
            </RevealText>
          </div>
          <DrawOnScroll className="text-cherry">
            <Palace className="h-20 w-36" />
          </DrawOnScroll>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Details + Opening hours + Action buttons */}
          <Reveal className="space-y-10 lg:col-span-5">
            <div data-stagger className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-cherry">
                  <MapPin className="h-4 w-4 text-ember" />
                  <h3 className="eyebrow">Address</h3>
                </div>
                <address className="mt-3 not-italic text-base leading-relaxed text-cocoa">
                  <p className="font-serif text-xl font-medium text-cherry">{site.name}</p>
                  <p>{site.contact.streetAddress}</p>
                  <p>
                    {site.contact.locality}, {site.contact.postalCode}
                  </p>
                </address>
                <p className="mt-2 text-xs text-cocoa/60">
                  Editable placeholder address — update in <code>src/config/site.ts</code>
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-cherry">
                  <Phone className="h-4 w-4 text-ember" />
                  <h3 className="eyebrow">Contact</h3>
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  <p>
                    <a
                      href={`tel:${site.contact.phone}`}
                      className="font-serif text-xl text-cocoa underline decoration-ember/50 underline-offset-4 hover:text-cherry"
                    >
                      {site.contact.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-ember" />
                    <a href={`mailto:${site.contact.email}`} className="hover:text-cherry">
                      {site.contact.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Instagram className="h-3.5 w-3.5 text-ember" />
                    <a
                      href={site.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cherry"
                    >
                      {site.social.instagramHandle}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Full 7-day Opening Hours */}
            <div data-stagger className="border border-cherry/20 bg-ivory/75 p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between border-b border-cocoa/15 pb-3">
                <div className="flex items-center gap-2 text-cherry">
                  <Clock className="h-4 w-4 text-ember" />
                  <h3 className="eyebrow">Opening Hours</h3>
                </div>
                <Lotus className="h-6 w-10 text-ember" />
              </div>

              <dl className="divide-y divide-cocoa/10 text-sm">
                {site.hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between py-2.5">
                    <dt className="font-medium text-cocoa">{h.day}</dt>
                    <dd className="font-serif text-base italic text-cocoa/85">
                      {h.open && h.close ? `${displayTime(h.open)} – ${displayTime(h.close)}` : "Closed"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Action buttons: Reserve · Get Directions · Order Online · Instagram */}
            <div id="order" data-stagger className="flex flex-wrap gap-3 pt-2">
              <MagneticButton href={reserveHref} variant="primary">
                Reserve a Table
              </MagneticButton>
              <MagneticButton href={directionsUrl} variant="outline">
                Get Directions
              </MagneticButton>
              <MagneticButton href={orderHref} variant="outline">
                Order Online
              </MagneticButton>
              <MagneticButton href={site.social.instagram} variant="outline">
                Instagram
              </MagneticButton>
            </div>
          </Reveal>

          {/* Right: Architectural Map Frame */}
          <div className="lg:col-span-7">
            <div className="relative h-[440px] w-full overflow-hidden border border-cherry/25 bg-cocoa sm:h-[560px]">
              <iframe
                title={`${site.name} location map`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full contrast-105 saturate-75"
              />
              <div className="pointer-events-none absolute inset-3 border border-cream/30" />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-cocoa/70">
              <span className="eyebrow text-[0.58rem] text-cherry">
                Map Query: {site.contact.mapQuery}
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cherry underline hover:text-ember"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        <DrawOnScroll className="mt-20 flex justify-center text-cherry/50">
          <Divider className="h-6 w-60" />
        </DrawOnScroll>
      </div>
    </section>
  );
}
