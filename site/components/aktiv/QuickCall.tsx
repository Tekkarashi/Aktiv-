"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Check, X } from "@phosphor-icons/react";
import { legKey, naira, quote, type Market, type Outcome, type Side } from "@/lib/markets";
import { useAktiv } from "@/lib/store";
import { Naira, Pct } from "./Num";
import { OutcomeMark } from "./Outcomes";
import { useLang } from "@/lib/i18n";

const AMOUNTS = [500, 1000, 5000];

/**
 * Round 7: the payout, right on the card. Tapping Yes, No or an answer on a card in the list opens this
 * in place of the buttons, the way Polymarket and Kalshi do, so you can see what a call pays without
 * leaving the list. Tapping the rest of the card still opens the market.
 * The audit rules still hold: it opens on ₦1,000 so the payout shows before you type, chance and payout
 * sit side by side at equal size, and the line under them says what the money buys.
 */
export function QuickCall({ m, price, side: initialSide, outcome, onClose, float = false }: {
  m: Market; price: number; side: Side; outcome?: Outcome; onClose: () => void;
  /** On the carousel it floats over the photo as its own panel; on a card it rises over the card's foot. */
  float?: boolean;
}) {
  const { buy, wallet, user } = useAktiv();
  const { t } = useLang();
  const reduce = useReducedMotion();
  const id = useId();
  const [side, setSide] = useState<Side>(initialSide);
  const [amount, setAmount] = useState(1000);
  const [done, setDone] = useState<null | { shares: number; cost: number; side: Side }>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => setSide(initialSide), [initialSide]);
  // Focus moves into the panel when it opens, and Escape closes it.
  useEffect(() => {
    // Focus the panel itself, not a side: a ring on Yes would read as a nudge toward Yes.
    box.current?.focus({ preventScroll: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  const q = quote(m, price, side, amount);
  const tooMuch = !!user && q.cost > wallet;
  const impactWarn = q.impact > 0.05;
  const sideName = (s: Side) => (s === "yes" ? t("Yes") : t("No"));
  const next = `/app/m/${m.id}?side=${side}${outcome ? `&o=${outcome.id}` : ""}`;

  function onBuy() {
    const p = buy(legKey(m.id, outcome?.id), side, amount);
    if (p) setDone({ shares: p.shares, cost: q.cost, side });
  }

  return (
    <motion.div
      ref={box}
      tabIndex={-1}
      style={{ outline: "none" }}
      data-quick
      role="group"
      aria-label={outcome ? t("Calling {o}", { o: outcome.label }) : t("Call it")}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, transition: { duration: 0.16 } }}
      transition={{ type: "spring", duration: 0.42, bounce: 0.08 }}
      className={float
        ? "card relative cursor-default px-5 pb-5 pt-4 outline-none"
        : "absolute inset-x-0 bottom-0 z-10 cursor-default rounded-b-[24px] bg-card px-5 pb-5 pt-3.5 shadow-[0_-22px_26px_-6px_var(--color-card)] outline-none"}
    >
      {outcome && (
        <div className="mb-2 flex items-center gap-2">
          <span className="flex min-w-0 flex-1 items-center gap-2 text-[14px] font-semibold">
            <OutcomeMark o={outcome} size={22} />
            <span className="truncate">{outcome.label}</span>
          </span>
          <CloseBtn onClose={onClose} label={t("Close")} />
        </div>
      )}
      {/* Side switch: the same neutral white pill as the full ticket */}
      <div className="flex items-center gap-1.5">
      <div role="radiogroup" aria-label={t("Your side")} className="grid flex-1 grid-cols-2 gap-1 rounded-2xl bg-raised p-1">
        {(["yes", "no"] as Side[]).map((s) => {
          const on = side === s;
          return (
            <button key={s} type="button" role="radio" aria-checked={on} onClick={() => setSide(s)}
              className={`press relative flex h-10 items-center justify-between rounded-xl px-3.5 text-[14px] font-semibold ${on ? "text-ink" : "mute hover:text-chalk"}`}>
              {on && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-xl bg-chalk" transition={{ type: "spring", duration: 0.35, bounce: 0.12 }} />}
              <span className="relative">{sideName(s)}</span>
              <span className="relative tnum">₦{quote(m, price, s, 0).start}</span>
            </button>
          );
        })}
      </div>
      {!outcome && <CloseBtn onClose={onClose} label={t("Close")} />}
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label={t("Quick amounts")}>
        {AMOUNTS.map((v) => (
          <button key={v} type="button" onClick={() => setAmount(v)} aria-pressed={amount === v}
            className={`press h-9 rounded-xl text-[13px] font-medium tnum ${amount === v ? "bg-chalk/90 text-ink" : "bg-raised hover:bg-lift"}`}>
            {naira(v)}
          </button>
        ))}
      </div>

      {/* Chance and payout, equal weight (audit finding 3) */}
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        <div className="rounded-2xl bg-raised px-3.5 py-2">
          <div className="mute text-[12px]">{t("Chance of {side}", { side: sideName(side) })}</div>
          <Pct value={q.chance} className="score block text-[28px]" />
        </div>
        <div className="rounded-2xl bg-raised px-3.5 py-2" aria-live="polite">
          <div className="mute text-[12px]">{t("If you're right")}</div>
          <Naira value={q.payout} className="score block text-[28px] text-danfo" />
        </div>
      </div>

      {/* The same price-impact rule as the full ticket (audit finding 1), in one line */}
      {impactWarn && (
        <p role="status" className="mt-2 text-[12.5px] leading-snug text-chalk/80">
          {t("Big for this market: you pay {pct}% over the price shown.", { pct: Math.round(q.impact * 100) })}
        </p>
      )}
      {user ? (
        <button type="button" onClick={onBuy} disabled={!q.shares || tooMuch}
          className="press on-yellow mt-2.5 flex h-12 w-full items-center justify-center rounded-2xl bg-danfo text-[15px] font-semibold text-ink hover:bg-[#ffda45] disabled:bg-raised disabled:text-chalk/45">
          {tooMuch ? t("Not enough in your wallet") : t("Buy {n} {side} shares for {cost}", { n: q.shares, side: sideName(side), cost: naira(q.cost) })}
        </button>
      ) : (
        <Link href={`/app/signin?next=${encodeURIComponent(next)}`}
          className="press on-yellow mt-2.5 flex h-12 w-full items-center justify-center rounded-2xl bg-danfo text-[15px] font-semibold text-ink hover:bg-[#ffda45]">
          {t("Sign in to buy")}
        </Link>
      )}

      {/* Bought: a short receipt in the same spot */}
      <AnimatePresence>
        {done && (
          <motion.div role="status" className={`absolute inset-0 flex flex-col items-center justify-center gap-3 bg-card px-5 text-center ${float ? "rounded-[24px]" : "rounded-b-[24px]"}`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.span className="grid h-12 w-12 place-items-center rounded-full bg-danfo text-ink"
              initial={reduce ? false : { scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.45, bounce: 0.35 }}>
              <Check size={24} weight="bold" aria-hidden />
            </motion.span>
            <div>
              <p className="text-[18px] font-semibold">{t("You called it")}</p>
              <p className="mute mt-1 text-[13.5px] leading-snug">
                {outcome
                  ? t("{n} {side} shares on {o} for {cost}. If you're right, they pay {payout}.", { n: done.shares, side: sideName(done.side), o: outcome.label, cost: naira(done.cost), payout: naira(done.shares * 100) })
                  : t("{n} {side} shares for {cost}. If {side} wins, they pay {payout}.", { n: done.shares, side: sideName(done.side), cost: naira(done.cost), payout: naira(done.shares * 100) })}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/app/portfolio" className="press on-yellow inline-flex h-10 items-center rounded-xl bg-danfo px-4 text-[14px] font-semibold text-ink">{t("See portfolio")}</Link>
              <button type="button" onClick={onClose} className="press h-10 rounded-xl bg-raised px-4 text-[14px] font-semibold hover:bg-lift">{t("Done")}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function CloseBtn({ onClose, label }: { onClose: () => void; label: string }) {
  return (
    <button type="button" onClick={onClose} aria-label={label}
      className="press grid h-11 w-11 shrink-0 place-items-center rounded-full text-chalk/60 hover:bg-white/[.08] hover:text-chalk">
      <X size={16} weight="bold" aria-hidden />
    </button>
  );
}
