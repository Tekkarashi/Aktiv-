"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useDragControls, useReducedMotion } from "motion/react";
import { X, Info } from "@phosphor-icons/react";
import { bid, legKey, naira, quote, type Market, type Outcome, type Side } from "@/lib/markets";
import { OutcomeMark } from "./Outcomes";
import { useAktiv } from "@/lib/store";
import { Naira, Pct } from "./Num";
import { ShareCall } from "./Share";
import { useLang } from "@/lib/i18n";
import { amountHint, MAX_ORDER } from "@/lib/ticket";
import { holdScroll, scrollToHash } from "@/lib/smooth";

const PRESETS = [500, 1000, 5000, 10000];

/**
 * The trade ticket. Rules it follows (from the Signal audit, kept from round 1):
 * 1. You see your payout before you type: it opens on ₦1,000.
 * 2. Chance and payout get equal weight, side by side.
 * 3. Every naira is accounted for: shares × average price, plus what stays in your wallet.
 * 4. If your order moves the price more than 5%, it says so before you buy.
 * Round 2: browsing is open; only buying asks you to sign in (KYC gates the trade, not the look).
 */
export function Ticket({ m, price, initialSide = "yes", bare = false, outcome, onLeave }: { m: Market; price: number; initialSide?: Side; bare?: boolean; outcome?: Outcome; onLeave?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const { buy, wallet, user } = useAktiv();
  const { t } = useLang();
  const [side, setSide] = useState<Side>(initialSide);
  const [amount, setAmount] = useState(1000);
  const [done, setDone] = useState<null | { shares: number; payout: number; side: Side; cost: number }>(null);
  const id = useId();
  const reduce = useReducedMotion();
  useEffect(() => setSide(initialSide), [initialSide]);
  const amtRef = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState(1000);
  const q = quote(m, price, side, amount);
  const tooMuch = !!user && q.cost > wallet;
  const impactWarn = q.impact > 0.05;
  const longShot = q.chance < 15;
  const maxAmount = Math.min(MAX_ORDER, Math.floor(wallet));
  // The line under the field: what the amount buys, or exactly why it can't. Never empty, so nothing jumps.
  const one = quote(m, price, side, 0).start;
  // Round 7: what you'd get if you changed your mind straight away. On cheap shares the ₦2 spread is a big
  // share of the price (₦1,000 on a 9% long shot comes back as about ₦770), and nobody says so before you buy.
  const backNow = q.shares * bid(price, side);
  const backLoss = q.cost > 0 ? 1 - backNow / q.cost : 0;
  const h = amountHint({ amount, typed, shares: q.shares, cost: q.cost, wallet, signedIn: !!user, oneShare: naira(one), max: naira(MAX_ORDER) });
  const hint = { text: t(h.key, h.vars), bad: h.bad };
  const set = (v: number) => { setTyped(v); setAmount(Math.min(MAX_ORDER, v)); };

  function onBuy() {
    const cost = q.cost;
    const p = buy(legKey(m.id, outcome?.id), side, amount);
    if (p) setDone({ shares: p.shares, payout: p.shares * 100, side, cost });
  }

  return (
    <section aria-labelledby={`${id}-h`} className={`relative ${bare ? "" : "card overflow-hidden p-5 sm:p-6"}`}>
      <h2 id={`${id}-h`} className="text-[17px] font-semibold">{t("Call it")}</h2>
      {/* A bigger market: which answer this ticket is for. Picked from the list of answers. */}
      {outcome && (
        <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-white/[.05] p-2.5 pr-3.5 ring-1 ring-inset ring-white/[.07]">
          <OutcomeMark o={outcome} size={32} />
          <span className="min-w-0 flex-1">
            <span className="mute block text-[12px]">{t("Your answer")}</span>
            <span className="block truncate text-[15px] font-semibold">{outcome.label}</span>
          </span>
          <a href="#answers" onClick={onLeave} className="mute inline-flex min-h-6 shrink-0 items-center text-[13px] font-medium underline-offset-4 hover:text-chalk hover:underline">{t("Change")}</a>
        </div>
      )}

      {/* Side switch: the pill slides. Both sides light the same white: no colour nudges you to a side. */}
      <div role="radiogroup" aria-label={t("Your side")} className="mt-3 grid grid-cols-2 gap-1 rounded-2xl bg-raised p-1">
        {(["yes", "no"] as Side[]).map((s) => {
          const on = side === s;
          return (
            <button key={s} role="radio" aria-checked={on} onClick={() => setSide(s)}
              className={`press relative flex h-12 items-center justify-between rounded-xl px-4 text-[15px] font-semibold ${on ? "text-ink" : "mute hover:text-chalk"}`}>
              {on && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-xl bg-chalk" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} />}
              <span className="relative">{s === "yes" ? "Yes" : "No"}</span>
              <span className="relative tnum">₦{quote(m, price, s, 0).start}</span>
            </button>
          );
        })}
      </div>

      {/* Amount (round 5, after Revolut's amount field): the label and your balance on one line, one
          field with one focus ring, ₦ quieter than the digits, a clear button, and a line underneath
          that always says what the amount buys, or exactly why it can't. */}
      <div className="mt-5 flex items-baseline justify-between gap-3">
        <label htmlFor={`${id}-amt`} className="mute text-[13px]">{t("You put in")}</label>
        {user && (
          <span className="mute flex items-baseline gap-2 text-[13px] tnum">
            {t("Wallet {w}", { w: naira(wallet) })}
            <button type="button" onClick={() => { set(maxAmount); amtRef.current?.focus(); }}
              className="press rounded-full bg-white/[.08] px-2.5 py-1 text-[12px] font-semibold text-chalk hover:bg-white/[.14]">
              {t("Max")}
            </button>
          </span>
        )}
      </div>
      <div className="field mt-2 flex h-[76px] items-center gap-1.5 rounded-2xl pl-4 pr-3" data-invalid={hint.bad || undefined}
        onClick={() => amtRef.current?.focus()}>
        <span aria-hidden className="score text-[40px] text-chalk/40">₦</span>
        <input
          ref={amtRef}
          id={`${id}-amt`}
          inputMode="numeric"
          enterKeyHint="done"
          autoComplete="off"
          value={amount ? amount.toLocaleString("en-NG") : ""}
          placeholder="0"
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => set(Number(e.target.value.replace(/\D/g, "")) || 0)}
          onKeyDown={(e) => { if (e.key === "Enter" && user && q.shares && !tooMuch) onBuy(); }}
          className="score h-full min-w-0 flex-1 text-[44px]"
          aria-invalid={hint.bad || undefined}
          aria-describedby={`${id}-hint ${id}-sum`}
        />
        <AnimatePresence initial={false}>
          {amount > 0 && (
            <motion.button type="button" aria-label={t("Clear amount")}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.15 }}
              onClick={(e) => { e.stopPropagation(); set(0); amtRef.current?.focus(); }}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-chalk/55 hover:bg-white/[.08] hover:text-chalk">
              <X size={16} weight="bold" aria-hidden />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <p id={`${id}-hint`} aria-live="polite" className={`mt-2 min-h-[18px] text-[13px] leading-snug ${hint.bad ? "text-loss" : "mute"}`}>{hint.text}</p>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5" role="group" aria-label={t("Quick amounts")}>
        {PRESETS.map((v) => (
          <button key={v} type="button" onClick={() => set(v)} aria-pressed={amount === v}
            className={`press h-10 rounded-xl text-[13.5px] font-medium tnum ${amount === v ? "bg-chalk text-ink" : "bg-raised hover:bg-lift"}`}>
            {naira(v)}
          </button>
        ))}
      </div>

      {/* Chance and payout, equal weight */}
      <div className="mt-4 grid grid-cols-2 gap-2" id={`${id}-sum`}>
        <div className="rounded-2xl bg-raised p-4">
          <div className="mute text-[13px]">{t("Chance of {side}", { side: side === "yes" ? "Yes" : "No" })}</div>
          <Pct value={q.chance} className="score mt-2 block text-[40px]" />
        </div>
        <div className="rounded-2xl bg-raised p-4">
          <div className="mute text-[13px]">{t("If you're right")}</div>
          <Naira value={q.payout} className="score mt-2 block text-[40px] text-danfo" />
        </div>
      </div>

      {/* Where every naira goes */}
      <dl className="mt-3 text-[14px]">
        <Row k={t("{n} shares × {avg} average", { n: q.shares, avg: naira(q.avg, 2) })} v={naira(q.cost, 2)} />
        <Row k={t("Stays in your wallet")} v={naira(q.change, 2)} />
        <Row k={t("If you sell straight back")} v={naira(backNow)} />
        <Row k={t("If you're wrong, you get back")} v="₦0" />
      </dl>

      <AnimatePresence initial={false}>
        {(impactWarn || longShot || backLoss > 0.1) && (
          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden text-[13px] leading-snug text-chalk/80" role="status">
            {/* advice, not an error: red stays for amounts that can't go through */}
            <span className="mt-2 flex gap-2 rounded-xl bg-white/[.05] px-3 py-2.5 ring-1 ring-inset ring-white/[.08]">
              <Info size={16} weight="bold" className="mt-px shrink-0 text-chalk/60" aria-hidden />
              <span className="flex flex-col gap-1.5">
                {impactWarn && <span>{t("This order is big for this market. It moves the price from ₦{a} to ₦{b}, so you pay {pct}% more per share than the price shown.", { a: q.start, b: q.end.toFixed(1), pct: Math.round(q.impact * 100) })}</span>}
                {longShot && <span>{t("Long shot: the market gives this side a {p}% chance. Most of the time it pays nothing.", { p: q.chance })}</span>}
                {backLoss > 0.1 && <span>{t("Selling straight back returns {v}: the ₦2 gap between buying and selling is a big part of a cheap share.", { v: naira(backNow) })}</span>}
              </span>
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <div className={bare ? "sticky bottom-0 z-10 -mx-5 bg-card px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-1 shadow-[0_-14px_20px_-6px_var(--color-card)]" : ""}>
      {user ? (
        <button onClick={onBuy} disabled={!q.shares || tooMuch}
          className="press on-yellow mt-4 flex h-14 w-full items-center justify-center rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45] disabled:bg-raised disabled:text-chalk/45">
          {tooMuch ? t("Not enough in your wallet") : q.shares ? t("Buy {n} {side} shares for {cost}", { n: q.shares, side: side === "yes" ? "Yes" : "No", cost: naira(q.cost) }) : amount > 0 ? t("Put in at least {p}", { p: naira(one) }) : t("Enter an amount")}
        </button>
      ) : (
        <Link href={`/app/signin?next=${encodeURIComponent(`/app/m/${m.id}?side=${side}${outcome ? `&o=${outcome.id}` : ""}`)}`}
          className="press on-yellow mt-4 flex h-14 w-full items-center justify-center rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45]">
          {t("Sign in to buy")}
        </Link>
      )}
      <p className="faint mt-2.5 text-center text-[12.5px]">
        {t("Sell any time before it closes.")} <a href="#settles" onClick={onLeave} className="underline underline-offset-2 hover:text-chalk">{t("How this settles")}</a>
      </p>
      </div>

      {/* Done: the ticket turns into a receipt */}
      <AnimatePresence>
        {done && (
          <motion.div className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 p-6 text-center ${bare ? "bg-card" : "bg-card"}`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} role="status">
            <motion.svg width="72" height="72" viewBox="0 0 72 72" aria-hidden initial={reduce ? false : { scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", duration: 0.5, bounce: 0.35 }}>
              <circle cx="36" cy="36" r="36" fill="var(--color-danfo)" />
              <motion.path d="M22 37 l10 10 l19 -21" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
                initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.18, duration: 0.4, ease: [0.23, 1, 0.32, 1] }} />
            </motion.svg>
            <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}>
              <p className="text-[22px] font-semibold tracking-[-0.02em]">{t("You called it")}</p>
              <p className="mute mx-auto mt-1 max-w-[270px] text-[15px] leading-snug">
                {outcome
                  ? t("{n} {side} shares on {o} for {cost}. If you're right, they pay {payout}.", { n: done.shares, side: done.side === "yes" ? "Yes" : "No", o: outcome.label, cost: naira(done.cost), payout: naira(done.payout) })
                  : t("{n} {side} shares for {cost}. If {side} wins, they pay {payout}.", { n: done.shares, side: done.side === "yes" ? "Yes" : "No", cost: naira(done.cost), payout: naira(done.payout) })}
              </p>
            </motion.div>
            <motion.div className="flex flex-wrap justify-center gap-2" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <Link href="/app/portfolio" className="press on-yellow inline-flex h-11 items-center rounded-xl bg-danfo px-5 font-semibold text-ink">{t("See portfolio")}</Link>
              <button onClick={() => { setDone(null); window.dispatchEvent(new Event("aktiv:take")); }} className="press h-11 rounded-xl bg-raised px-5 font-semibold hover:bg-lift">{t("Add your take")}</button>
            </motion.div>
            {/* Share your call: the moment someone has just picked a side is when they want to tell people */}
            <motion.div initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <ShareCall m={m} side={done.side} chance={done.side === "yes" ? price : 100 - price} outcome={outcome} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/[.06] py-2.5 last:border-0">
      <dt className="mute">{k}</dt>
      <dd className="font-medium tnum">{v}</dd>
    </div>
  );
}

/** Phones: a sheet that rises from the bottom bar, drags down to close, and keeps the page behind it. */
export function TicketSheet({ m, price, side, open, onClose, outcome }: { m: Market; price: number; side: Side; open: boolean; onClose: () => void; outcome?: Outcome }) {
  const { t } = useLang();
  const drag = useDragControls();
  // A link inside the sheet points at the page behind it: close the sheet, then scroll once the page is free.
  const leave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const hash = e.currentTarget.hash;
    onClose();
    setTimeout(() => scrollToHash(hash), 300);
  };
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    holdScroll(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = prev; holdScroll(false); window.removeEventListener("keydown", esc); };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t("Call it")}>
          <motion.div className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          {/* Only the handle bar drags the sheet. A drag listener on the whole sheet claimed every
              vertical swipe on a real phone, so the ticket could not scroll to its buy button. */}
          <motion.div
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-[28px] bg-card shadow-[0_-20px_60px_rgb(0_0_0/.5)]"
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%", transition: { duration: 0.22, ease: [0.32, 0.72, 0, 1] } }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.08 }}
            drag="y" dragListener={false} dragControls={drag} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.04, bottom: 0.6 }}
            onDragEnd={(_, i) => { if (i.offset.y > 120 || i.velocity.y > 500) onClose(); }}
          >
            <div onPointerDown={(e) => drag.start(e)} className="relative flex h-11 shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing">
              <div className="h-1.5 w-10 rounded-full bg-white/20" aria-hidden />
              <button type="button" onClick={onClose} onPointerDown={(e) => e.stopPropagation()} aria-label={t("Close")}
                className="press absolute right-3 top-1.5 grid h-11 w-11 place-items-center rounded-full text-chalk/70 hover:bg-raised hover:text-chalk">
                <X size={20} weight="bold" aria-hidden />
              </button>
            </div>
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
              <Ticket m={m} price={price} initialSide={side} bare outcome={outcome} onLeave={leave} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
