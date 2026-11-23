import type { Metadata } from "next";
import { site } from "@/config/site";
import { ContactSection } from "@/components/sections/ContactSection";
import { ReservationSection } from "@/components/sections/ReservationSection";

export const metadata: Metadata = {
  title: "Contact, Location & Opening Hours",
  description: `Find ${site.name}, view our opening hours, get directions, reserve a table or contact our dining room and private events team.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection />
      <ReservationSection />
    </div>
  );
}
