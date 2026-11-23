import type { Metadata } from "next";
import { site } from "@/config/site";
import { StorySection } from "@/components/sections/StorySection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { MarqueeBanner } from "@/components/sections/MarqueeBanner";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { RevealText } from "@/components/motion/RevealText";
import { Lotus } from "@/components/art/Illustrations";

export const metadata: Metadata = {
  title: "Our Story — Philosophy, Spice Craft & Culinary Lineage",
  description: `Discover the story behind ${site.name}: whole spices ground at dawn, recipes passed down from the royal kitchens of India, and the ancient hospitality principle of Atithi Devo Bhava.`,
  alternates: { canonical: "/story" },
};

export default function StoryPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-cherry/15 bg-cream pt-36 pb-12 text-cocoa sm:pt-44">
        <div className="mx-auto max-w-[1280px] px-6 text-center sm:px-10">
          <Lotus className="mx-auto h-12 w-20 text-ember" />
          <p className="eyebrow mt-4 text-cherry">{site.name} · Origins &amp; Craft</p>
          <RevealText as="h1" className="display-xl mt-3 text-cherry">
            The Tale of Our Table.
          </RevealText>
          <p className="lede mx-auto mt-6 max-w-2xl text-cocoa/85">
            Why we roast whole spices before sunrise, why our lentils simmer for twenty-four hours over dying embers, and why every meal is treated as a gathering of old friends.
          </p>
        </div>
      </section>

      <StorySection />
      <MarqueeBanner variant="cherry" />
      <HeritageSection />
      <TestimonialsSection />
      <ReservationSection />
    </>
  );
}
