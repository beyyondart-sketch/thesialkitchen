"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * THE SIGNATURE VINE
 * A burnt-orange botanical line that draws itself as the visitor scrolls,
 * sprouting leaves, marigolds and spices along its path. Decorations are
 * positioned at runtime along the stem with getPointAtLength, so new stems
 * can be authored as a single path.
 */

type Deco = { at: number; kind: "leaf" | "bloom" | "anise" | "bud"; side?: 1 | -1 };

const VARIANTS = {
  vertical: {
    viewBox: "0 0 200 1200",
    d: "M100,0 C180,120 20,220 100,360 C170,480 30,560 100,700 C170,840 20,920 100,1060 C140,1130 120,1180 100,1200",
  },
  wave: {
    viewBox: "0 0 1600 220",
    d: "M0,130 C200,30 320,190 520,110 C720,30 840,180 1040,120 C1240,60 1380,170 1600,90",
  },
  swoop: {
    viewBox: "0 0 600 900",
    d: "M560,0 C520,160 120,140 140,360 C160,560 520,520 480,720 C460,820 360,880 260,900",
  },
  hook: {
    viewBox: "0 0 400 700",
    d: "M40,0 C60,140 340,160 320,320 C300,470 80,440 110,580 C124,646 200,690 260,700",
  },
} as const;

const DEFAULT_DECOS: Deco[] = [
  { at: 0.08, kind: "leaf", side: 1 },
  { at: 0.16, kind: "leaf", side: -1 },
  { at: 0.24, kind: "bud" },
  { at: 0.32, kind: "leaf", side: 1 },
  { at: 0.4, kind: "bloom" },
  { at: 0.5, kind: "leaf", side: -1 },
  { at: 0.58, kind: "leaf", side: 1 },
  { at: 0.66, kind: "anise" },
  { at: 0.74, kind: "leaf", side: -1 },
  { at: 0.84, kind: "leaf", side: 1 },
  { at: 0.94, kind: "bloom" },
];

const Leaf = () => (
  <>
    <path pathLength={1} d="M0,0 C10,-13 30,-15 44,-4 C30,7 10,8 0,0 Z" />
    <path pathLength={1} d="M2,-1 L38,-4" opacity={0.6} />
  </>
);
const BloomShape = () => (
  <>
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} pathLength={1} transform={`rotate(${i * 45})`} d="M0,0 C-5,-8 -4,-17 0,-22 C4,-17 5,-8 0,0 Z" />
    ))}
    <circle pathLength={1} r="4" />
  </>
);
const Anise = () => (
  <>
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} pathLength={1} transform={`rotate(${i * 60})`} d="M0,0 C-5,-8 -4,-14 0,-18 C4,-14 5,-8 0,0 Z" />
    ))}
  </>
);
const Bud = () => <path pathLength={1} d="M0,0 C-8,-8 -8,-20 0,-28 C8,-20 8,-8 0,0 Z M0,-28 V-34" />;

export function Vine({
  variant = "vertical",
  decorations = DEFAULT_DECOS,
  className,
  strokeWidth = 1.6,
  start = "top 85%",
  end = "bottom 25%",
}: {
  variant?: keyof typeof VARIANTS;
  decorations?: Deco[];
  className?: string;
  strokeWidth?: number;
  start?: string;
  end?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const v = VARIANTS[variant];

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      const stem = svg.querySelector<SVGPathElement>("[data-stem]");
      if (!stem) return;
      const total = stem.getTotalLength();
      const groups = gsap.utils.toArray<SVGGElement>("[data-deco]", svg);

      // position decorations along the stem
      groups.forEach((g) => {
        const at = Number(g.dataset.at);
        const side = Number(g.dataset.side || 1);
        const p = stem.getPointAtLength(at * total);
        const p2 = stem.getPointAtLength(Math.min(total, at * total + 2));
        const angle = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
        const kind = g.dataset.kind;
        const rot = kind === "leaf" ? angle - 55 * side : 0;
        g.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${rot.toFixed(1)})`);
      });

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(stem, { strokeDasharray: 1, strokeDashoffset: 1 });
        const decoPaths = groups.map((g) => g.querySelectorAll("path, circle"));
        decoPaths.forEach((ps) => gsap.set(ps, { strokeDasharray: 1, strokeDashoffset: 1 }));
        gsap.set(groups, { opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: svg, start, end, scrub: 1.2 },
        });
        tl.to(stem, { strokeDashoffset: 0, duration: 1 }, 0);
        groups.forEach((g, i) => {
          const at = Number(g.dataset.at);
          tl.to(g, { opacity: 1, duration: 0.02 }, at);
          tl.to(decoPaths[i], { strokeDashoffset: 0, duration: 0.08, stagger: 0.005 }, at);
        });
      });
      mm.add(MQ.reduced, () => {
        gsap.set(groups, { opacity: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      viewBox={v.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("pointer-events-none text-ember", className)}
    >
      <path data-stem pathLength={1} d={v.d} />
      {decorations.map((d, i) => (
        <g key={i} data-deco data-at={d.at} data-side={d.side ?? 1} data-kind={d.kind} style={{ opacity: 0 }}>
          {d.kind === "leaf" && <Leaf />}
          {d.kind === "bloom" && <BloomShape />}
          {d.kind === "anise" && <Anise />}
          {d.kind === "bud" && <Bud />}
        </g>
      ))}
    </svg>
  );
}
