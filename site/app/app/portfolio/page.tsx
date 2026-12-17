"use client";

import Link from "next/link";
import { Field } from "@/components/aktiv/Outcomes";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { bid, naira, resolveKey, settled } from "@/lib/markets";
import { useAktiv } from "@/lib/store";
import { Naira } from "@/components/aktiv/Num";
import { Line } from "@/components/aktiv/Line";
import { Mark, MarketPhoto } from "@/components/aktiv/Visual";
import { Wallet } from "@phosphor-icons/react";
import Image from "next/image";
import { media } from "@/lib/media";
import { question, useLang } from "@/lib/i18n";
import { ShareCall } from "@/components/aktiv/Share";
import { NewTag } from "@/components/aktiv/New";

export default function Portfolio() {
  const { positions, prices, wallet, sell, settledClaimed, user, unseen, markSeen } = useAktiv();
  const { lang, t } = useLang();
  const [sold, setSold] = useState<string | null>(null);
  // Positions bought since your last visit keep their "New" mark for this visit; the tab dot clears now.
  const [fresh, setFresh] = useState<string[]>([]);
  useEffect(() => {
    if (!user || !unseen.length) return;
    setFresh((f) => [...new Set([...f, ...unseen])]);
    markSeen();
  }, [user, unseen, markSeen]);

  if (!user) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-8 sm:pt-16">
        <div className="card enter mx-auto max-w-[520px] p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-raised text-danfo"><Wallet size={28} weight="fill" aria-hidden /></span>
          <h1 className="mt-5 text-[28px] font-semibold tracking-[-0.025em]">{t("Your calls live here")}</h1>
          <p className="mute mt-2 text-[16px] leading-snug">{t("Sign in to see what you hold, what it's worth right now, and what it pays if you're right.")}</p>
          <Link href="/app/signin?next=%2Fapp%2Fportfolio" className="press on-yellow mt-6 inline-flex h-12 items-center rounded-2xl bg-danfo px-6 font-semibold text-ink hover:bg-[#ffda45]">
            {t("Sign in")}
          </Link>
        </div>
      </div>
    );
  }

  const rows = positions.map((p) => {
    const r = resolveKey(p.marketId);
    if (!r) return null;
    const { m, o } = r;
    const now = bid(prices[p.marketId], p.side);
    const value = p.shares * now;
    const cost = p.shares * p.avg;
    return { p, m, o, now, value, cost, pl: value - cost, ifRight: p.shares * 100 };
  }).filter((x) => x !== null);
  const total = rows.reduce((a, r) => a + r.value, 0);
  const pl = rows.reduce((a, r) => a + r.pl, 0);

  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-8 sm:px-8 sm:pt-12">
      <h1 className="enter text-[34px] font-semibold tracking-[-0.035em] sm:text-[48px]">{t("Your calls")}</h1>

      <dl className="card enter mt-6 grid grid-cols-2 gap-x-4 gap-y-5 p-5 [animation-delay:60ms] sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/[.06] sm:p-0">
        <Stat k={t("Wallet")} v={<Naira value={wallet} />} note={t("Ready to trade, or move back to Busha")} first />
        <Stat k={t("Your shares are worth")} v={<Naira value={total} />} note={t("If you sold everything this second")} />
        <Stat k={t("Up or down on them")} v={<span className={pl < 0 ? "text-loss" : ""}>{pl >= 0 ? "+" : "−"}<Naira value={Math.abs(pl)} /></span>} note={t("Against what you paid")} />
      </dl>

      {!settledClaimed && (
        <Link href="/app/settled" className="press on-yellow enter mt-3 flex flex-col items-start justify-between gap-4 rounded-[24px] bg-danfo p-4 text-ink [animation-delay:120ms] sm:flex-row sm:items-center sm:p-5">
          <span className="relative hidden h-[88px] w-[132px] shrink-0 overflow-hidden rounded-2xl sm:block">
            <Image src={media["naira-dec12"].img} alt="" fill sizes="264px" className="object-cover" />
          </span>
          <span className="sm:mr-auto">
            <span className="block text-[14px] text-ink/70">{t("A market you're in has settled")}</span>
            <span className="mt-1 block text-[19px] font-semibold leading-snug tracking-[-0.01em] sm:text-[22px]">{question(lang, settled)}</span>
          </span>
          <span className="inline-flex h-11 shrink-0 items-center rounded-xl bg-ink px-5 font-semibold text-danfo">{t("See the result")}</span>
        </Link>
      )}

      <h2 className="mt-12 text-[22px] font-semibold tracking-[-0.02em]">{t("Open positions")}</h2>
      <ul className="mt-3 grid gap-3 lg:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map(({ p, m, o, now, value, pl, ifRight }) => (
            <motion.li key={p.id} layout layoutDependency={rows.length}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, filter: "blur(4px)", transition: { duration: 0.2 } }}
              transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
              className={`card flex flex-col overflow-hidden ${fresh.includes(p.id) ? "outline-1 outline-danfo/50" : ""}`}>
              <div className="relative h-24 overflow-hidden">
                <MarketPhoto id={m.id} sizes="(min-width:1024px) 600px, 100vw" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_18/.15),rgb(20_20_18/.95))]" />
              </div>
              <div className="relative -mt-8 flex flex-1 flex-col px-5 pb-5 sm:px-6 sm:pb-6">
              <div className="flex items-end gap-3 text-[13px]">
                <Mark id={m.id} size={44} className="ring-[3px] ring-card" />
                {/* Your side, in the same neutral chip either way */}
                {/* Chip and price wrap as whole pieces, so a long answer never squeezes them into a narrow column on a phone */}
                <span className="mb-1 flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span className="max-w-full rounded-full bg-white/[.09] px-2.5 py-1 font-semibold ring-1 ring-inset ring-white/10">
                    {p.shares} {p.side === "yes" ? "Yes" : "No"}{o ? ` ${t("on")} ${o.label}` : ""}
                  </span>
                  <span className="mute whitespace-nowrap tnum">{t("at {avg}, now {now}", { avg: naira(p.avg, 2), now: naira(now) })}</span>
                  {fresh.includes(p.id) && <NewTag />}
                </span>
                <span className="mb-0.5 shrink-0"><ShareCall m={m} side={p.side} chance={p.side === "yes" ? prices[p.marketId] : 100 - prices[p.marketId]} variant="icon" outcome={o} /></span>
              </div>
              <Link href={`/app/m/${m.id}`} className="mt-3 text-[17px] font-semibold leading-snug tracking-[-0.01em] hover:underline hover:underline-offset-4">
                {question(lang, m)}
              </Link>
              <div className="mt-4">{m.outcomes ? <Field m={m} prices={prices} /> : <Line id={m.id} />}</div>
              {/* The two numbers that matter: what it's worth now, and what it pays if right */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-[14px]">
                <div className="rounded-2xl bg-raised p-3.5">
                  <span className="mute">{t("Sell now for")}</span>
                  <b className="block text-[22px] font-semibold tnum">{naira(value)}</b>
                  <span className={`text-[13px] ${pl < 0 ? "text-loss" : "mute"}`}>{t("{d} vs what you paid", { d: `${pl >= 0 ? "+" : "−"}${naira(Math.abs(pl))}` })}</span>
                </div>
                <div className="rounded-2xl bg-raised p-3.5">
                  <span className="mute">{t("If {side} wins", { side: p.side === "yes" ? "Yes" : "No" })}</span>
                  <b className="block text-[22px] font-semibold text-danfo tnum">{naira(ifRight)}</b>
                  <span className="mute text-[13px]">{m.closes.split(",")[0]}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  const v = sell(p.id);
                  setSold(t("Sold {n} {side} shares for {v}. It's in your wallet.", { n: p.shares, side: p.side === "yes" ? "Yes" : "No", v: naira(v) }));
                }}
                className="press mt-3 h-12 rounded-2xl bg-raised font-semibold hover:bg-lift">
                {t("Sell for {v}", { v: naira(value) })}
              </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
        {!rows.length && (
          <li className="card p-6 text-[16px]">
            {t("No open positions.")} <Link href="/app" className="font-semibold text-danfo underline underline-offset-4">{t("Find a market to call")}</Link>
          </li>
        )}
      </ul>

      <p role="status" className="mt-4 min-h-6 text-[15px] font-medium">{sold}</p>
    </div>
  );
}

function Stat({ k, v, note, first }: { k: string; v: React.ReactNode; note: string; first?: boolean }) {
  return (
    <div className={first ? "col-span-2 sm:col-span-1 sm:p-6" : "sm:p-6"}>
      <dt className="mute text-[13px]">{k}</dt>
      <dd className={`score mt-2 ${first ? "text-[56px]" : "text-[34px]"} sm:text-[48px]`}>{v}</dd>
      <dd className="mute mt-2 text-[13px]">{note}</dd>
    </div>
  );
}
