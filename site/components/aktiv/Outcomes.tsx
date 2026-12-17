"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Star } from "@phosphor-icons/react";
import { ask, legKey, ranked, shown, type Market, type Outcome, type Side } from "@/lib/markets";
import { Pct } from "./Num";
import { Delta } from "./MarketCard";
import { useLang } from "@/lib/i18n";

/*
 * Markets with more than two answers (round 6). Kalshi, Polymarket and Signal all list them as rows:
 * an answer, its chance, and Yes/No on it. Aktiv! keeps that, with its own rules on top:
 * Yes and No stay neutral, the leader is never coloured, and the overround is explained in a line.
 */

/** A small badge for an answer: a club's colours, a flag, or initials. Brackets and dates go without. */
export function OutcomeMark({ o, size = 28 }: { o: Outcome; size?: number }) {
  const mk = o.mark;
  const box = "relative grid shrink-0 place-items-center overflow-hidden rounded-[30%]";
  if (!mk) return null;
  if (mk.kind === "kit")
    return (
      <span className="grid shrink-0 place-items-center rounded-full font-bold tracking-[-0.02em]" aria-hidden
        style={{ width: size, height: size, background: mk.bg, color: mk.fg, boxShadow: `inset 0 0 0 2px ${mk.ring}`, fontSize: size * 0.3 }}>
        {mk.abbr}
      </span>
    );
  if (mk.kind === "initials")
    return (
      <span className={`${box} bg-white/[.09] font-semibold text-chalk/85 ring-1 ring-inset ring-white/10`} aria-hidden
        style={{ width: size, height: size, fontSize: size * (mk.text.length > 2 ? 0.3 : 0.38) }}>
        {mk.text}
      </span>
    );
  return <Flag c={mk.c} size={size} />;
}

function Flag({ c, size }: { c: "ng" | "ma" | "sn" | "eg" | "ci"; size: number }) {
  const s = { width: size, height: size };
  const cls = "relative grid shrink-0 overflow-hidden rounded-[30%] ring-1 ring-white/15";
  const star = (fill: string) => <Star weight="fill" size={size * 0.42} color={fill} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />;
  switch (c) {
    case "ng": return <span className={`${cls} grid-cols-3`} style={s} aria-hidden><span className="bg-[#008751]" /><span className="bg-[#F4F2EA]" /><span className="bg-[#008751]" /></span>;
    case "ci": return <span className={`${cls} grid-cols-3`} style={s} aria-hidden><span className="bg-[#F77F00]" /><span className="bg-[#F4F2EA]" /><span className="bg-[#009E60]" /></span>;
    case "sn": return <span className={`${cls} grid-cols-3`} style={s} aria-hidden><span className="bg-[#00853F]" /><span className="bg-[#FDEF42]" /><span className="bg-[#E31B23]" />{star("#00853F")}</span>;
    case "eg": return <span className={`${cls} grid-rows-3`} style={s} aria-hidden><span className="bg-[#CE1126]" /><span className="bg-[#F4F2EA]" /><span className="bg-[#1B1B1B]" /></span>;
    case "ma": return <span className={`${cls} bg-[#C1272D]`} style={s} aria-hidden>{star("#006233")}</span>;
  }
}

/** The whole field at a glance: one bar split by chance, in neutral steps so no answer is singled out. */
export function Field({ m, prices, size = "card" }: { m: Market; prices: Record<string, number>; size?: "card" | "page" }) {
  const rows = shown(m, prices);
  const rank = ranked(m, prices).map((r) => r.o.id);
  const shade = (id: string) => `rgb(244 242 234 / ${Math.max(0.1, 0.62 - rank.indexOf(id) * 0.13)})`;
  const total = rows.reduce((a, r) => a + r.p, 0) || 1;
  const { t } = useLang();
  return (
    <div>
      <div className={`flex gap-[3px] overflow-hidden rounded-lg ${size === "page" ? "h-[34px]" : "h-7"}`} role="img"
        aria-label={rows.map((r) => `${r.o.label} ${r.p}%`).join(", ")}>
        {rows.map((r) => (
          <motion.span key={r.o.id} layout transition={{ type: "spring", duration: 0.5, bounce: 0 }}
            className="h-full min-w-[6px] first:rounded-l-lg last:rounded-r-lg"
            style={{ flexGrow: r.p / total, flexBasis: 0, background: shade(r.o.id) }} />
        ))}
      </div>
      <div className={`mt-2 flex flex-wrap gap-x-3.5 gap-y-1 ${size === "page" ? "text-[13px]" : "text-[11.5px]"}`}>
        {(m.ordered ? rows : rows.slice(0, 3)).map((r) => (
          <span key={r.o.id} className="inline-flex items-center gap-1.5 font-semibold">
            <span aria-hidden className="h-2 w-2 rounded-[3px]" style={{ background: shade(r.o.id) }} />
            {r.o.label} <span className="mute tnum">{r.p}%</span>
          </span>
        ))}
        {!m.ordered && rows.length > 3 && <span className="mute">{t("+{n} more", { n: rows.length - 3 })}</span>}
      </div>
    </div>
  );
}

/** On a card: the top three answers, each one tap from its ticket. */
export function OutcomeRows({ m, prices, max = 3, onPick }: { m: Market; prices: Record<string, number>; max?: number; onPick?: (o: string) => void }) {
  const top = new Set(ranked(m, prices).slice(0, max).map((r) => r.o.id));
  const rows = shown(m, prices);
  const { t } = useLang();
  return (
    <div>
      <ul className="flex flex-col gap-1.5">
        {rows.filter((r) => top.has(r.o.id)).map(({ o, p }) => (
          <motion.li key={o.id} layout transition={{ type: "spring", duration: 0.45, bounce: 0 }}>
            {(() => {
              const inner = (
                <>
                  <OutcomeMark o={o} size={26} />
                  <span className="min-w-0 flex-1 truncate text-[14.5px] font-semibold">{o.label}</span>
                  <Pct value={p} className="score text-[24px]" />
                  <span className="ml-1 inline-flex h-8 items-center gap-1.5 rounded-xl bg-white/[.08] px-2.5 text-[12.5px] font-semibold">
                    {t("Yes")} <span className="tnum text-chalk/70">₦{ask(p, "yes")}</span>
                  </span>
                </>
              );
              const cls = "press group/row flex h-12 w-full items-center gap-3 rounded-2xl bg-white/[.05] pl-3 pr-2 text-left ring-1 ring-inset ring-white/[.06] transition-colors duration-150 [@media(hover:hover)]:hover:bg-white/[.1]";
              // On a list card, picking an answer opens its payout in place (round 7); elsewhere it opens the market.
              return onPick ? (
                <button type="button" onClick={() => onPick(o.id)} className={cls}>{inner}</button>
              ) : (
                <Link href={`/app/m/${m.id}?o=${o.id}&side=yes`} className={cls}>{inner}</Link>
              );
            })()}
          </motion.li>
        ))}
      </ul>
      <div className="mt-2.5 flex items-center justify-between gap-3 text-[12.5px]">
        <span className="mute">{t("{n} answers. Each pays ₦100 if it happens.", { n: rows.length })}</span>
        {rows.length > max && (
          <Link href={`/app/m/${m.id}#answers`} className="inline-flex min-h-6 shrink-0 items-center font-semibold underline-offset-4 hover:underline">{t("+{n} more", { n: rows.length - max })}</Link>
        )}
      </div>
    </div>
  );
}

/** On the market page: every answer, with Yes and No on each. The one you pick drives the ticket. */
export function OutcomeList({ m, prices, deltas, sel, side, onPick }: {
  m: Market; prices: Record<string, number>; deltas: Record<string, number>; sel: string; side: Side;
  onPick: (o: string, s: Side) => void;
}) {
  const rows = shown(m, prices);
  const { t } = useLang();
  const asks = rows.reduce((a, r) => a + ask(r.p, "yes"), 0);
  return (
    <div>
      <ul className="flex flex-col gap-2">
        {rows.map(({ o, p }) => {
          const on = sel === o.id;
          return (
            <motion.li key={o.id} layout transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl p-3 pl-4 ring-1 ring-inset transition-colors duration-200 sm:flex-nowrap ${on ? "bg-white/[.07] ring-white/20" : "ring-white/[.06]"}`}>
              <button type="button" onClick={() => onPick(o.id, side)} aria-pressed={on}
                className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <OutcomeMark o={o} size={36} />
                <span className="min-w-0">
                  <span className="block truncate text-[16px] font-semibold">{o.label}</span>
                  <span className="mute flex items-center gap-2 text-[12.5px]">
                    {t("{p}% chance", { p })}
                    <Delta d={deltas[legKey(m.id, o.id)]} k={p} className="!text-[12px]" />
                  </span>
                </span>
                <Pct value={p} className="score ml-auto text-[34px]" />
              </button>
              <div className="grid w-full grid-cols-2 gap-2 sm:w-[236px]">
                {(["yes", "no"] as Side[]).map((s) => {
                  const picked = on && side === s;
                  return (
                    <button key={s} type="button" onClick={() => onPick(o.id, s)} aria-pressed={picked}
                      aria-label={`${s === "yes" ? "Yes" : "No"} ₦${ask(p, s)}, on ${o.label}`}
                      className={`press flex h-11 items-center justify-between rounded-xl px-3.5 text-[14px] font-semibold transition-colors duration-150 ${picked ? "bg-chalk text-ink" : "bg-white/[.07] ring-1 ring-inset ring-white/[.08] [@media(hover:hover)]:hover:bg-white/[.13]"}`}>
                      <span>{s === "yes" ? "Yes" : "No"}</span>{" "}<span className={`tnum ${picked ? "" : "text-chalk/70"}`}>₦{ask(p, s)}</span>
                    </button>
                  );
                })}
              </div>
            </motion.li>
          );
        })}
      </ul>
      {/* The overround, said plainly: Kalshi and Polymarket leave people to wonder why Yes prices add up past 100 */}
      <p className="faint mt-3 text-[12.5px] leading-snug">
        {t("Chances add up to 100. The Yes prices add up to ₦{s}: the extra is the ₦1 spread on each answer, the same as on any market.", { s: asks })}
      </p>
    </div>
  );
}
