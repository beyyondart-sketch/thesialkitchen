"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";
import { TLink } from "@/components/ui/TLink";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "cherry" | "cream";

const styles: Record<Variant, string> = {
  primary:
    "bg-cherry text-cream border border-cherry hover:border-ember",
  outline:
    "bg-transparent text-current border border-current/35 hover:border-current",
  cherry:
    "bg-cherry text-cream border border-cream/25 hover:border-cream",
  cream:
    "bg-cream text-cocoa border border-cream hover:bg-ivory",
};

const fillColor: Record<Variant, string> = {
  primary: "bg-ember",
  outline: "bg-cherry",
  cherry: "bg-cocoa",
  cream: "bg-ember",
};

const hoverText: Record<Variant, string> = {
  primary: "group-hover:text-cream",
  outline: "group-hover:text-cream",
  cherry: "group-hover:text-cream",
  cream: "group-hover:text-cream",
};

export function MagneticButton({
  href,
  onClick,
  type = "button",
  disabled,
  variant = "primary",
  children,
  className,
  showArrow = true,
  cursorLabel,
}: {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    gsap.to(el, { x, y, duration: 0.45, ease: "power3.out" });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-curtain)] group-hover:scale-y-100",
          fillColor[variant],
        )}
      />
      <span className={cn("relative z-10 inline-flex items-center gap-3 transition-colors duration-300", hoverText[variant])}>
        <span>{children}</span>
        {showArrow ? (
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        ) : null}
      </span>
    </>
  );

  const baseClass = cn(
    "group relative inline-flex items-center justify-center overflow-hidden px-7 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.28em] transition-colors duration-300 disabled:opacity-50",
    styles[variant],
    className,
  );

  if (href) {
    return (
      <span
        ref={ref as React.RefObject<HTMLSpanElement>}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="inline-block"
      >
        <TLink href={href} className={baseClass} data-cursor={cursorLabel}>
          {inner}
        </TLink>
      </span>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor={cursorLabel}
      className={baseClass}
    >
      {inner}
    </button>
  );
}
