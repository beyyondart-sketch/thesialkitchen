import type { Metadata } from "next";
import { site } from "@/config/site";
import { GallerySection } from "@/components/sections/GallerySection";
import { MarqueeBanner } from "@/components/sections/MarqueeBanner";
import { ReservationSection } from "@/components/sections/ReservationSection";

export const metadata: Metadata = {
  title: "Gallery — Food, Architecture, Kitchen & Gatherings",
  description: `A visual anthology of ${site.name}: culinary plates, brass-lit interiors, the 480°C clay tandoor, morning spice bowls and candlelit gatherings.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="pt-16">
      <GallerySection showFilters />
      <MarqueeBanner variant="cherry" />
      <ReservationSection />
    </div>
  );
}
