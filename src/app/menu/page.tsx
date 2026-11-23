import type { Metadata } from "next";
import { site } from "@/config/site";
import { InteractiveMenu } from "@/components/sections/InteractiveMenu";
import { MarqueeBanner } from "@/components/sections/MarqueeBanner";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { RevealText } from "@/components/motion/RevealText";
import { Lotus, Palace } from "@/components/art/Illustrations";

export const metadata: Metadata = {
  title: "The Menu — Starters, Tandoor, Curries, Biryani & Drinks",
  description: `Explore the ${site.name} menu: small plates, 480°C clay tandoor grills, slow-simmered traditional curries, dum biryani, artisan Indian breads, desserts and botanical cocktails.`,
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      {/* Editorial Header */}
      <section className="relative overflow-hidden border-b border-cherry/20 bg-cream pt-36 pb-16 text-cocoa sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-[1280px] px-6 text-center sm:px-10 lg:px-14">
          <Lotus className="mx-auto h-12 w-20 text-ember" />
          <p className="eyebrow mt-4 text-cherry">
            {site.name} · Culinary Index
          </p>
          <RevealText as="h1" className="display-xl mt-3 text-cherry">
            The Menu.
          </RevealText>
          <p className="lede mx-auto mt-6 max-w-2xl text-cocoa/85">
            Eight chapters of regional Indian cooking — from Old Delhi chaat and glowing tandoor skewers to sealed dum biryanis and saffron-laced desserts.
          </p>
          <Palace className="mx-auto mt-8 h-16 w-32 text-cherry/50" />
        </div>
      </section>

      <InteractiveMenu />
      <MarqueeBanner variant="ember" />
      <ReservationSection />
    </>
  );
}
