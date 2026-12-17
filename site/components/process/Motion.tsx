"use client";

import type { Finding } from "@/lib/process";

import Image from "next/image";
import { getMarket } from "@/lib/markets";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import {
  animate, AnimatePresence, LayoutGroup, motion, useInView, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, type MotionValue,
} from "motion/react";
import type { Decision } from "@/lib/process";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** True on desktop pointers with motion allowed: where the scroll-scrubbed scenes run. */
function useRich() {
  const reduce = useReducedMotion();
  const [rich, setRich] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const on = () => setRich(mq.matches && !reduce);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [reduce]);
  return rich;
}

/* ─── Nav: sticky, a thin Uns progress line, and the current section lit ─── */

export function CaseNav({ links }: { links: [string, string][] }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = links.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => { for (const e of es) if (e.isIntersecting) setActive(e.target.id); },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [links]);

  return (
    <header className="sticky top-0 z-40 bg-safaa/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-qarar px-3.5 py-2 text-[13px] font-semibold text-safaa">
          <span className="h-2 w-2 rounded-full bg-uns" /> Tekkarashi
        </span>
        <LayoutGroup>
          <nav aria-label="Page" className="hidden items-center gap-1 text-[14px] md:flex">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`relative rounded-full px-3 py-1.5 transition-colors duration-200 ${active === id ? "text-qarar" : "text-qarar/65 hover:text-qarar"}`}>
                {active === id && <motion.span layoutId="case-nav" className="absolute inset-0 rounded-full bg-qarar/[.08] ring-1 ring-qarar/10" transition={{ type: "spring", duration: 0.45, bounce: 0.15 }} />}
                <span className="relative">{label}</span>
              </a>
            ))}
          </nav>
        </LayoutGroup>
        <Magnetic>
          <Link href="/app" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-qarar pl-5 pr-1.5 text-[14px] font-semibold text-safaa transition-colors hover:bg-uns hover:text-qarar">
            Open Aktiv!
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-px group-hover:translate-x-0.5">↗</span>
          </Link>
        </Magnetic>
      </div>
      <motion.div aria-hidden style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-uns" />
    </header>
  );
}

/* ─── Hero: the product frame leans toward the pointer, on a spring ─── */

export function Tilt({ children, className = "", deg = 1 }: { children: React.ReactNode; className?: string; deg?: number }) {
  const rich = useRich();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5 * deg, -5 * deg]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7 * deg, 7 * deg]), { stiffness: 140, damping: 18 });
  return (
    <motion.div
      className={className}
      style={rich ? { rotateX: rx, rotateY: ry, transformPerspective: 1400, transformStyle: "preserve-3d" } : undefined}
      onPointerMove={(e) => {
        if (!rich) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Research: four look-alike screens start as one stacked deck and deal out as you scroll ─── */

const DECK = [
  { x: "52%", y: "48%", r: -7, ry: 18, z: 0 },
  { x: "-52%", y: "48%", r: 5, ry: -18, z: -60 },
  { x: "52%", y: "-48%", r: 9, ry: 14, z: -120 },
  { x: "-52%", y: "-48%", r: -3, ry: -14, z: -180 },
];

export function Deck({ items }: { items: { src: string; w: number; h: number; title: string; body: string; circle?: boolean }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useRich();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.2"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  return (
    <div ref={ref} className="mt-10 grid gap-5 [perspective:1800px] [transform-style:preserve-3d] md:grid-cols-2">
      {items.map((it, i) => (
        <DeckCard key={it.src} p={p} i={i} rich={rich} it={it} />
      ))}
    </div>
  );
}

function DeckCard({ p, i, rich, it }: { p: MotionValue<number>; i: number; rich: boolean; it: { src: string; w: number; h: number; title: string; body: string; circle?: boolean } }) {
  const d = DECK[i];
  const x = useTransform(p, [0, 1], [d.x, "0%"]);
  const y = useTransform(p, [0, 1], [d.y, "0%"]);
  const rotate = useTransform(p, [0, 1], [d.r, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const rotateX = useTransform(p, [0, 1], [38, 0]);
  const rotateY = useTransform(p, [0, 1], [d.ry, 0]);
  const z = useTransform(p, [0, 1], [d.z, 0]);
  const cap = useTransform(p, [0.75, 1], [0, 1]);
  return (
    <motion.figure className="relative" style={rich ? { x, y, z, rotate, rotateX, rotateY, scale, zIndex: 4 - i } : undefined}>
      <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgb(20_18_16/.35)] ring-1 ring-qarar/10">
        <Image src={it.src} alt={`${it.title} home page`} width={it.w} height={it.h} className="h-auto w-full" />
      </div>
      <motion.figcaption className="mt-3 text-[15px]" style={rich ? { opacity: cap } : undefined}>
        <b className="font-cabinet text-[17px]">{it.title}.</b> {it.body}
      </motion.figcaption>
    </motion.figure>
  );
}

/* ─── Audit: the Signal ticket stays put; each finding circles its evidence as you read it ─── */

type Spot = [number, number, number, number]; // left, top, width, height, in % of the screenshot
/* Each finding is shown on its own screenshot, with rings on the exact spot (left, top, width, height in %). */
const SHOTS = {
  trade: { src: "/process/audit/m-trade-1000.jpg", w: 375, h: 812, alt: "Signal's trade sheet with ₦1,000 entered: Up ₦3 on the button, average price ₦5.36, max payout ₦17,038" },
  sheet: { src: "/process/refs/signal-trade-sheet.jpg", w: 800, h: 600, alt: "Signal's trade sheet before typing: amount ₦0, max payout ₦0" },
  home: { src: "/process/audit/m-home.jpg", w: 375, h: 812, alt: "Signal's home page on a phone: a campaign banner fills the first screen; the first card shows multipliers" },
  hourly: { src: "/process/audit/sig-hourly-chance.jpg", w: 375, h: 812, alt: "Signal's Solana Up or Down market on a phone: the chart opens on the chance, with an unlabelled icon for the price" },
} as const;
const SPOTS: Record<number, Spot[]> = {
  1: [[3, 35.2, 49, 6], [5, 59.6, 91, 3.6]],
  2: [[5, 65.8, 91, 3.6]],
  3: [[54, 69.4, 44, 7.6], [62, 57, 36, 3.6]],
  4: [[3, 35.2, 94, 6]],
  5: [[20, 90, 62, 5.5]],
  6: [[44, 40, 12, 7.5], [60.5, 61, 8, 6.5]],
  7: [[65, 26.6, 29, 6]],
  8: [[2, 17.5, 96, 34]],
};

function Ring({ s, i }: { s: Spot; i: number }) {
  return (
    <svg className="pointer-events-none absolute overflow-visible" style={{ left: `${s[0]}%`, top: `${s[1]}%`, width: `${s[2]}%`, height: `${s[3]}%` }}
      viewBox="0 0 200 100" preserveAspectRatio="none" fill="none" aria-hidden>
      <motion.path
        d="M100 4 C 40 2, 6 24, 6 50 C 6 80, 60 97, 108 96 C 162 95, 196 74, 194 46 C 192 20, 150 4, 92 6"
        stroke="var(--color-uns)" strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }}
        transition={{ duration: 0.55, ease: EXPO, delay: i * 0.12 }}
      />
    </svg>
  );
}

export function AuditPinned({ findings }: { findings: Finding[] }) {
  const [active, setActive] = useState(1);
  const [open, setOpen] = useState<number[]>([]);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const items = [...(list.current?.querySelectorAll("[data-n]") ?? [])];
    const io = new IntersectionObserver(
      (es) => { for (const e of es) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.n)); },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const f = findings.find((x) => x.n === active)!;
  // Lighthouse findings have no single spot, so they keep the last screenshot and say how they were measured.
  const key = f.img === "lab" ? "home" : f.img;
  const img = SHOTS[key];
  return (
    <div className="mt-12 grid items-start gap-10 lg:grid-cols-[360px_1fr]">
      <figure className="relative lg:sticky lg:top-24">
        <div className="relative mx-auto w-fit">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: f.img === "lab" ? 0.35 : 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Image src={img.src} alt={img.alt} width={img.w} height={img.h} className="h-auto w-full rounded-2xl lg:max-h-[calc(100dvh-170px)] lg:w-auto" />
            </motion.div>
          </AnimatePresence>
          <AnimatePresence>
            {f.img !== "lab" && (SPOTS[active] ?? []).map((s, i) => <Ring key={`${active}-${i}`} s={s} i={i} />)}
          </AnimatePresence>
        </div>
        <figcaption className="mt-3 min-h-[3.2em] text-[14px] text-safaa/80" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.span key={active} className="block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease: EXPO }}>
              <b className="text-safaa">{f.n}. {f.t}.</b>{" "}
              {f.img === "lab" ? "Measured with Lighthouse across the page, not one spot on a screen." : "Circled on Signal's own screen."}
            </motion.span>
          </AnimatePresence>
        </figcaption>
      </figure>
      <ul ref={list} className="grid gap-2">
        {findings.map((x) => {
          const on = x.n === active;
          // The three that can cost money are written out; the seven that slow people down open on a tap.
          const full = x.sev === "H";
          const shown = full || open.includes(x.n);
          const body = (
            <>
              <p className="mt-1 text-[14px] leading-relaxed text-safaa/80">{x.d}</p>
              <p className="mt-2.5 rounded-xl bg-white/[.06] px-3 py-2.5 text-[14px] leading-relaxed text-safaa">
                <b className="font-semibold text-[#E3A582]">In Aktiv!</b> {x.fix}
              </p>
            </>
          );
          return (
            <li key={x.n} data-n={x.n}
              className={`grid grid-cols-[34px_1fr] gap-3 rounded-2xl transition-[background-color,box-shadow] duration-300 ${full ? "p-4" : "px-4 py-3"} ${on ? "bg-white/[.11] shadow-[inset_0_0_0_1px_var(--color-uns)]" : "bg-white/[.04]"}`}>
              <span className={`mt-0.5 h-fit rounded-full px-2 py-0.5 text-center text-[11px] font-bold ${full ? "bg-uns text-qarar" : "ring-1 ring-safaa/30"}`}>{x.sev}</span>
              <div>
                {full ? (
                  <h3 className="font-cabinet text-[18px] font-bold">{x.n}. {x.t}</h3>
                ) : (
                  <h3>
                    <button type="button" aria-expanded={shown} aria-controls={`finding-${x.n}`}
                      onClick={() => { setOpen((o) => (o.includes(x.n) ? o.filter((k) => k !== x.n) : [...o, x.n])); setActive(x.n); }}
                      className="flex min-h-7 w-full items-start justify-between gap-3 text-left font-cabinet text-[17px] font-bold">
                      <span>{x.n}. {x.t}</span>
                      <CaretDown aria-hidden size={16} weight="bold" className={`mt-1 shrink-0 text-safaa/70 transition-transform duration-200 ${shown ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                )}
                {full ? body : (
                  <AnimatePresence initial={false}>
                    {shown && (
                      <motion.div id={`finding-${x.n}`} className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EXPO }}>
                        {body}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─── Directions: the decision happens on screen. A and C step back, B steps up and gets stamped ─── */

export function DirectionsPick({ items }: { items: { f: string; h: string; b: string; v: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useRich();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "start 0.15"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const dim = useTransform(p, [0.2, 1], [1, 0.4]);
  const drop = useTransform(p, [0.2, 1], [0, 26]);
  const shrink = useTransform(p, [0.2, 1], [1, 0.94]);
  const grow = useTransform(p, [0.2, 1], [1, 1.05]);
  const lift = useTransform(p, [0.2, 1], [0, -14]);
  const stamp = useTransform(p, [0.7, 1], [0, 1]);
  const stampScale = useTransform(p, [0.7, 1], [1.5, 1]);
  const gray = useTransform(p, [0.2, 1], ["grayscale(0)", "grayscale(1)"]);
  const turnL = useTransform(p, [0.2, 1], [0, 26]);
  const turnR = useTransform(p, [0.2, 1], [0, -26]);
  const back = useTransform(p, [0.2, 1], [0, -160]);
  const front = useTransform(p, [0.2, 1], [0, 90]);
  return (
    <div ref={ref} className="mt-10 grid gap-6 [perspective:1600px] [transform-style:preserve-3d] lg:grid-cols-3">
      {items.map(({ f, h, b, v }) => {
        const picked = f.startsWith("b");
        const left = f.startsWith("a");
        const style = !rich ? undefined : picked
          ? { scale: grow, y: lift, z: front, zIndex: 2 }
          : { opacity: dim, y: drop, scale: shrink, filter: gray, rotateY: left ? turnL : turnR, z: back, transformOrigin: left ? "100% 50%" : "0% 50%" };
        return (
          <motion.figure key={f} className="relative" style={style}>
            <div className={`overflow-hidden rounded-2xl ring-1 ${picked ? "ring-2 ring-qarar" : "ring-qarar/10"}`}>
              <Image src={`/process/styleframes/${f}.jpg`} alt={`Styleframe ${h}`} width={800} height={500} className="h-auto w-full" />
            </div>
            {picked && (
              <motion.span aria-hidden style={rich ? { opacity: stamp, scale: stampScale } : undefined}
                className="absolute -right-3 -top-4 rotate-[8deg] rounded-xl border-[3px] border-uns bg-safaa px-3 py-1 font-cabinet text-[20px] font-extrabold uppercase tracking-wide text-uns-deep shadow-lg">
                Picked
              </motion.span>
            )}
            <figcaption className="mt-3">
              <h3 className="font-cabinet text-[20px] font-bold">{h}</h3>
              <p className="mt-1 text-[15px] leading-snug text-qarar/90">{b}</p>
              <p className={`mt-2 text-[14px] leading-snug ${picked ? "font-bold text-qarar" : "text-qarar/90"}`}>{v}</p>
            </figcaption>
          </motion.figure>
        );
      })}
    </div>
  );
}

/* ─── Measured: each row counts up and draws two thin bars, Signal against Aktiv! ─── */

function Count({ to, dp = 0, suffix = "", go }: { to: number; dp?: number; suffix?: string; go: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const fmt = (v: number) => v.toLocaleString("en-NG", { minimumFractionDigits: dp, maximumFractionDigits: dp }) + suffix;
  useEffect(() => {
    if (!go || reduce || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.2, ease: EXPO, onUpdate: (v) => { el.textContent = fmt(v); } });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, to, reduce]);
  // The real value is always in the markup (for readers and search); it only counts up on screen.
  return <span ref={ref} className="tabular-nums transition-opacity duration-300" style={{ opacity: go || reduce ? 1 : 0 }}>{fmt(to)}</span>;
}

export type Row = { k: string; s: number; a: number; unit?: string; dp?: number; lower?: boolean; note?: string };

export function MeasuredRows({ rows }: { rows: Row[] }) {
  const ref = useRef<HTMLTableSectionElement>(null);
  const go = useInView(ref, { amount: 0.3 });
  return (
    <tbody ref={ref} className="font-cabinet text-[18px]">
      {rows.map((r, i) => {
        const max = Math.max(r.s, r.a);
        const better = r.lower ? r.a < r.s : r.a > r.s;
        return (
          <tr key={r.k} className="border-b border-qarar/10 last:border-0">
            <th scope="row" className="p-4 font-switzer text-[15px] font-normal">{r.k}</th>
            {[{ v: r.s, us: false }, { v: r.a, us: true }].map(({ v, us }) => (
              <td key={String(us)} className={`p-4 ${us ? "font-bold" : ""}`}>
                <span className="block">
                  <Count to={v} dp={r.dp} suffix={r.unit} go={go} />
                  {us && r.note && <span className="ml-1.5 font-switzer text-[13px] font-normal text-qarar/60">{r.note}</span>}
                </span>
                <motion.span aria-hidden className={`mt-2 block h-[3px] origin-left rounded-full ${us ? (better ? "bg-uns" : "bg-qarar/50") : "bg-qarar/25"}`}
                  style={{ width: `${Math.max(4, (v / max) * 100)}%` }}
                  initial={{ scaleX: 0 }} animate={{ scaleX: go ? 1 : 0 }} transition={{ duration: go ? 1.1 : 0.2, ease: EXPO, delay: go ? 0.1 + i * 0.06 : 0 }} />
              </td>
            ))}
          </tr>
        );
      })}
    </tbody>
  );
}

/* ─── Decision log: filter by who made the call; rows slide into place ─── */

export function DecisionLog({ decisions, keyCalls }: { decisions: Decision[]; keyCalls: number[] }) {
  // Closed: the calls that shaped it, mine, in order. Open: every decision, filterable by who made it.
  const [all, setAll] = useState(false);
  const tabs = [
    { id: "all", label: "All", test: () => true },
    { id: "me", label: "My calls", test: (d: Decision) => !d.by.startsWith("My agents") },
    { id: "agents", label: "My agents' calls", test: (d: Decision) => d.by.startsWith("My agents") },
  ];
  const [tab, setTab] = useState("all");
  const t = tabs.find((x) => x.id === tab)!;
  const list = all ? decisions.filter(t.test) : decisions.filter((d) => keyCalls.includes(d.n));
  return (
    <>
      {all && <div role="tablist" aria-label="Who made the call" className="mt-8 inline-flex gap-1 rounded-full bg-safaa p-1">
        {tabs.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`relative min-h-10 rounded-full px-4 text-[14px] font-semibold transition-colors ${tab === x.id ? "text-safaa" : "text-qarar/80 hover:text-qarar"}`}>
            {tab === x.id && <motion.span layoutId="log-tab" className="absolute inset-0 rounded-full bg-qarar" transition={{ type: "spring", duration: 0.45, bounce: 0.15 }} />}
            <span className="relative">{x.label} <span className="tabular-nums">{decisions.filter(x.test).length}</span></span>
          </button>
        ))}
      </div>}
      <motion.ol id="decision-list" layout className="mt-5 grid gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((d) => (
            <motion.li key={d.n} layout
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }} transition={{ duration: 0.4, ease: EXPO }}
              className="grid gap-2 rounded-2xl bg-safaa p-4 ring-1 ring-qarar/10 md:grid-cols-[40px_150px_1fr_1fr] md:gap-4">
              <span className="font-cabinet text-[20px] font-bold text-uns-deep">{d.n}</span>
              <span className="text-[13px] text-qarar/70">{d.when}<br />{d.by}</span>
              <p className="text-[15px] font-semibold leading-snug">{d.what}</p>
              <p className="text-[15px] leading-snug text-qarar/75">{d.why}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ol>
      <button type="button" aria-expanded={all} aria-controls="decision-list" onClick={() => { setAll((v) => !v); setTab("all"); }}
        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-qarar px-6 font-semibold text-safaa transition-colors hover:bg-safaa hover:text-qarar">
        {all ? `Back to the ${keyCalls.length} that shaped it` : `See all ${decisions.length} decisions`}
        <CaretDown aria-hidden size={16} weight="bold" className={`transition-transform duration-200 ${all ? "rotate-180" : ""}`} />
      </button>
    </>
  );
}


/* ─── Hero: as you scroll away, the product tips back into the page ─── */

export function ScrollAway({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const rich = useRich();
  const ref = useRef<HTMLDivElement>(null);
  // Round 5: tied to the demo itself, not to the page. Nothing moves while you scroll down to it and
  // watch it; it only tips back once its top has passed the top of the screen and it's on its way out.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(useTransform(scrollYProgress, [0.08, 0.85], [0, 1], { clamp: true }), { stiffness: 140, damping: 26 });
  const rotateX = useTransform(p, [0, 1], [0, 20]);
  const scale = useTransform(p, [0, 1], [1, 0.88]);
  const y = useTransform(p, [0, 1], [0, 60]);
  const opacity = useTransform(p, [0.3, 1], [1, 0.35]);
  return (
    <div ref={ref} className={`[perspective:1600px] ${className}`}>
      <motion.div style={rich ? { rotateX, scale, y, opacity, transformOrigin: "50% 0%", transformStyle: "preserve-3d" } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}

/* ─── Hero: three market chips float around the product at different depths ─── */

const CHIPS = [
  // placed around the wide hero stage where the feature has only photo: above the top-right edge,
  // off the right edge, and off the bottom-left corner. The question and score sit left, so nothing lands on them.
  // None of these is in the demo's carousel, so a chip never shows a different chance from the live card beside it.
  { id: "grammy-ng", q: "A Nigerian Grammy", pos: "-top-7 right-[22%]", z: 50, d: 0 },
  { id: "petrol-1100", q: "Petrol over ₦1,100", pos: "-right-5 top-[46%] xl:-right-14", z: 180, d: 1.2 },
  { id: "detty-december", q: "3 sold-out shows", pos: "-bottom-8 -left-5 xl:-left-12", z: 80, d: 2.1 },
].map((c) => ({ ...c, img: `/img/m/${c.id}-sq.jpg`, pct: getMarket(c.id)!.yes }));

export function FloatChips() {
  const rich = useRich();
  if (!rich) return null;
  return (
    <>
      {CHIPS.map((c) => (
        <motion.div key={c.q} aria-hidden
          className={`pointer-events-none absolute z-20 hidden lg:block ${c.pos}`}
          style={{ z: c.z }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.9, bounce: 0.3, delay: 1.9 + c.d * 0.25 }}
        >
          <div className="tk-float flex items-center gap-2.5 rounded-2xl bg-night/90 py-2 pl-2 pr-4 text-chalk shadow-[0_24px_50px_-12px_rgb(20_18_16/.55)] ring-1 ring-white/10 backdrop-blur-md"
            style={{ animationDelay: `${c.d}s` }}>
            <span className="relative h-10 w-10 overflow-hidden rounded-xl"><Image src={c.img} alt="" fill sizes="80px" className="object-cover" /></span>
            <span className="font-sans">
              <span className="block text-[20px] font-bold leading-none [font-stretch:76%]">{c.pct}%</span>
              <span className="block text-[11.5px] text-chalk/70">{c.q}</span>
            </span>
          </div>
        </motion.div>
      ))}
    </>
  );
}

/* ─── Buttons that lean toward the pointer ─── */

export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const rich = useRich();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 15 }), y = useSpring(my, { stiffness: 220, damping: 15 });
  return (
    <motion.span className={`inline-flex ${className}`} style={rich ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!rich) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        my.set((e.clientY - (r.top + r.height / 2)) * 0.4);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}>
      {children}
    </motion.span>
  );
}

/* ─── Round three: every market's photo on one 3D ring, turning with time and with your scroll ─── */

export function PhotoRing({ photos }: { photos: { src: string; label: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollTurn = useTransform(scrollYProgress, [0, 1], [60, -200]);
  const drift = useMotionValue(0);
  const inView = useInView(ref);
  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0, last = performance.now();
    const tick = (t: number) => { drift.set(drift.get() - (t - last) * 0.006); last = t; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, inView, drift]);
  const rotateY = useTransform([scrollTurn, drift] as MotionValue<number>[], ([a, b]: number[]) => a + b);
  const n = photos.length;
  const W = narrow ? 150 : 250, H = narrow ? 96 : 160;
  const radius = Math.round(W / 2 / Math.tan(Math.PI / n)) + (narrow ? 10 : 24);

  if (reduce) {
    return (
      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {photos.map((ph) => (
          <figure key={ph.src} className="relative aspect-[16/10] overflow-hidden rounded-xl">
            <Image src={ph.src} alt={ph.label} fill sizes="300px" className="object-cover" />
          </figure>
        ))}
      </div>
    );
  }
  return (
    <div ref={ref} className="relative mt-12 overflow-hidden rounded-3xl bg-qarar pb-8 pt-16 [perspective:2200px] sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-6 text-center font-cabinet text-[13px] font-semibold uppercase tracking-[0.17em] text-safaa/50 sm:top-8">Every market, its own face</div>
      <div className="flex items-center justify-center" style={{ height: H * 2.5 }}>
      <motion.div className="relative [transform-style:preserve-3d]" style={{ width: W, height: H, rotateX: -10, rotateY }}>
        {photos.map((ph, i) => (
          <div key={ph.src} className="absolute inset-0 overflow-hidden rounded-xl shadow-[0_20px_40px_-10px_rgb(0_0_0/.6)] ring-1 ring-white/10 [backface-visibility:hidden]"
            style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)` }}>
            <Image src={ph.src} alt={ph.label} fill sizes={`${W * 2}px`} className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 font-sans text-[12px] font-semibold text-chalk">{ph.label}</span>
          </div>
        ))}
      </motion.div>
      </div>
      <p className="relative z-10 mx-auto mt-6 max-w-[520px] px-6 text-center text-[14px] text-safaa/70">
        Twelve photos, most of them Lagos, under one grade. Scroll to turn the ring.
      </p>
    </div>
  );
}
