"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useAktiv } from "@/lib/store";
import { CursorGlyph } from "@/components/process/Marks";
import { AktivProvider } from "@/lib/store";
import { getMarket } from "@/lib/markets";
import { Feature } from "@/components/aktiv/Feature";
import { MarketCard } from "@/components/aktiv/MarketCard";
import { Ticket } from "@/components/aktiv/Ticket";
import { Crowd, type CrowdPhase } from "@/components/aktiv/Crowd";
import { Wordmark } from "@/components/aktiv/Chrome";
import { Pct } from "@/components/aktiv/Num";
import { Line } from "@/components/aktiv/Line";

/** Aktiv! inside the Tekkarashi page: a Night Danfo window onto the product. */
export function ProductFrame({ children, className = "", label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-night font-sans text-chalk ring-1 ring-qarar/15 [color-scheme:dark] ${className}`}>
      {label && (
        <div className="flex items-center justify-between border-b border-white/[.07] px-4 py-3">
          <Wordmark className="text-[20px]" />
          <span className="mute text-[12.5px]">{label}</span>
        </div>
      )}
      {children}
    </div>
  );
}

export function HeroCard() {
  return (
    <AktivProvider>
      <HeroDemo />
    </AktivProvider>
  );
}

/**
 * The hero plays itself while it's on screen, like a person using it: Abdul's cursor drifts over on a
 * spring, hovers "No", presses it (a ripple, the button gives), and the ticket rises as a sheet with No
 * lit white while the feature sinks back. Then the sheet drops, the cursor drifts home and idles.
 * Touch the demo and the script stops for good, so it never fights the reader.
 */
function HeroDemo() {
  const box = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.5 });
  const reduce = useReducedMotion();
  const { prices } = useAktiv();
  const [open, setOpen] = useState(false);
  const [marketId, setMarketId] = useState("naira-1450");
  const [ripple, setRipple] = useState(0);
  const [note, setNote] = useState<string | undefined>("This is live. Watch.");
  const stopped = useRef(false);
  // Targets, smoothed by springs: x and y settle at different rates, so the path arcs like a hand.
  const tx = useMotionValue(0), ty = useMotionValue(0);
  const x = useSpring(tx, { stiffness: 42, damping: 12, mass: 1 });
  const y = useSpring(ty, { stiffness: 55, damping: 14, mass: 1 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const home = () => { tx.set(el.clientWidth - 170); ty.set(el.clientHeight - 70); };
    home();
    x.jump(tx.get()); y.jump(ty.get());
    if (!inView || reduce || stopped.current) return;
    let alive = true;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const go = (t: HTMLElement, fx = 0.5, fy = 0.55) => {
      const r = t.getBoundingClientRect(), b = el.getBoundingClientRect();
      tx.set(r.left - b.left + r.width * fx); ty.set(r.top - b.top + r.height * fy);
    };
    (async () => {
      await wait(1600);
      while (alive && !stopped.current) {
        const no = el.querySelector<HTMLAnchorElement>('a[href*="side=no"]');
        if (!no) return;
        setMarketId(no.getAttribute("href")!.split("/app/m/")[1].split("?")[0]);
        setNote(undefined);
        go(no, 0.6, 0.6);
        await wait(1100);
        if (!alive || stopped.current) return;
        no.dataset.demo = "hover";
        await wait(450);
        no.dataset.demo = "press"; setRipple((r) => r + 1);
        await wait(180);
        delete no.dataset.demo;
        setOpen(true);
        await wait(650);
        const lit = sheetRef.current?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]');
        if (lit) go(lit, 0.75, 0.7);
        setNote("No, lit white. Yes gets the same.");
        await wait(4200);
        if (!alive || stopped.current) return;
        setOpen(false); setNote(undefined);
        home();
        await wait(900);
        setNote("This is live. Watch.");
        await wait(6500);
      }
    })();
    return () => { alive = false; };
  }, [inView, reduce, tx, ty, x, y]);

  const m = getMarket(marketId)!;
  return (
    <ProductFrame label="Live demo, prices move">
      <div ref={box} className="relative overflow-hidden p-3 [perspective:1400px] sm:p-4"
        onPointerDown={() => { stopped.current = true; setNote(undefined); setOpen(false); }}>
        {/* the feature sinks back while the sheet is up */}
        <motion.div animate={open ? { scale: 0.93, rotateX: 6, opacity: 0.45, filter: "blur(2px)" } : { scale: 1, rotateX: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ type: "spring", duration: 0.7, bounce: 0.1 }} style={{ transformOrigin: "50% 0%" }}>
          <Feature ids={["naira-1450", "arsenal-mufc", "btc-120k"]} />
        </motion.div>
        {/* on the wide stage the sheet rises centred at phone-sheet width, as it does in the product */}
        <div className="pointer-events-none absolute inset-x-3 bottom-0 top-[8%] flex justify-center sm:inset-x-4">
          <AnimatePresence>
            {open && (
              <motion.div ref={sheetRef} key="sheet" className="pointer-events-auto h-full w-full max-w-[560px] overflow-hidden rounded-t-[28px] bg-card px-5 pt-3 shadow-[0_-30px_80px_rgb(0_0_0/.6)] ring-1 ring-white/10"
                initial={{ y: "105%" }} animate={{ y: 0 }} exit={{ y: "105%", transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }}
                transition={{ type: "spring", duration: 0.65, bounce: 0.16 }}>
                <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/20" aria-hidden />
                <div className="[zoom:0.82]"><Ticket m={m} price={prices[m.id]} initialSide="no" bare /></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {!reduce && (
          <motion.div className="pointer-events-none absolute left-0 top-0 z-30" style={{ x, y }}>
            <AnimatePresence>
              <motion.span key={ripple} aria-hidden className="absolute -left-4 -top-4 h-8 w-8 rounded-full bg-uns"
                initial={{ scale: 0.2, opacity: ripple ? 0.6 : 0 }} animate={{ scale: 2.6, opacity: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
            </AnimatePresence>
            <div className="tk-bob"><CursorGlyph note={note} /></div>
          </motion.div>
        )}
      </div>
    </ProductFrame>
  );
}

/** The number never jumps: each digit spins to its new value. */
export function NumberDemo() {
  const [v, setV] = useState(63);
  return (
    <ProductFrame className="p-6">
      <div className="flex items-end justify-between gap-4">
        <div className="flex items-end gap-2.5">
          <Pct value={v} className="score text-[120px]" />
          <span className="pb-3 text-[14px] leading-tight">chance<br />of yes</span>
        </div>
        <div className="flex gap-2 pb-3">
          <button onClick={() => setV((x) => Math.max(1, x - 7))} className="press min-h-11 rounded-full bg-raised px-4 font-semibold hover:bg-lift">−7</button>
          <button onClick={() => setV((x) => Math.min(99, x + 9))} className="press on-yellow min-h-11 rounded-full bg-danfo px-4 font-semibold text-ink">+9</button>
        </div>
      </div>
      <p className="mute mt-2 text-[14px]">Press the buttons. Each digit spins to its new value, so you feel how far the price moved.</p>
    </ProductFrame>
  );
}

/** The Line: one instrument per kind of question. */
export function LinesDemo() {
  const ids = ["naira-1450", "detty-december", "btc-6pm", "arsenal-mufc"];
  return (
    <AktivProvider>
      <div className="grid gap-3 sm:grid-cols-2">
        {ids.map((id) => {
          const m = getMarket(id)!;
          return (
            <ProductFrame key={id} className="p-5">
              <p className="text-[15px] font-semibold leading-snug">{m.question}</p>
              <div className="mt-4"><Line id={id} /></div>
            </ProductFrame>
          );
        })}
      </div>
    </AktivProvider>
  );
}

export function TicketDemo() {
  return (
    <AktivProvider>
      <ProductFrame className="p-2 sm:p-3">
        <Ticket m={getMarket("inflation-15")!} price={8} />
      </ProductFrame>
    </AktivProvider>
  );
}

export function CrowdDemo() {
  const [phase, setPhase] = useState<CrowdPhase>("split");
  const [run, setRun] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const seen = useInView(wrap, { amount: 0.6 });
  // It settles by itself every time you reach it (scrolling down or back up); the button replays it.
  useEffect(() => { if (seen) { const t = setTimeout(() => setRun((r) => r + 1), 600); return () => clearTimeout(t); } }, [seen]);
  useEffect(() => {
    setPhase("split");
    if (run === 0) return;
    const a = setTimeout(() => setPhase("verdict"), 600);
    const b = setTimeout(() => setPhase("formed"), 2200);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [run]);
  return (
    <div ref={wrap}>
    <ProductFrame label="Resolution moment">
      <Crowd yes={300} no={130} phase={phase} className="block h-[300px] w-full" />
      <div className="flex items-center justify-between gap-3 border-t border-white/[.07] p-3">
        <span className="mute text-[14px]">Each dot is 10 traders. Filled said yes, outlined said no. The winners turn yellow once it settles.</span>
        <button onClick={() => setRun((r) => r + 1)} className="press on-yellow min-h-11 shrink-0 rounded-full bg-danfo px-5 font-semibold text-ink">
          {run ? "Settle again" : "Settle it"}
        </button>
      </div>
    </ProductFrame>
    </div>
  );
}
