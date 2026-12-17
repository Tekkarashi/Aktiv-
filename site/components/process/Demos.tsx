"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useAktiv } from "@/lib/store";
import { CursorGlyph } from "@/components/process/Marks";
import { AktivProvider } from "@/lib/store";
import { getMarket } from "@/lib/markets";
import { Feature } from "@/components/aktiv/Feature";
import { MarketCard, SideButtons } from "@/components/aktiv/MarketCard";
import { Chapter } from "@/components/process/Premium";
import { bid, quote } from "@/lib/markets";
import { Ticket } from "@/components/aktiv/Ticket";
import { Crowd, type CrowdPhase } from "@/components/aktiv/Crowd";
import { Wordmark } from "@/components/aktiv/Chrome";
import { Naira, Pct } from "@/components/aktiv/Num";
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
 * The hero plays itself while it's on screen, like a person using it, and the cursor narrates what the
 * design is doing at each step. It drifts to a side, presses it for real (the card's own quick payout
 * opens, the same one people use), points at the payout, raises the amount so the payout rolls, then
 * closes it and fades away. Sides alternate each round. The cursor is only on screen while it's working.
 * Touch the demo and the script stops for good, so it never fights the reader. Focus is handed back after
 * each scripted press, so a keyboard reader is never pulled into the demo.
 */
function HeroDemo() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [ripple, setRipple] = useState(0);
  const [note, setNote] = useState<string | undefined>(undefined);
  const [show, setShow] = useState(false);
  const stopped = useRef(false);
  // Targets, smoothed by springs: x and y settle at different rates, so the path arcs like a hand.
  const tx = useMotionValue(0), ty = useMotionValue(0);
  const x = useSpring(tx, { stiffness: 42, damping: 12, mass: 1 });
  const y = useSpring(ty, { stiffness: 55, damping: 14, mass: 1 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const home = () => { tx.set(el.clientWidth - 190); ty.set(el.clientHeight - 90); };
    home();
    x.jump(tx.get()); y.jump(ty.get());
    if (!inView || reduce || stopped.current) return;
    let alive = true;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const ok = () => alive && !stopped.current;
    const go = (t: Element, fx = 0.5, fy = 0.55) => {
      const r = t.getBoundingClientRect(), b = el.getBoundingClientRect();
      tx.set(r.left - b.left + r.width * fx); ty.set(r.top - b.top + r.height * fy);
    };
    // A scripted press that leaves the reader's focus where it was.
    const press = async (t: HTMLElement) => {
      const prev = document.activeElement as HTMLElement | null;
      t.dataset.demo = "hover"; await wait(380);
      t.dataset.demo = "press"; setRipple((r) => r + 1); await wait(170);
      delete t.dataset.demo;
      t.click();
      await wait(30);
      if (el.contains(document.activeElement)) {
        if (prev && prev !== document.body && !el.contains(prev)) prev.focus({ preventScroll: true });
        else (document.activeElement as HTMLElement).blur();
      }
    };
    const find = (root: ParentNode, sel: string, text: string) =>
      [...root.querySelectorAll<HTMLElement>(sel)].find((b) => b.textContent?.trim().startsWith(text) && b.offsetParent);
    (async () => {
      await wait(1800);
      let side: "Yes" | "No" = "No";
      while (ok()) {
        const btn = find(el, "button", side);
        if (!btn || !btn.textContent?.includes("₦")) { await wait(1500); continue; }
        setShow(true);
        setNote("Yes and No wear the same colour, so nothing nudges you.");
        go(btn, 0.6, 0.6);
        await wait(2500); if (!ok()) return;
        // the front page may have turned while the cursor travelled: re-aim at the side on screen now
        const now = find(el, "button", side);
        if (!now) continue;
        if (now !== btn) { go(now, 0.6, 0.6); await wait(800); if (!ok()) return; }
        setNote(undefined);
        await press(now);
        await wait(700); if (!ok()) return;
        const panel = el.querySelector<HTMLElement>("[data-quick]");
        if (!panel) { setShow(false); home(); await wait(3000); continue; }
        const payout = [...panel.querySelectorAll<HTMLElement>("div")].find((d) => d.firstElementChild?.textContent === "If you're right");
        if (payout) go(payout, 0.55, 0.75);
        setNote(`${side} opens right here, with the payout shown before you pay.`);
        await wait(3000); if (!ok()) return;
        const more = find(panel, "button", "₦5,000");
        if (more) {
          go(more, 0.5, 0.6); setNote(undefined);
          await wait(1100); if (!ok()) return;
          await press(more);
          if (payout) go(payout, 0.55, 0.75);
          setNote("Change the amount and the payout rolls to match.");
          await wait(2800); if (!ok()) return;
        }
        const close = panel.querySelector<HTMLElement>('button[aria-label="Close"]');
        setNote(undefined);
        if (close) { go(close, 0.5, 0.5); await wait(1000); if (!ok()) return; await press(close); }
        setShow(false);
        home();
        side = side === "No" ? "Yes" : "No";
        await wait(5500);
      }
    })();
    return () => { alive = false; };
  }, [inView, reduce, tx, ty, x, y]);

  return (
    <ProductFrame label="Live demo, prices move">
      <div ref={box} className="relative overflow-hidden p-3 sm:p-4"
        onPointerDown={() => { stopped.current = true; setNote(undefined); setShow(false); }}>
        <Feature ids={["naira-1450", "arsenal-mufc", "btc-120k"]} />
        {!reduce && (
          <motion.div className="pointer-events-none absolute left-0 top-0 z-30" style={{ x, y }}
            initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.9 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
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

/**
 * The three calls as a chapter: each over a photo of its own market, with the real product frosted on
 * top. Prices are live from the same store as the product, so the numbers on the glass move.
 */
export function CallsChapter() {
  return (
    <AktivProvider>
      <CallsChapterInner />
    </AktivProvider>
  );
}

function CallsChapterInner() {
  const { prices } = useAktiv();
  const naira = getMarket("naira-1450")!, match = getMarket("arsenal-mufc")!, btc = getMarket("btc-6pm")!;
  const p = prices[naira.id];
  const q = quote(naira, p, "yes", 1000);
  const back = q.shares * bid(p, "yes");
  return (
    <Chapter tone="light" items={[
      {
        title: "Every naira has a row",
        body: "What your shares cost, what stays in your wallet, what selling straight back returns, and what you get if you're wrong. All of it before you pay, with no fee left unexplained.",
        photo: "/img/m/naira-1450.jpg", alt: "Naira notes counted out by hand", href: "/app/m/naira-1450", cta: "Open this market",
        panel: (
          <div>
            <p className="text-[14px] font-semibold leading-snug">{naira.question}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-white/[.08] p-3.5"><div className="mute text-[12.5px]">Chance of Yes</div><Pct value={q.chance} className="score mt-1.5 block text-[34px]" /></div>
              <div className="rounded-2xl bg-white/[.08] p-3.5"><div className="mute text-[12.5px]">If you&apos;re right</div><Naira value={q.payout} className="score mt-1.5 block text-[34px] text-danfo" /></div>
            </div>
            <dl className="mt-2 text-[13.5px]">
              {[["You pay", fmtN(q.cost)], ["If you sell straight back", fmtN(back)], ["If you're wrong", "₦0"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-white/[.08] py-2 last:border-0"><dt className="mute">{k}</dt><dd className="font-medium tnum">{v}</dd></div>
              ))}
            </dl>
          </div>
        ),
      },
      {
        title: "Yes and No are equals",
        body: "A coloured side is a nudge, and a market must never nudge. Both sides wear the same neutral until you pick, and your pick lights white either way.",
        photo: "/img/m/arsenal-mufc.jpg", alt: "A packed football stadium under lights", href: "/app/m/arsenal-mufc", cta: "Open this market",
        panel: (
          <div>
            <p className="text-[15px] font-semibold leading-snug">{match.question}</p>
            <div className="mt-3"><SideButtons m={match} p={prices[match.id]} size="lg" /></div>
            <p className="mute mt-3 text-[13px]">Same shape, same colour, same weight. Only the price differs.</p>
          </div>
        ),
      },
      {
        title: "The Line",
        body: "Every market shows where reality is now against the line the question draws, so you can judge the gap yourself instead of only reading what the crowd thinks.",
        photo: "/img/m/btc-6pm.jpg", alt: "A man checking his phone at night", href: "/app/m/btc-6pm", cta: "Open this market",
        panel: (
          <div>
            <p className="text-[15px] font-semibold leading-snug">{btc.question}</p>
            <div className="mt-4"><Line id={btc.id} /></div>
          </div>
        ),
      },
    ]} />
  );
}

const fmtN = (v: number) => `₦${v.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
