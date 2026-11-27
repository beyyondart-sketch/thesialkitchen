"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, MQ, scroller } from "@/lib/gsap";
import { site, navigation, reserveHref, orderHref } from "@/config/site";
import { getImage } from "@/content/images";
import { TLink } from "@/components/ui/TLink";
import { Lotus, Paisley, Rosette } from "@/components/art/Illustrations";
import { cn, groupedHours } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

/**
 * MINIMAL LUXURY NAVBAR + FULL-SCREEN CHERRY OVERLAY
 * - Left: brand monogram + wordmark
 * - Centre (desktop): key links + expandable "Index / Menu" trigger
 * - Right: Reserve a Table & Order Online
 * - Full-screen overlay: cherry-red canvas, oversized cream serif links,
 *   arch-masked hover photography preview on desktop, staggered GSAP reveals
 *   and full keyboard Escape/Tab accessibility.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeImg, setActiveImg] = useState<string>(navigation[0].image);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = headerRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const items = el.querySelectorAll("[data-header-reveal]");
        gsap.fromTo(
          items,
          { y: -16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" },
        );
      });
    },
    { scope: headerRef },
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate full-screen overlay + lock scroll
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      scroller.lenis?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(el, { display: "block" });
      if (reduced) {
        gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1 });
        gsap.set(el.querySelectorAll("[data-nav-item], [data-nav-meta]"), { y: 0, autoAlpha: 1 });
      } else {
        gsap
          .timeline()
          .fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 1 },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
          )
          .fromTo(
            el.querySelectorAll("[data-nav-item]"),
            { yPercent: 110, rotate: 2 },
            { yPercent: 0, rotate: 0, duration: 0.85, stagger: 0.06, ease: "power4.out" },
            "-=0.45",
          )
          .fromTo(
            el.querySelectorAll("[data-nav-meta]"),
            { y: 20, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" },
            "-=0.55",
          );
      }
    } else {
      scroller.lenis?.start();
      document.body.style.overflow = "";
      if (reduced) {
        gsap.set(el, { display: "none" });
      } else {
        gsap.to(el, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.75,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(el, { display: "none" });
          },
        });
      }
    }
  }, [open]);

  // Escape key handler
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const darkHeroPages = ["/", "/experience", "/private-dining"];
  const isDarkTop = darkHeroPages.includes(pathname) && !scrolled && !open;

  const hours = groupedHours();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-cherry focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-widest focus:text-cream"
      >
        Skip to main content
      </a>

      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-[92] transition-all duration-500",
          open
            ? "bg-transparent text-cream py-4"
            : scrolled
              ? "border-b border-cocoa/10 bg-cream/95 text-cocoa backdrop-blur-md py-3"
              : isDarkTop
                ? "bg-transparent text-cream py-5"
                : "bg-transparent text-cocoa py-5",
        )}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_1fr] items-center gap-4 px-5 sm:px-8 lg:px-12 xl:grid-cols-[1fr_auto_1fr]">
          {/* Left: Logo */}
          <TLink
            href="/"
            data-header-reveal
            aria-label={`${site.name} — ${site.descriptor}`}
            className="group flex items-center justify-self-start"
          >
            <Image
              src="/logo.png"
              alt={`${site.name} — ${site.descriptor}`}
              width={1024}
              height={341}
              priority
              className={cn(
                "h-11 w-auto shrink-0 object-contain transition-all duration-500 group-hover:scale-105 sm:h-12 lg:h-14",
                open
                  ? "brightness-0 invert"
                  : isDarkTop && !scrolled
                    ? "brightness-125 drop-shadow-[0_1px_10px_rgba(245,233,218,0.28)]"
                    : "",
              )}
            />
          </TLink>

          {/* Centre: Desktop quick navigation (perfectly centered in the header) */}
          <nav data-header-reveal aria-label="Primary" className="hidden items-center justify-center gap-5 whitespace-nowrap xl:flex 2xl:gap-7">
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <TLink
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative whitespace-nowrap py-1 text-[0.64rem] font-semibold uppercase tracking-[0.22em] transition-opacity duration-300 2xl:text-[0.66rem] 2xl:tracking-[0.26em]",
                    active ? "opacity-100" : "opacity-75 hover:opacity-100",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px bg-ember transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </TLink>
              );
            })}
          </nav>

          {/* Right: CTAs + Full-screen menu button */}
          <div data-header-reveal className="flex items-center justify-end gap-2.5 justify-self-end whitespace-nowrap sm:gap-3.5">
            <TLink
              href={orderHref}
              className={cn(
                "hidden whitespace-nowrap border px-3.5 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 md:inline-flex xl:hidden 2xl:inline-flex",
                open || isDarkTop
                  ? "border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-cocoa"
                  : "border-cocoa/25 text-cocoa hover:border-cocoa hover:bg-cocoa hover:text-cream",
              )}
            >
              Order Online
            </TLink>

            <TLink
              href={reserveHref}
              className={cn(
                "inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 sm:px-5",
                open
                  ? "bg-cream text-cherry hover:bg-ember hover:text-cream"
                  : "bg-cherry text-cream hover:bg-ember",
              )}
            >
              <span>Reserve a Table</span>
            </TLink>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="fullscreen-menu"
              aria-label={open ? "Close menu" : "Open full-screen menu"}
              className={cn(
                "group ml-1 inline-flex items-center gap-2.5 border px-3.5 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300",
                open || isDarkTop
                  ? "border-cream/35 text-cream hover:border-cream"
                  : "border-cocoa/25 text-cocoa hover:border-cocoa",
              )}
            >
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
              <span className="relative flex h-3.5 w-5 flex-col justify-between" aria-hidden="true">
                <span
                  className={cn(
                    "h-px w-full bg-current transition-transform duration-300",
                    open && "translate-y-[6px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "h-px w-3/4 self-end bg-current transition-opacity duration-300",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "h-px w-full bg-current transition-transform duration-300",
                    open && "-translate-y-[6px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN CHERRY MENU OVERLAY */}
      <div
        id="fullscreen-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed inset-0 z-[91] hidden overflow-x-hidden overflow-y-auto bg-cherry text-cream"
      >
        <div className="grain-local" />
        <Rosette className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] text-cream/10" />
        <Paisley className="pointer-events-none absolute -bottom-16 left-10 h-64 w-48 text-ember/20" />

        <div className="relative mx-auto grid min-h-dvh max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-14 pt-28 sm:px-10 lg:grid-cols-12 lg:px-12">
          {/* Left: Oversized links */}
          <div className="lg:col-span-7">
            <p data-nav-meta className="eyebrow mb-6 text-cream/65">
              Navigation · {site.tagline}
            </p>
            <ul className="divide-y divide-cream/15 border-y border-cream/15">
              {navigation.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href} className="overflow-hidden">
                    <TLink
                      href={item.href}
                      onMouseEnter={() => setActiveImg(item.image)}
                      onFocus={() => setActiveImg(item.image)}
                      onClick={() => setOpen(false)}
                      data-nav-item
                      className="group flex items-baseline justify-between py-3.5 sm:py-4"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-serif text-sm italic text-ember">
                          0{idx + 1}
                        </span>
                        <span
                          className={cn(
                            "font-display text-3xl tracking-tight transition-transform duration-500 ease-[var(--ease-silk)] group-hover:translate-x-3 sm:text-5xl lg:text-6xl",
                            active ? "italic text-ember" : "text-cream",
                          )}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-6 w-6 text-cream/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ember" />
                    </TLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Desktop hover photography preview + restaurant info */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div data-nav-meta className="relative mx-auto hidden w-full max-w-[340px] lg:block">
              <div className="arch-mughal relative aspect-[4/5] w-full overflow-hidden bg-cocoa">
                {navigation.map((item) => {
                  const asset = getImage(item.image);
                  if (!asset) return null;
                  const shown = activeImg === item.image;
                  return (
                    <Image
                      key={item.image}
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      sizes="340px"
                      className={cn(
                        "object-cover transition-all duration-700 ease-[var(--ease-silk)]",
                        shown ? "scale-100 opacity-100" : "scale-110 opacity-0",
                      )}
                    />
                  );
                })}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/60 via-transparent to-transparent" />
              </div>
              <Lotus className="mx-auto -mt-4 h-12 w-20 text-ember" />
            </div>

            <div data-nav-meta className="space-y-6 border-t border-cream/20 pt-6 text-sm text-cream/85 lg:border-t-0 lg:pt-0">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="eyebrow mb-2 text-ember">Visit Us</p>
                  <p>{site.contact.streetAddress}</p>
                  <p>
                    {site.contact.locality}, {site.contact.postalCode}
                  </p>
                  <a
                    href={`tel:${site.contact.phone}`}
                    className="mt-2 block text-cream underline decoration-ember/60 underline-offset-4 hover:text-ember"
                  >
                    {site.contact.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="eyebrow mb-2 text-ember">Hours</p>
                  <ul className="space-y-1 text-xs">
                    {hours.map((g) => (
                      <li key={g.days} className="flex justify-between gap-3">
                        <span className="text-cream/70">{g.days}</span>
                        <span>{g.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <TLink
                  href={reserveHref}
                  onClick={() => setOpen(false)}
                  className="bg-cream px-6 py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-cherry transition-colors hover:bg-ember hover:text-cream"
                >
                  Reserve Your Table
                </TLink>
                <TLink
                  href={orderHref}
                  onClick={() => setOpen(false)}
                  className="border border-cream/40 px-6 py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-cream transition-colors hover:border-cream hover:bg-cream/10"
                >
                  Order Online
                </TLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
