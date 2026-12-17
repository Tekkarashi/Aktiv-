"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** The page's one Lenis instance, so a sheet or dialog can hold the page still while it's open. */
let lenis: Lenis | null = null;

/** Hold the page behind a sheet or dialog (wheel and keys stop moving it), then let go. */
export function holdScroll(on: boolean) {
  if (on) lenis?.stop(); else lenis?.start();
}

/**
 * Smooth scroll for the case study and the product: the wheel is eased with a lerp of 0.1, so long
 * pages glide instead of stepping. Native scroll stays underneath, so keyboard, find-in-page, anchors,
 * sticky bars and the scroll-linked motion all keep working. Scroll areas inside the page (the ticket
 * sheet, the amount wheel, carousels) keep their own scrolling. Off for reduced motion, and touch is
 * left alone, because the phone's own momentum is already right.
 * A link to another page stops any glide, so a new page starts from rest.
 * `offset` is the height of the sticky bar, so anchor jumps land below it.
 */
export function SmoothScroll({ offset = 0 }: { offset?: number }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.1, autoRaf: true, allowNestedScroll: true, stopInertiaOnNavigate: true, anchors: { offset: -offset } });
    lenis = l;
    return () => { l.destroy(); if (lenis === l) lenis = null; };
  }, [offset]);
  return null;
}
