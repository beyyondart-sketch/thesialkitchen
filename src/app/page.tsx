import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeBanner } from "@/components/sections/MarqueeBanner";
import { StorySection } from "@/components/sections/StorySection";
import { SignatureDishesSection } from "@/components/sections/SignatureDishesSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { PrivateDiningSection } from "@/components/sections/PrivateDiningSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeBanner variant="cherry" />
      <StorySection />
      <SignatureDishesSection />
      <HeritageSection />
      <ExperienceSection />
      <GallerySection limit={6} />
      <PrivateDiningSection showFullForm />
      <TestimonialsSection />
      <ReservationSection />
      <ContactSection />
    </>
  );
}
