"use client";

import Link from "next/link";
import { ViewTransition, useEffect, useMemo, useState } from "react";
import { getMarket, leaderOf, legKey, markets, ranked, type Side } from "@/lib/markets";
import { Field, OutcomeList } from "@/components/aktiv/Outcomes";
import { Takes } from "@/components/aktiv/Takes";
import { LatestCalls, MarketStats, SettleSteps, ShareAnatomy } from "@/components/aktiv/MarketParts";
import { GistCard } from "@/components/aktiv/Gist";
import { question, useLang } from "@/lib/i18n";
import { useAktiv } from "@/lib/store";
import { Pct } from "@/components/aktiv/Num";
import { Chart } from "@/components/aktiv/Chart";
import { Ticket, TicketSheet } from "@/components/aktiv/Ticket";
import { Delta, LiveChip, MarketCardView, PhotoChip, SideButtons, cardProps } from "@/components/aktiv/MarketCard";
import { Mark, MarketPhoto } from "@/components/aktiv/Visual";
import { ArrowLeft } from "@phosphor-icons/react";
import { Line } from "@/components/aktiv/Line";

export function MarketView({ id }: { id: string }) {
  const m = getMarket(id)!;
  // Read ?side= after hydration so the page can be prerendered whole.
  const [side, setSide] = useState<Side>("yes");
  const [sheet, setSheet] = useState(false);
  // A bigger market: the answer the ticket is for. The leader until you pick another.
  const [sel, setSel] = useState(leaderOf(m)?.id ?? "");
  useEffect(() => {
    const o = new URLSearchParams(window.location.search).get("o");
    if (o && m.outcomes?.some((x) => x.id === o)) setSel(o);
    const s = new URLSearchParams(window.location.search).get("side");
    if (s === "no" || s === "yes") {
      setSide(s);
      if (window.matchMedia("(max-width: 1023px)").matches) setSheet(true);
    }
  }, [m]); // once per market: the link's ?o= and ?side= open the ticket where the reader left off
  const { prices, deltas } = useAktiv();
  const { lang, t } = useLang();
  const outcome = m.outcomes?.find((x) => x.id === sel);
  const key = legKey(m.id, outcome?.id);
  const p = prices[key];
  const top = m.outcomes ? ranked(m, prices)[0] : undefined;
  // The chart follows the answer you picked; each answer gets its own history.
  const chartM = useMemo(() => (outcome ? { ...m, yes: outcome.yes, seed: m.seed + m.outcomes!.indexOf(outcome) * 13 } : m), [m, outcome]);
  const openSheet = (s: Side) => { setSide(s); setSheet(true); };
  const pickOutcome = (o: string, s: Side) => {
    setSel(o); setSide(s);
    if (window.matchMedia("(max-width: 1023px)").matches) setSheet(true);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-4 sm:px-8 sm:pt-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-8">
        <div className="min-w-0">
          {/* The story first: its photo, with the question set over it */}
          <header className="relative isolate flex min-h-[340px] flex-col overflow-hidden rounded-[28px] bg-card p-5 sm:min-h-[400px] sm:p-8">
            <ViewTransition name={`img-${m.id}`} share="morph" default="none">
              <div className="absolute inset-0 -z-10">
                <MarketPhoto id={m.id} priority sizes="(min-width:1024px) 820px, 100vw" />
              </div>
            </ViewTransition>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0A0A09_0%,rgb(10_10_9/.82)_42%,rgb(10_10_9/.2)_75%,rgb(10_10_9/.5)_100%)]" />
            <div className="flex items-center justify-between gap-2">
              <Link href="/app" className="press inline-flex h-10 items-center gap-2 rounded-full bg-night/55 pl-3 pr-4 text-[14px] font-medium ring-1 ring-white/10 backdrop-blur-md hover:bg-night/80">
                <ArrowLeft size={16} weight="bold" aria-hidden /> {t("Markets")}
              </Link>
              {m.live && <LiveChip />}
            </div>
            <div className="mt-auto pt-14">
              <div className="flex items-center gap-3">
                <Mark id={m.id} size={44} className="ring-[3px] ring-night/50" />
                <PhotoChip m={m} />
              </div>
              <ViewTransition name={`q-${m.id}`} share="morph" default="none">
                <h1 className="mt-4 max-w-[760px] text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] text-balance sm:text-[44px]">
                  {question(lang, m)}
                </h1>
              </ViewTransition>

              {/* What people think, next to what is happening, on the story itself */}
              <div className="mt-6 grid gap-6 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
                {top ? (
                  <div>
                    <ViewTransition name={`p-${m.id}`} share="morph" default="none">
                      <div className="flex items-end gap-3">
                        <Pct value={top.p} className="score text-[96px] sm:text-[128px]" />
                        <span className="pb-3 text-[15px] font-medium leading-tight">{t("chance")}<br />{top.o.label}</span>
                      </div>
                    </ViewTransition>
                    <p className="mt-2 text-[14px] text-chalk/70">{t("Most likely of {n} answers", { n: m.outcomes!.length })}</p>
                  </div>
                ) : (
                <div>
                  <div className="flex items-end gap-3">
                    <ViewTransition name={`p-${m.id}`} share="morph" default="none">
                      <div className="flex items-end gap-3">
                        <Pct value={p} className="score text-[96px] sm:text-[128px]" />
                        <span className="pb-3 text-[15px] font-medium leading-tight">{t("chance")}<br />{t("of yes")}</span>
                      </div>
                    </ViewTransition>
                    {/* the move belongs to the Yes score, so it sits beside it */}
                    <Delta d={deltas[m.id]} k={p} className="pb-3.5 text-chalk" />
                  </div>
                  <p className="mt-2 text-[14px] text-chalk/70">{t("No: {p}", { p: "" })}<Pct value={100 - p} className="text-chalk" /></p>
                </div>
                )}
                <div className="md:pb-3">{m.outcomes ? <Field m={m} prices={prices} size="page" /> : <Line id={m.id} size="page" />}</div>
              </div>
            </div>
          </header>

          {/* Every answer, each with its own Yes and No. The one you pick drives the ticket. */}
          {m.outcomes && (
            <section id="answers" aria-labelledby="answers-h" className="card mt-3 scroll-mt-24 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="answers-h" className="text-[19px] font-semibold tracking-[-0.01em]">{t("Answers")}</h2>
                <span className="mute text-[13px]">{t("Each pays ₦100 if it happens")}</span>
              </div>
              <div className="mt-5"><OutcomeList m={m} prices={prices} deltas={deltas} sel={sel} side={side} onPick={pickOutcome} /></div>
            </section>
          )}

          {/* The gist: why this market is worth an opinion, both sides, and what the news says right now */}
          <div className="mt-3"><GistCard m={m} /></div>

          {/* The chance over time, with what makes the price trustworthy along the top */}
          <section aria-labelledby="chart-h" className="card mt-3 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="chart-h" className="text-[19px] font-semibold tracking-[-0.01em]">{outcome ? t("Chance of {o} over time", { o: outcome.label }) : t("Chance of yes over time")}</h2>
              <span className="mute text-[13px]">{t("Last 60 trades")}</span>
            </div>
            <div className="mt-5"><MarketStats m={m} /></div>
            <div className="mt-6"><Chart key={key} m={chartM} live={p} /></div>
          </section>

          {/* Takes: the social part, kept to reasons and real positions */}
          <Takes m={m} />

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.15fr_1fr]">
            <section id="settles" aria-labelledby="settles-h" className="card scroll-mt-24 p-6 sm:p-8">
              <h2 id="settles-h" className="text-[19px] font-semibold tracking-[-0.01em]">{t("How this settles")}</h2>
              <div className="mt-5"><SettleSteps m={m} /></div>
            </section>
            <section aria-labelledby="calls-h" className="card p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-2">
                <h2 id="calls-h" className="text-[19px] font-semibold tracking-[-0.01em]">{t("Latest calls")}</h2>
                <span className="faint text-[12.5px]">{t("Demo activity")}</span>
              </div>
              <div className="mt-3"><LatestCalls m={m} p={p} /></div>
            </section>
          </div>

          <section aria-labelledby="price-h" className="card mt-3 p-6 sm:p-8">
            <h2 id="price-h" className="text-[19px] font-semibold tracking-[-0.01em]">{t("What you're buying")}</h2>
            <div className="mt-5"><ShareAnatomy p={p} /></div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Ticket m={m} price={p} initialSide={side} outcome={outcome} />
          </div>
        </aside>
      </div>

      {/* Keep going: three more stories, same category first */}
      <section aria-labelledby="more-h" className="mt-14">
        <h2 id="more-h" className="text-[22px] font-semibold tracking-[-0.02em]">{t("More to call")}</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {[...markets.filter((x) => x.id !== m.id && x.category === m.category), ...markets.filter((x) => x.id !== m.id && x.category !== m.category)]
            .slice(0, 3)
            .map((x) => <MarketCardView key={x.id} {...cardProps(x, prices, deltas)} />)}
        </div>
      </section>

      {/* Phones: two buttons always in reach; the ticket rises as a sheet */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[.06] bg-night/85 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 backdrop-blur-xl lg:hidden">
        {outcome && <p className="mute mb-2 truncate text-center text-[12.5px]">{t("Calling {o}", { o: outcome.label })} <a href="#answers" className="font-semibold text-chalk underline underline-offset-2">{t("Change")}</a></p>}
        <SideButtons m={m} p={p} size="lg" onPick={openSheet} />
      </div>
      <TicketSheet m={m} price={p} side={side} open={sheet} onClose={() => setSheet(false)} outcome={outcome} />
    </div>
  );
}
