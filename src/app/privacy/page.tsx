import type { Metadata } from "next";
import { site } from "@/config/site";
import { Lotus } from "@/components/art/Illustrations";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information when you make a reservation, send a private dining enquiry or subscribe to our newsletter.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-cream pt-36 pb-24 text-cocoa sm:pt-44">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <Lotus className="h-10 w-16 text-ember" />
        <p className="eyebrow mt-4 text-cherry">{site.name} · Legal</p>
        <h1 className="display-md mt-2 text-cherry">Privacy Policy</h1>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-cocoa/60">
          Last updated: November 2026
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-cocoa/85">
          <div>
            <h2 className="font-display text-2xl text-cherry">1. Who We Are</h2>
            <p className="mt-2">
              {site.name} ({site.descriptor}) operates from {site.contact.streetAddress},{" "}
              {site.contact.locality}, {site.contact.postalCode}. For any privacy enquiry, please email{" "}
              <a href={`mailto:${site.contact.email}`} className="text-cherry underline">
                {site.contact.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cherry">2. Information We Collect</h2>
            <p className="mt-2">
              We only collect the personal details you choose to give us when requesting a table reservation, submitting a private dining enquiry or joining our newsletter: your name, email address, telephone number, party size, preferred date/time and any dietary or allergen notes you share.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cherry">3. How We Use Your Details</h2>
            <p className="mt-2">
              Reservation and private dining details are used solely to manage your booking, prepare for your dietary requirements and contact you regarding your visit. Newsletter email addresses are used only to send occasional seasonal announcements and can be unsubscribed at any time.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cherry">4. Storage &amp; Security</h2>
            <p className="mt-2">
              When our database is enabled, form submissions are transmitted over HTTPS and stored in a Row-Level-Security-protected Supabase database accessible only through server-side credentials. We never sell or rent guest data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cherry">5. Your Rights</h2>
            <p className="mt-2">
              You may request a copy, correction or deletion of any personal information we hold about you by writing to{" "}
              <a href={`mailto:${site.contact.email}`} className="text-cherry underline">
                {site.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
