import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArchOutline, Lotus } from "@/components/art/Illustrations";

export default function NotFound() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center bg-cocoa-deep px-6 py-28 text-center text-cream">
      <div className="grain-local" />
      <div className="relative mx-auto max-w-lg py-16 px-8">
        <ArchOutline className="pointer-events-none absolute inset-0 h-full w-full text-ember/50" strokeWidth={1} preserveAspectRatio="none" />
        <Lotus className="mx-auto h-12 w-20 text-ember" />
        <p className="eyebrow mt-4 text-ember">404 · Page Not Found</p>
        <h1 className="display-md mt-3 text-cream">This Table Has Not Been Set.</h1>
        <p className="mt-4 text-sm leading-relaxed text-cream/75">
          The page you are looking for may have moved. Return to our dining room or explore the menu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <MagneticButton href="/" variant="primary">
            Return Home
          </MagneticButton>
          <MagneticButton href="/menu" variant="outline">
            Explore the Menu
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
