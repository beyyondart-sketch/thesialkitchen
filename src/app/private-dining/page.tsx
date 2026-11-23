import type { Metadata } from "next";
import { site } from "@/config/site";
import { PrivateDiningSection } from "@/components/sections/PrivateDiningSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Private Dining & Celebrations — The Jharokha Room",
  description: `Host birthdays, corporate dinners, family gatherings, romantic evenings and special events at ${site.name}. Bespoke feasting menus and private dining for up to 40 guests.`,
  alternates: { canonical: "/private-dining" },
};

export default function PrivateDiningPage() {
  return (
    <div className="pt-12 bg-cherry">
      <PrivateDiningSection showFullForm />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
