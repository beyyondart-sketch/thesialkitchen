import type { Metadata } from "next";
import { site } from "@/config/site";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description: `Book your table at ${site.name} — ${site.descriptor}. Choose your date, seating time and party size.`,
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <div className="pt-12 bg-cocoa">
      <ReservationSection />
      <ContactSection />
    </div>
  );
}
