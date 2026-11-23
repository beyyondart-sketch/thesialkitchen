import type { Metadata } from "next";
import { site } from "@/config/site";
import { Lotus } from "@/components/art/Illustrations";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `Digital and physical accessibility information for ${site.name} — ${site.descriptor}.`,
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <section className="bg-cream pt-36 pb-24 text-cocoa sm:pt-44">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <Lotus className="h-10 w-16 text-ember" />
        <p className="eyebrow mt-4 text-cherry">{site.name} · Atithi Devo Bhava</p>
        <h1 className="display-md mt-2 text-cherry">Accessibility Statement</h1>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-cocoa/85">
          <div>
            <h2 className="font-display text-2xl text-cherry">Our Commitment</h2>
            <p className="mt-2">
              At {site.name}, hospitality begins long before you reach our door. Both our website and our dining room are designed so every guest feels welcomed with warmth, dignity and ease.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cherry">Digital Accessibility Features</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Reduced Motion Respect:</strong> All GSAP scroll animations, the opening curtain, custom cursor and marquee automatically respect your operating system’s{" "}
                <code>prefers-reduced-motion</code> setting.
              </li>
              <li>
                <strong>Keyboard Navigation:</strong> The full-screen navigation overlay, gallery lightbox, testimonial carousel, menu category tabs and interactive reservation calendar can all be operated by keyboard (Tab, Enter, Escape and Arrow keys).
              </li>
              <li>
                <strong>Screen Reader &amp; Semantic Structure:</strong> Skip-to-content link, descriptive alt text on all food and interior photography, explicit form labels, live status regions and clear allergen disclosures on every dish.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cherry">In the Dining Room</h2>
            <p className="mt-2">
              If you or anyone in your party would benefit from step-free seating, additional space for a wheelchair or mobility aid, a quieter table, large-print menus or tailored allergen guidance, please mention this in your reservation notes or call us on{" "}
              <a href={`tel:${site.contact.phone}`} className="text-cherry underline">
                {site.contact.phoneDisplay}
              </a>{" "}
              or email{" "}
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
