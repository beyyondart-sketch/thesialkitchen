"use client";

import { useEffect } from "react";
import { intro } from "@/lib/gsap";

/**
 * Immediately signals intro completion on mount so the homepage hero and
 * navigation reveal smoothly without displaying the palace gate overlay.
 */
export function Preloader() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("intro-pending");
    html.classList.add("intro-seen");
    intro.finish();
  }, []);

  return null;
}
