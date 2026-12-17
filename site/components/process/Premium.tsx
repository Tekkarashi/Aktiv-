"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import Lenis from "lenis";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Smooth scroll for the case study only (never the product): the wheel is eased with a lerp of 0.1,
 * so long pages glide instead of stepping. Native scroll stays underneath, so keyboard, find-in-page,
 * anchors and the scroll-linked motion all keep working. Off for reduced motion and for touch, where
 * the phone's own momentum is already right.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: { offset: -84 } });
    return () => lenis.destroy();
  }, []);
  return null;
}

/**
 * Every section opens the same way: a centred headline whose words rise into place one after another
 * as it comes into view, then one centred paragraph. Screen readers get the sentence whole.
 */
export function Heading({ text, sub, tone = "light", as = "h2", className = "" }: {
  text: string; sub?: React.ReactNode; tone?: "light" | "dark"; as?: "h2" | "h3"; className?: string;
}) {
  const reduce = useReducedMotion();
  const H = as === "h2" ? motion.h2 : motion.h3;
  const words = text.split(" ");
  return (
    <div className={`mx-auto flex max-w-[920px] flex-col items-center text-center ${className}`}>
      <H aria-label={text}
        className={`text-balance font-cabinet font-extrabold leading-[1.02] tracking-[-0.03em] ${as === "h2" ? "text-[38px] sm:text-[52px]" : "text-[30px] sm:text-[38px]"}`}
        initial={reduce ? false : "hide"} whileInView="show" viewport={{ once: true, margin: "0px 0px -22% 0px" }}
        transition={{ staggerChildren: 0.055 }}>
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <motion.span className="inline-block will-change-transform"
              variants={{ hide: { opacity: 0, y: "0.42em", filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } }}
              transition={{ duration: 0.8, ease: EASE }}>
              {w}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </H>
      {sub && (
        <motion.p className={`mt-5 max-w-[660px] text-pretty text-[17px] leading-relaxed ${tone === "dark" ? "text-safaa/80" : "text-qarar/80"}`}
          initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -18% 0px" }}
          transition={{ duration: 0.8, ease: EASE, delay: Math.min(0.5, words.length * 0.04) }}>
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/**
 * Where one colour chapter meets the next, the new colour arrives on a slant and levels out as it
 * reaches the top of the screen, so the change reads as a page turning rather than a hard cut.
 * Sits at the top of the incoming section; give it that section's background class.
 */
export function Slope({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  // the left edge starts low and rises to meet the right
  const left = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const clipPath = useTransform(left, (l) => `polygon(0% ${l}%, 100% 0%, 100% 100%, 0% 100%)`);
  return (
    <motion.div ref={ref} aria-hidden className={`pointer-events-none absolute inset-x-0 -top-[71px] h-[72px] ${className}`}
      style={reduce ? undefined : { clipPath }} />
  );
}

export type ChapterItem = { title: string; body: string; photo: string; alt: string; panel: React.ReactNode; href?: string; cta?: string };

/**
 * A feature chapter: the points as a list on one side, a photo of the thing on the other, and the real
 * product frosted over the photo. The open point advances on its own while the chapter is on screen
 * (a thin bar shows how long it has left), stops when the reader hovers or focuses it, and any point
 * can be opened by hand.
 */
export function Chapter({ items, flip = false, tone = "dark", every = 7000 }: { items: ChapterItem[]; flip?: boolean; tone?: "light" | "dark"; every?: number }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.45 });
  const reduce = useReducedMotion();
  const run = seen && !held && !reduce;

  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => setOn((i) => (i + 1) % items.length), every);
    return () => clearTimeout(t);
  }, [run, on, every, items.length]);

  const dark = tone === "dark";
  const it = items[on];
  return (
    <div ref={box} className={`mt-12 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
      onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)} onBlurCapture={() => setHeld(false)}>
      <ul className="order-2 flex flex-col gap-3 lg:order-none">
        {items.map((x, i) => {
          const open = i === on;
          return (
            <li key={x.title} className={`overflow-hidden rounded-[26px] transition-colors duration-500 ${open
              ? "bg-uns text-qarar"
              : (dark ? "bg-white/[.06] text-safaa hover:bg-white/[.1]" : "bg-qarar/[.05] text-qarar hover:bg-qarar/[.08]")} ${open ? "flex flex-1 flex-col" : ""}`}>
              <button type="button" onClick={() => setOn(i)} aria-expanded={open} aria-controls={`chapter-${i}`}
                className="flex min-h-16 w-full items-center gap-3 px-6 py-5 text-left">
                <Timer open={open} run={run} every={every} />
                <span className="font-cabinet text-[21px] font-bold leading-tight sm:text-[23px]">{x.title}</span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div id={`chapter-${i}`} key="b" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ height: { duration: 0.55, ease: [0.645, 0.045, 0.355, 1] }, opacity: { duration: 0.35, delay: 0.12 } }}>
                    <p className="px-6 pb-6 text-pretty text-[18px] leading-relaxed text-qarar/90 sm:text-[19px]">{x.body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              {open && x.href && (
                <motion.div className="mt-auto px-6 pb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.35 }}>
                  <Link href={x.href} className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-qarar pl-5 pr-1.5 text-[14px] font-semibold text-safaa transition-transform active:scale-[.97]">
                    {x.cta ?? "See it in the product"}
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-px group-hover:translate-x-0.5"><ArrowUpRight size={14} weight="bold" aria-hidden /></span>
                  </Link>
                </motion.div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-[28px] bg-qarar sm:aspect-[5/4] lg:order-none lg:aspect-auto lg:min-h-[600px]">
        <AnimatePresence initial={false}>
          <motion.div key={it.photo} className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.7 }, scale: { duration: 1.6, ease: EASE } }}>
            <Image src={it.photo} alt={it.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        {/* a soft floor of shade so the glass always has something dark to sit on */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/55 to-transparent" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={on} className="glass absolute inset-x-4 bottom-4 rounded-[24px] p-5 font-sans text-chalk [color-scheme:dark] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[min(420px,calc(100%-48px))]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, transition: { duration: 0.2 } }}
            transition={{ type: "spring", duration: 0.7, bounce: 0.12, delay: 0.15 }}>
            {it.panel}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** A small ring that fills while a point is open, so the reader knows the chapter will move on. */
function Timer({ open, run, every }: { open: boolean; run: boolean; every: number }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 -rotate-90">
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth="2.5" />
      {open && (
        <motion.circle key={String(run)} cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: run ? 0 : 1 }} animate={{ pathLength: 1 }} transition={{ duration: run ? every / 1000 : 0, ease: "linear" }} />
      )}
    </svg>
  );
}
