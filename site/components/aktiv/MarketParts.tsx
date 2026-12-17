"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowsLeftRight, CalendarCheck, Clock, Gauge, Scales, SealCheck, UsersThree } from "@phosphor-icons/react";
import { ask, compact, rng, SPREAD, type Market } from "@/lib/markets";
import { useLang } from "@/lib/i18n";
import { NewTag } from "./New";

const EASE = [0.23, 1, 0.32, 1] as const;

/** The market's health in one line of icons, not a grid of boxes. */
export function MarketStats({ m }: { m: Market }) {
  const { t } = useLang();
  const items = [
    { I: ArrowsLeftRight, k: "Traded", v: compact(m.volume) },
    { I: UsersThree, k: "People with a view", v: m.traders.toLocaleString("en-NG") },
    { I: Scales, k: "Spread", v: `₦${SPREAD}` },
    { I: Gauge, k: "Moves ₦1 per", v: compact(m.depth) },
  ];
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {items.map(({ I, k, v }) => (
        <li key={k} className="flex items-center gap-2.5">
          <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-white/[.06] text-chalk/80"><I size={17} weight="bold" /></span>
          <span>
            <span className="mute block text-[12px] leading-none">{t(k)}</span>
            <span className="mt-1 block text-[15px] font-semibold leading-none tnum">{v}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** How it settles, told as the three things that will happen, in order. */
export function SettleSteps({ m }: { m: Market }) {
  const { lang, t } = useLang();
  const steps = [
    { I: Clock, h: t("Trading closes"), b: m.closes },
    { I: SealCheck, h: t("The source is read"), b: `${m.settles.source}. ${m.settles.at}.` },
    { I: CalendarCheck, h: t("Shares pay out"), b: `${m.settles.rule} ${t("Winning shares pay ₦100 each, straight to your wallet.")}` },
  ];
  return (
    <>
    {lang === "pcm" && <p className="mute -mt-2 mb-4 text-[13px]">{t("Rules stay in English: it's the official wording.")}</p>}
    <ol className="relative">
      {steps.map(({ I, h, b }, i) => (
        <li key={h} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden className="absolute left-[19px] top-11 bottom-1 w-px bg-white/[.1]" />}
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/[.08] text-chalk ring-1 ring-inset ring-white/10"><I size={19} weight="bold" aria-hidden /></span>
          <div className="pt-1.5">
            <h3 className="text-[15px] font-semibold">{h}</h3>
            <p className="mute mt-1 max-w-[560px] text-[14.5px] leading-snug">{b}</p>
          </div>
        </li>
      ))}
    </ol>
    </>
  );
}

/**
 * What a share is, drawn: ₦100 split between the two sides, plus the ₦2 that keeps a price on offer.
 * Both sides are the same neutral, told apart by label and position, never by colour.
 */
export function ShareAnatomy({ p }: { p: number }) {
  const yes = ask(p, "yes"), no = ask(p, "no");
  const { t } = useLang();
  return (
    <div>
      <div className="flex items-baseline justify-between text-[13px]">
        <span className="mute">{t("One share pays")}</span>
        <span className="font-semibold tnum">{t("₦100 if right, ₦0 if wrong")}</span>
      </div>
      {/* Labels sit above the bar, pinned to its two ends, so a 7% side can't crush its own price.
          The bar itself stays true to scale. */}
      <div role="img" className="mt-3"
        aria-label={`A Yes share costs ₦${yes} and a No share costs ₦${no}. Together ₦${yes + no}: ₦100 of payout plus ₦${SPREAD} of spread.`}>
        <div aria-hidden className="flex items-baseline justify-between gap-4 text-[15px] font-semibold">
          <span className="flex items-baseline gap-2">Yes <span className="tnum text-chalk/70">₦{yes}</span></span>
          <span className="flex items-baseline gap-2"><span className="tnum text-chalk/70">₦{no}</span> No</span>
        </div>
        <div aria-hidden className="mt-2 flex h-3 gap-px overflow-hidden rounded-full">
          <motion.div layout transition={{ duration: 0.5, ease: EASE }} className="min-w-1.5 rounded-l-full bg-white/[.32]" style={{ width: `${(yes / (yes + no)) * 100}%` }} />
          <motion.div layout transition={{ duration: 0.5, ease: EASE }} className="min-w-1.5 flex-1 rounded-r-full bg-white/[.12]" />
        </div>
      </div>
      <div className="mute mt-3 grid gap-2 text-[14px] leading-snug sm:grid-cols-2">
        <p><b className="font-semibold text-chalk">{t("The price is the chance.")}</b> {t("Yes at ₦{yes} means people think it's about {p}% likely.", { yes, p })}</p>
        <p><b className="font-semibold text-chalk">{t("Yes + No = ₦{sum}.", { sum: yes + no })}</b> {t("₦{spread} over ₦100 pays the market maker who keeps a price on offer. Sell any time before it closes.", { spread: SPREAD })}</p>
      </div>
    </div>
  );
}

const NAMES = ["Chidi O.", "Aisha B.", "Tunde A.", "Ngozi E.", "Femi K.", "Zainab M.", "Emeka U.", "Kemi S.", "Ibrahim D.", "Bisi L.", "Segun T.", "Amaka N."];
const TONES = ["#3B2F1E", "#1E2B3B", "#2B1E3B", "#1E3B2C", "#3B1E24", "#2E2E2E"];
type Call = { id: number; who: string; side: "yes" | "no"; amount: number; ago: number };

/**
 * Latest calls. Demo activity, seeded per market so it reads the same every visit; when the live
 * price moves, a new call slides in on the side that moved it. Both sides share one neutral chip.
 */
export function LatestCalls({ m, p }: { m: Market; p: number }) {
  const { t } = useLang();
  const [calls, setCalls] = useState<Call[]>(() => {
    const r = rng(m.seed * 7);
    // a shuffled copy (Fisher-Yates, seeded), so six rows never repeat a name and server and browser agree
    const names = [...NAMES];
    for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
    return Array.from({ length: 6 }, (_, i) => ({
      id: i, who: names[i], side: r() * 100 < m.yes ? "yes" : "no",
      amount: [500, 1000, 2000, 5000, 10000, 25000][Math.floor(r() * 6)], ago: 2 + i * 3 + Math.floor(r() * 3),
    }));
  });
  const last = useRef(p);
  const n = useRef(100);
  useEffect(() => {
    if (p === last.current) return;
    const side: Call["side"] = p > last.current ? "yes" : "no";
    last.current = p;
    const r = rng(n.current * 13 + m.seed);
    const call = { id: n.current++, who: NAMES[(n.current * 5 + Math.floor(r() * 3)) % NAMES.length], side, amount: [1000, 2000, 5000, 10000][Math.floor(r() * 4)], ago: 0 };
    setCalls((c) => [call, ...c.map((x) => ({ ...x, ago: x.ago + 1 }))].slice(0, 6));
  }, [p, m.seed]);

  return (
    <ul className="flex flex-col" aria-live="off">
      <AnimatePresence initial={false}>
        {calls.map((c) => (
          <motion.li key={c.id} layout
            initial={{ opacity: 0, y: -10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.4, ease: EASE }}
            className={`-mx-2 flex items-center gap-3 rounded-xl border-t border-white/[.06] px-2 py-3 first:border-0 ${c.ago === 0 ? "fresh" : ""}`}>
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-bold text-chalk/90 ring-1 ring-white/10"
              style={{ background: TONES[c.who.charCodeAt(0) % TONES.length] }}>
              {c.who.split(" ").map((w) => w[0]).join("")}
            </span>
            <span className="min-w-0 flex-1 text-[14.5px]">
              <b className="font-semibold">{c.who}</b> <span className="mute">{t("bought")}</span>{" "}
              <span className="rounded-full bg-white/[.09] px-2 py-0.5 text-[13px] font-semibold ring-1 ring-inset ring-white/10">{c.side === "yes" ? "Yes" : "No"}</span>
              {c.ago === 0 && <NewTag className="ml-1.5 align-[1px]" />}
            </span>
            <span className="text-right">
              <span className="block text-[14.5px] font-semibold tnum">₦{c.amount.toLocaleString("en-NG")}</span>
              <span className="mute block text-[12px]">{c.ago === 0 ? t("just now") : t("{m} min ago", { m: c.ago })}</span>
            </span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
