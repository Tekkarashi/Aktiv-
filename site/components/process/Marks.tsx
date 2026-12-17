"use client";

import { motion, useReducedMotion } from "motion/react";

const draw = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: false, amount: 0.6 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

/** Tekkarashi marker scribbles, in Uns. */
export function Underline({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 300 24" className={className} fill="none" aria-hidden preserveAspectRatio="none">
      <motion.path d="M4 15 C 60 6, 120 20, 180 11 S 262 6, 296 14" stroke="var(--color-uns)" strokeWidth="5" strokeLinecap="round" {...draw} transition={{ ...draw.transition, delay }} />
    </svg>
  );
}

export function Circle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" aria-hidden preserveAspectRatio="none">
      <motion.path
        d="M100 10 C 40 8, 12 35, 14 62 C 16 96, 70 112, 116 110 C 168 108, 192 78, 186 50 C 180 22, 138 10, 96 12"
        stroke="var(--color-uns)" strokeWidth="3" strokeLinecap="round" {...draw}
      />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={className} fill="none" aria-hidden>
      <motion.path d="M12 20 C 40 90, 120 96, 186 66" stroke="var(--color-uns)" strokeWidth="2.5" strokeLinecap="round" {...draw} />
      <motion.path d="M170 50 L 188 66 L 166 76" stroke="var(--color-uns)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...draw} transition={{ ...draw.transition, delay: 0.5 }} />
    </svg>
  );
}

/** The Figma-style multiplayer cursor with a name tag: annotations read like comments on a canvas. */
export function Cursor({ name = "Abdul", note, className = "" }: { name?: string; note?: string; className?: string }) {
  return (
    <motion.div
      className={`pointer-events-none flex items-start ${className}`}
      initial={{ opacity: 0, x: -10, y: -6 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.8 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden={!note}
    >
      <svg viewBox="-1 -1 16 22" className="h-[22px] w-[16px] shrink-0">
        <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z" fill="var(--color-uns)" stroke="var(--color-safaa)" />
      </svg>
      <span className="mt-4 -ml-0.5 max-w-[240px] rounded-[10px] rounded-tl-[3px] bg-uns px-2.5 py-1.5 font-switzer text-[12px] leading-snug text-qarar">
        <b>{name}</b>
        {note && <span className="block">{note}</span>}
      </span>
    </motion.div>
  );
}

/** The cursor and name tag on their own, for motion that moves them around. */
export function CursorGlyph({ name = "Abdul", note }: { name?: string; note?: string }) {
  return (
    <div className="pointer-events-none flex items-start" aria-hidden>
      <svg viewBox="-1 -1 16 22" className="h-[22px] w-[16px] shrink-0 drop-shadow-[0_2px_4px_rgb(0_0_0/.25)]">
        <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z" fill="var(--color-uns)" stroke="var(--color-safaa)" />
      </svg>
      <span className="mt-4 -ml-0.5 max-w-[220px] rounded-[10px] rounded-tl-[3px] bg-uns px-2.5 py-1.5 font-switzer text-[12px] leading-snug text-qarar shadow-lg">
        <b>{name}</b>
        {note && <span className="block">{note}</span>}
      </span>
    </div>
  );
}

export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-switzer text-[11px] font-semibold uppercase tracking-[0.17em] ${className}`}>{children}</span>;
}

/**
 * Content tips up out of the page in 3D as it arrives, and sinks back when it leaves, so it plays
 * every time you scroll past (down or up), not just the first.
 */
export function Reveal({ children, className = "", delay = 0, as = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li" }) {
  const M = as === "li" ? motion.li : motion.div;
  const reduce = useReducedMotion();
  return (
    <M
      className={className}
      style={{ transformPerspective: 1100, transformOrigin: "50% 0%" }}
      initial={reduce ? false : { opacity: 0, y: 46, rotateX: -22, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </M>
  );
}
