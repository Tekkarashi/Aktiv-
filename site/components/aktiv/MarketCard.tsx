"use client";

import Link from "next/link";
import { ViewTransition, memo, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ask, compact, lead, type Market, type Side } from "@/lib/markets";
import { isNew } from "@/lib/feed";
import { OutcomeRows } from "./Outcomes";
import { ChatCircle } from "@phosphor-icons/react";
import { useAktiv } from "@/lib/store";
import { Pct } from "./Num";
import { Line } from "./Line";
import { CatIcon, Mark, MarketPhoto } from "./Visual";
import { GistHook } from "./Gist";
import { NewTag } from "./New";
import { question, useLang } from "@/lib/i18n";
import { TAKE_COUNTS } from "@/lib/takes";
import { QuickCall } from "./QuickCall";

/** A small arrow when the price moves: a direction as well as a change, never colour alone. Neutral on purpose. */
export function Delta({ d, k, className = "" }: { d?: number; k: number; className?: string }) {
  return (
    <AnimatePresence mode="popLayout">
      {d ? (
        <motion.span
          key={k}
          initial={{ opacity: 0, y: d > 0 ? 6 : -6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.5, delay: 1.2 } }}
          className={`inline-flex items-center gap-1 text-[13px] font-medium tnum ${className}`}
        >
          {d > 0 ? "▲" : "▼"} {Math.abs(d)}
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

/** Category and close, as a frosted chip that sits on the photo. */
export function PhotoChip({ m }: { m: Market }) {
  const { t } = useLang();
  return (
    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-night/55 px-3 text-[12.5px] font-medium text-chalk ring-1 ring-white/10 backdrop-blur-md">
      <CatIcon c={m.category} size={14} />
      {m.category}
      <span className="text-chalk/55">{t("closes {d}", { d: m.closesShort })}</span>
    </span>
  );
}

export function LiveChip() {
  const { t } = useLang();
  return (
    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-danfo px-3 text-[12.5px] font-semibold text-ink">
      <span className="live-dot h-1.5 w-1.5 rounded-full bg-ink" /> {t("Live, hourly")}
    </span>
  );
}

/**
 * Yes and No look the same until you pick one (round 3, Abdul's call). A colour on one side
 * reads as a nudge, and a market must not nudge. Signal, Polymarket and Kalshi do the same.
 */
export function SideButtons({ m, p, size = "md", onPick }: { m: Market; p: number; size?: "md" | "lg"; onPick?: (s: Side) => void }) {
  const cls = `press flex items-center justify-between rounded-2xl bg-white/[.07] px-4 font-semibold ring-1 ring-inset ring-white/[.08] transition-colors duration-150 [@media(hover:hover)]:hover:bg-white/[.13] ${
    size === "lg" ? "min-h-13 h-13 text-[16px]" : "min-h-12 text-[15px]"
  }`;
  return (
    <div className="grid grid-cols-2 gap-2">
      {(["yes", "no"] as Side[]).map((s) =>
        onPick ? (
          <button key={s} onClick={() => onPick(s)} className={cls}>
            <span>{s === "yes" ? "Yes" : "No"}</span><span className="tnum text-chalk/70">₦{ask(p, s)}</span>
          </button>
        ) : (
          <Link key={s} href={`/app/m/${m.id}?side=${s}`} className={cls}>
            <span>{s === "yes" ? "Yes" : "No"}</span><span className="tnum text-chalk/70">₦{ask(p, s)}</span>
          </Link>
        ),
      )}
    </div>
  );
}

/** Reads the live price from the store. Lists should use MarketCardView with props instead. */
export function MarketCard({ m }: { m: Market }) {
  const { prices, deltas } = useAktiv();
  return <MarketCardView m={m} p={lead(m, prices).p} d={deltas[m.id]} prices={m.outcomes ? prices : undefined} />;
}

/** The props a list passes for one market: its headline price, its move, and (for a bigger market) every answer's price. */
export function cardProps(m: Market, prices: Record<string, number>, deltas: Record<string, number>) {
  return { m, p: lead(m, prices).p, d: m.outcomes ? undefined : deltas[m.id], prices: m.outcomes ? prices : undefined };
}

const legsOf = (m: Market, pr?: Record<string, number>) => (m.outcomes && pr ? m.outcomes.map((o) => pr[`${m.id}~${o.id}`]).join() : "");

/**
 * One market: its picture, the question, the chance, the line, and two equal buttons.
 * Memoised on its own price, so a live tick only redraws the markets that moved.
 */
export const MarketCardView = memo(function MarketCardView({ m, p, d, prices }: { m: Market; p: number; d?: number; prices?: Record<string, number> }) {
  const router = useRouter();
  const { lang, t } = useLang();
  // Round 7: Yes, No or an answer opens the payout right here; the rest of the card opens the market.
  const [pick, setPick] = useState<null | { side: Side; o?: string }>(null);
  const close = useCallback(() => setPick(null), []);
  const outcome = pick?.o ? m.outcomes?.find((x) => x.id === pick.o) : undefined;
  const pickPrice = outcome && prices ? prices[`${m.id}~${outcome.id}`] ?? outcome.yes : p;
  // The whole card opens the market for pointer users; keyboard users get the question link.
  const open = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a,button,[data-quick]")) return;
    router.push(`/app/m/${m.id}`);
  };

  return (
    <article onClick={open} className="group card card-lift relative flex h-full cursor-pointer flex-col overflow-hidden">
      <div className="relative aspect-[2/1] overflow-hidden">
        <ViewTransition name={`img-${m.id}`} share="morph" default="none">
          <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]">
            <MarketPhoto id={m.id} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" />
          </div>
        </ViewTransition>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_10_9/.35)_0%,transparent_40%,rgb(20_20_18/.9)_100%)]" />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <PhotoChip m={m} />
          {m.live ? <LiveChip /> : isNew(m, 0) ? <NewTag size="md" /> : null}
        </div>
      </div>

      <div className="relative -mt-7 flex flex-1 flex-col px-5 pb-5">
        <div className="flex items-end gap-3">
          <Mark id={m.id} size={48} className="shadow-[0_6px_20px_rgb(0_0_0/.45)] ring-[3px] ring-card" />
          <span className="mute ml-auto flex items-center gap-3 pb-1 text-[12.5px] tnum">
            {!m.live && <span>{t("{v} traded", { v: compact(m.volume) })}</span>}
            <TakesCount id={m.id} />
          </span>
        </div>

        <ViewTransition name={`q-${m.id}`} share="morph" default="none">
          <h2 className="mt-3 text-[18px] font-semibold leading-[1.22] tracking-[-0.01em] text-balance">
            <Link href={`/app/m/${m.id}`} className="decoration-1 underline-offset-4 hover:underline">
              {question(lang, m)}
            </Link>
          </h2>
        </ViewTransition>
        <GistHook id={m.id} clamp className="mt-2.5 text-chalk/70" />

        {m.outcomes && prices ? (
          <div className={`mt-auto pt-5 ${pick ? "invisible" : ""}`}><OutcomeRows m={m} prices={prices} max={4} onPick={(o) => setPick({ side: "yes", o })} /></div>
        ) : (
        <div className={`mt-auto pt-5 ${pick ? "invisible" : ""}`}>
          <div className="flex items-end justify-between gap-3">
            <ViewTransition name={`p-${m.id}`} share="morph" default="none">
              <div className="flex items-end gap-2.5">
                <Pct value={p} className="score text-[56px]" />
                <span className="mute pb-1.5 text-[13px] leading-tight">{t("chance")}<br />{t("of yes")}</span>
              </div>
            </ViewTransition>
            <Delta d={d} k={p} className="mute pb-1.5" />
          </div>
          <div className="mt-4"><Line id={m.id} /></div>
          <div className="mt-4"><SideButtons m={m} p={p} onPick={(s) => setPick({ side: s })} /></div>
        </div>
        )}
      </div>
      <AnimatePresence>
        {pick && <QuickCall key={pick.o ?? "bin"} m={m} price={pickPrice} side={pick.side} outcome={outcome} onClose={close} />}
      </AnimatePresence>
    </article>
  );
}, (a, b) => a.m === b.m && a.p === b.p && a.d === b.d && legsOf(a.m, a.prices) === legsOf(b.m, b.prices));

/** The takes count reads the store on its own, so a price tick doesn't redraw the whole card. */
function TakesCount({ id }: { id: string }) {
  const { takes } = useAktiv();
  const { t } = useLang();
  const n = (TAKE_COUNTS[id] ?? 0) + takes.filter((x) => x.marketId === id).length;
  if (!n) return null;
  return (
    <Link href={`/app/m/${id}#takes`} className="inline-flex min-h-6 min-w-6 items-center gap-1 hover:text-chalk" aria-label={t("{n} takes", { n })}>
      <ChatCircle size={14} weight="bold" aria-hidden /> {n}
    </Link>
  );
}
