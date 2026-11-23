import type { Metadata } from "next";
import { site } from "@/config/site";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SignatureDishesSection } from "@/components/sections/SignatureDishesSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { ReservationSection } from "@/components/sections/ReservationSection";

export const metadata: Metadata = {
  title: "Our Experience — An Evening Beneath the Arches",
  description: `Step inside ${site.name}: carved Mughal arches, pierced brass lanterns, the theatre of our open tandoor kitchen and dishes served for sharing.`,
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <ExperienceSection />
      <HeritageSection />
      <SignatureDishesSection />
      <ReservationSection />
    </>
  );
}
