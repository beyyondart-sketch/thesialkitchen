"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, intro, scroller } from "@/lib/gsap";

const SESSION_KEY = "spice-affair-gate-seen";

/**
 * EXTRAORDINARY 3D VFX ROYAL PALACE GATE ENTRANCE
 * - 0.0–0.5s: Full-screen closed royal Indian palace gate (exact reference image, zero distortion)
 * - 0.5–1.0s: Warm golden light ignites along the central door seam + floating golden dust particles
 * - 1.0–3.0s: Left & right wooden doors swing inward in true 3D perspective (rotateY ±82deg) around
 *             their outer hinges while the golden scalloped arch, pillars & walls stay stationary
 * - 3.0–4.0s: Virtual camera dollies forward through the open archway into the live homepage
 * - 4.0–4.5s: Seamless dissolve into the interactive restaurant hero section
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [gone, setGone] = useState(false);

  // Subtle 60fps floating golden dust motes inside the volumetric light
  useEffect(() => {
    if (gone) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 56;
    const particles = Array.from({ length: count }, () => ({
      x: (0.32 + Math.random() * 0.36) * window.innerWidth,
      y: (0.2 + Math.random() * 0.72) * window.innerHeight,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.38,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (t: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.phase += 0.018;
        p.x += p.vx + Math.sin(p.phase) * 0.16;
        p.y += p.vy;
        if (p.y < h * 0.15) {
          p.y = h * 0.92;
          p.x = (0.32 + Math.random() * 0.36) * w;
        }

        const pulse = 0.55 + 0.45 * Math.sin(p.phase + t * 0.0015);
        const a = p.alpha * pulse;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, `rgba(255, 240, 195, ${a})`);
        grad.addColorStop(0.45, `rgba(218, 168, 88, ${a * 0.55})`);
        grad.addColorStop(1, "rgba(218, 168, 88, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [gone]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const html = document.documentElement;

      let seen = false;
      try {
        const navEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
        const isReload = navEntry?.type === "reload";
        const forceIntro = new URLSearchParams(window.location.search).has("intro");
        if (isReload || forceIntro) {
          sessionStorage.removeItem(SESSION_KEY);
          html.classList.remove("intro-seen");
        }
        seen = sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {}

      if (seen) {
        html.classList.add("intro-seen");
        intro.finish();
        setGone(true);
        return;
      }

      html.classList.add("intro-pending");
      scroller.lenis?.stop();

      let completed = false;
      const finish = () => {
        if (completed) return;
        completed = true;
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {}
        html.classList.remove("intro-pending");
        html.classList.add("intro-seen");
        intro.finish();
        scroller.lenis?.start();
        setGone(true);
      };

      // Fail-safe so the website is always interactive even if an asset lags
      const failSafe = window.setTimeout(finish, 6500);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        tl.current = gsap
          .timeline({
            onComplete: () => {
              window.clearTimeout(failSafe);
              finish();
            },
          })
          .to(el, { autoAlpha: 0, duration: 0.7, delay: 0.6, onStart: () => intro.finish() });
        return () => window.clearTimeout(failSafe);
      }

      const stage = el.querySelector("[data-gate-stage]");
      const leftDoor = el.querySelector("[data-door-left]");
      const rightDoor = el.querySelector("[data-door-right]");
      const leftShade = el.querySelector("[data-shade-left]");
      const rightShade = el.querySelector("[data-shade-right]");
      const leftSheen = el.querySelector("[data-sheen-left]");
      const rightSheen = el.querySelector("[data-sheen-right]");
      const seamGlow = el.querySelector("[data-seam-glow]");
      const volumetric = el.querySelector("[data-volumetric]");
      const floorSpill = el.querySelector("[data-floor-spill]");
      const dustLayer = el.querySelector("[data-dust-layer]");
      const skipBtn = el.querySelector("[data-skip-btn]");

      gsap.set([leftDoor, rightDoor], {
         rotateY: 0,
        z: 0,
        force3D: true,
      });

      tl.current = gsap
        .timeline({
          onComplete: () => {
            window.clearTimeout(failSafe);
            finish();
          },
        })
        // 0.0–0.5s: Closed royal gate holds still
        // 0.5–1.0s: Warm golden light ignites along the central door seam & dust particles appear
        .fromTo(
          seamGlow,
          { autoAlpha: 0, scaleY: 0.55 },
          { autoAlpha: 1, scaleY: 1, duration: 0.55, ease: "power2.out" },
          0.5,
        )
        .fromTo(
          [volumetric, dustLayer],
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.75, ease: "power2.out" },
          0.55,
        )
        .fromTo(
          floorSpill,
          { autoAlpha: 0, scaleX: 0.25 },
          { autoAlpha: 0.9, scaleX: 1.15, duration: 2.2, ease: "power2.inOut" },
          0.7,
        )
        // 1.0–3.0s: Both central wooden door panels slowly swing inward from their outer hinges
        .to(
          leftDoor,
          {
            rotateY: 82,
            duration: 2.15,
            ease: "power2.inOut",
          },
          1.0,
        )
        .to(
          rightDoor,
          {
            rotateY: -82,
            duration: 2.15,
            ease: "power2.inOut",
          },
          1.0,
        )
        // Seam light widens and dissolves into the volumetric doorway light as the doors part
        .to(
          seamGlow,
          {
            scaleX: 16,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power2.in",
          },
          1.05,
        )
        // Dynamic specular reflection & depth shadow across the swinging doors and golden handles
        .fromTo(
          [leftSheen, rightSheen],
          { autoAlpha: 0, xPercent: -35 },
          { autoAlpha: 0.55, xPercent: 45, duration: 1.4, ease: "sine.inOut" },
          1.05,
        )
        .to(
          [leftSheen, rightSheen],
          { autoAlpha: 0, duration: 0.65, ease: "sine.out" },
          2.25,
        )
        .fromTo(
          [leftShade, rightShade],
          { autoAlpha: 0 },
          { autoAlpha: 0.62, duration: 2.0, ease: "power2.inOut" },
          1.05,
        )
        // Volumetric light intensifies as the doorway opens wider
        .to(
          volumetric,
          {
            scale: 1.18,
            duration: 2.1,
            ease: "power2.inOut",
          },
          1.0,
        )
        // Trigger hero staggered animations just as the camera begins walking through the open gateway
        .add(() => intro.finish(), 3.05)
        // 3.0–4.0s: Virtual camera moves forward through the royal palace entrance
        .to(
          stage,
          {
            scale: 2.85,
            duration: 1.35,
            ease: "power3.inOut",
          },
          2.95,
        )
        .to(
          skipBtn,
          { autoAlpha: 0, duration: 0.35 },
          2.95,
        )
        // 4.0–4.5s: Seamlessly dissolve the volumetric golden veil & gate stage into the live homepage
        .to(
          [volumetric, dustLayer, floorSpill],
          {
            autoAlpha: 0,
            duration: 0.65,
            ease: "power2.inOut",
          },
          3.7,
        )
        .to(
          el,
          {
            autoAlpha: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          3.95,
        );

      return () => window.clearTimeout(failSafe);
    },
    { scope: root },
  );

  const skip = () => {
    tl.current?.progress(1);
  };

  if (gone) return null;

  return (
    <div
      ref={root}
      role="presentation"
      className="preloader fixed inset-0 z-[110] overflow-hidden select-none"
    >
      {/* Floating golden dust particles canvas (visible through the open doorway) */}
      <div
        data-dust-layer
        className="pointer-events-none absolute inset-0 z-10 opacity-0"
      >
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>

      {/*
        Aspect-locked 1024×682 stage covering the entire viewport (`cover` geometry).
        Every percentage inside maps 1:1 to exact pixel coordinates of the palace gate image
        on every desktop, tablet and mobile screen size.
      */}
      <div
        data-gate-stage
        className=" absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{
          width: "max(100vw, calc(100dvh * 1024 / 682))",
          height: "max(100dvh, calc(100vw * 682 / 1024))",
          transformOrigin: "49.9% 54%",
          perspective: "1400px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* 1. Warm volumetric golden light & God-rays streaming from inside the doorway */}
        <div
          data-volumetric
          className="pointer-events-none absolute z-10 opacity-0 will-change-transform"
          style={{
            left: "27%",
            top: "17%",
            width: "46%",
            height: "79%",
            background:
              "radial-gradient(ellipse 68% 65% at 50% 48%, rgba(255, 232, 170, 0.92) 0%, rgba(218, 158, 72, 0.58) 38%, rgba(163, 22, 50, 0.18) 70%, rgba(42, 22, 15, 0) 100%)",
            filter: "blur(10px)",
          }}
        />

        {/* Warm golden light spill cast across the wooden threshold floor as doors open */}
        <div
          data-floor-spill
          className="pointer-events-none absolute z-35 opacity-0"
          style={{
            left: "28%",
            top: "91.5%",
            width: "44%",
            height: "8.5%",
            background:
              "radial-gradient(ellipse 65% 80% at 50% 15%, rgba(255, 226, 154, 0.78) 0%, rgba(214, 154, 68, 0.35) 55%, rgba(59, 33, 24, 0) 100%)",
            mixBlendMode: "screen",
          }}
        />

        {/* 2. 3D Swinging Doors Layer (recessed behind the stationary golden scalloped arch) */}
        <div
          className="absolute inset-0 z-20"
          style={{
            perspective: "1400px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* LEFT WOODEN DOOR PANEL — x: 305..511 (29.7852%..49.9023%), y: 139..648 (20.3812%..95.0147%) */}
          <div
            data-door-left
            className="absolute will-change-transform"
            style={{
              left: "29.7852%",
              top: "20.3812%",
              width: "20.1172%",
              height: "74.6334%",
              transformOrigin: "0% 50%",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            {/* Front face of the Left Door (exact texture from reference image) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/palace-door-left.webp"
              alt=""
              draggable={false}
              className="block h-full w-full select-none"
            />

            {/* Dynamic specular golden reflection sweep across the lattice & handle */}
            <div
              data-sheen-left
              className="pointer-events-none absolute inset-0 opacity-0"
              style={{
                background:
                  "linear-gradient(108deg, rgba(255,235,180,0) 20%, rgba(255,235,180,0.42) 50%, rgba(255,235,180,0) 80%)",
                mixBlendMode: "screen",
              }}
            />

            {/* Realistic depth shadow as the door swings inward away from exterior light */}
            <div
              data-shade-left
              className="pointer-events-none absolute inset-0 opacity-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(24,11,6,0.85) 0%, rgba(38,18,10,0.5) 55%, rgba(255,214,135,0.22) 100%)",
              }}
            />

            {/* 3D Wooden Door Thickness Edge (inner meeting stile catching golden interior light) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-[6%] h-[94%] w-[14px]"
              style={{
                transformOrigin: "100% 50%",
                transform: "rotateY(90deg)",
                background:
                  "linear-gradient(90deg, #3c1e10 0%, #8b4d2b 35%, #e5b869 75%, #4a2412 100%)",
                boxShadow: "0 0 12px rgba(255, 215, 130, 0.45)",
              }}
            />
          </div>

          {/* RIGHT WOODEN DOOR PANEL — x: 511..709 (49.9023%..69.2383%), y: 139..648 (20.3812%..95.0147%) */}
          <div
            data-door-right
            className="absolute will-change-transform"
            style={{
              left: "49.9023%",
              top: "20.3812%",
              width: "19.3359%",
              height: "74.6334%",
              transformOrigin: "100% 50%",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            {/* Front face of the Right Door (exact texture from reference image) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/palace-door-right.webp"
              alt=""
              draggable={false}
              className="block h-full w-full select-none"
            />

            {/* Dynamic specular golden reflection sweep */}
            <div
              data-sheen-right
              className="pointer-events-none absolute inset-0 opacity-0"
              style={{
                background:
                  "linear-gradient(72deg, rgba(255,235,180,0) 20%, rgba(255,235,180,0.42) 50%, rgba(255,235,180,0) 80%)",
                mixBlendMode: "screen",
              }}
            />

            {/* Realistic depth shadow as the door swings inward */}
            <div
              data-shade-right
              className="pointer-events-none absolute inset-0 opacity-0"
              style={{
                background:
                  "linear-gradient(270deg, rgba(24,11,6,0.85) 0%, rgba(38,18,10,0.5) 55%, rgba(255,214,135,0.22) 100%)",
              }}
            />

            {/* 3D Wooden Door Thickness Edge (inner meeting stile catching golden interior light) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-[6%] h-[94%] w-[14px]"
              style={{
                transformOrigin: "0% 50%",
                transform: "rotateY(-90deg)",
                background:
                  "linear-gradient(270deg, #3c1e10 0%, #8b4d2b 35%, #e5b869 75%, #4a2412 100%)",
                boxShadow: "0 0 12px rgba(255, 215, 130, 0.45)",
              }}
            />
          </div>

          {/* Warm golden light beam igniting along the central door crack at 0.5–1.0s */}
          <div
            data-seam-glow
            className="pointer-events-none absolute z-25 opacity-0"
            style={{
              left: "49.75%",
              top: "20.5%",
              width: "0.35%",
              height: "74.5%",
              background:
                "linear-gradient(180deg, rgba(255,220,140,0.2) 0%, rgba(255,244,200,1) 25%, rgba(255,235,175,1) 75%, rgba(255,215,130,0.4) 100%)",
              boxShadow:
                "0 0 18px 6px rgba(255, 218, 130, 0.85), 0 0 42px 16px rgba(218, 152, 58, 0.55)",
            }}
          />
        </div>

        {/* 3. Stationary Royal Palace Architecture Frame (golden scalloped arch, pillars, green floral panels, floor) */}
        <div className="pointer-events-none absolute inset-0 z-30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/palace-gate-frame.webp"
            alt="Royal Indian Palace Gateway"
            draggable={false}
            className="block h-full w-full select-none"
          />
        </div>
      </div>

      {/* Subtle Skip Intro button */}
      <button
        type="button"
        data-skip-btn
        onClick={skip}
        className="eyebrow absolute bottom-7 right-7 z-40 border border-cream/35 bg-cocoa-deep/75 px-4 py-2 text-[0.6rem] text-cream/85 backdrop-blur-sm transition-colors hover:border-ember hover:text-ember"
      >
        Skip Intro
      </button>
    </div>
  );
}
