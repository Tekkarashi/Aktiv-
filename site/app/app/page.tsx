"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { MagnifyingGlass, Clock } from "@phosphor-icons/react";
import { categories, lead, markets } from "@/lib/markets";
import { byNewest, featured } from "@/lib/feed";
import { TakesRail } from "@/components/aktiv/TakesRail";
import { useAktiv } from "@/lib/store";
import { MarketCardView, cardProps } from "@/components/aktiv/MarketCard";
import { Feature } from "@/components/aktiv/Feature";
import { Pct } from "@/components/aktiv/Num";
import { CatIcon, Mark } from "@/components/aktiv/Visual";
import { question, useLang } from "@/lib/i18n";

// The carousel and the order of the grid both come from listing times (lib/feed.ts): publish a market
// and it goes first in the grid and into the carousel's first slot. Nothing here is hand-picked.
const front = featured(markets, 0).map((m) => m.id);
const newestFirst = byNewest(markets, 0);
// The order things close in, soonest first (demo data, hand-sorted).
const closingOrder = ["btc-6pm", "arsenal-mufc", "osimhen-goal", "blue-line-nye", "detty-december"];

export default function Discover() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [q, setQ] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const { prices, deltas } = useAktiv();
  const { lang, t } = useLang();
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = newestFirst.filter(
    (m) => (cat === "All" || m.category === cat) && words.every((w) => `${m.question} ${question("pcm", m)} ${m.category} ${m.outcomes?.map((o) => o.label).join(" ") ?? ""}`.toLowerCase().includes(w)),
  );

  // The phone tab bar's Search button lands here.
  useEffect(() => {
    const focus = () => {
      if (window.location.hash !== "#search") return;
      search.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      search.current?.focus({ preventScroll: true });
    };
    focus();
    window.addEventListener("hashchange", focus);
    window.addEventListener("aktiv:search", focus);
    return () => { window.removeEventListener("hashchange", focus); window.removeEventListener("aktiv:search", focus); };
  }, []);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
      <section className="enter flex flex-col gap-2 pt-5 sm:flex-row sm:items-end sm:justify-between sm:pt-10">
        <h1 className="text-[30px] font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-[52px]">
          {t("Call it before the headline.")}
        </h1>
        <p className="mute hidden max-w-[400px] text-[15px] leading-snug sm:block sm:pb-1.5 sm:text-right sm:text-[16px]">
          {t("Yes-or-no questions about Nigeria. A share costs ₦1 to ₦99 and pays ₦100 if you're right.")}
        </p>
      </section>

      <section className="mt-4 grid grid-cols-1 gap-4 sm:mt-6 lg:grid-cols-[1.7fr_1fr] lg:gap-5" aria-label="Featured">
        <div className="enter min-w-0 [animation-delay:60ms]">
          <Feature ids={front} />
        </div>

        <aside className="card enter flex min-w-0 flex-col p-5 [animation-delay:120ms] sm:p-6" aria-labelledby="soon-h">
          <h2 id="soon-h" className="flex items-center gap-2 text-[17px] font-semibold">
            <Clock size={18} weight="bold" aria-hidden className="text-danfo" /> {t("Closing soon")}
          </h2>
          <ol className="mt-2 flex flex-1 flex-col">
            {closingOrder.map((id) => {
              const m = markets.find((x) => x.id === id)!;
              return (
                <li key={id} className="flex flex-1 items-center border-t border-white/[.06] first:border-0">
                  <Link href={`/app/m/${id}`} className="press group flex w-full items-center gap-3.5 py-3">
                    <Mark id={id} size={44} />
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 text-[14.5px] font-medium leading-snug group-hover:underline group-hover:underline-offset-4">{question(lang, m)}</span>
                      <span className="mute mt-0.5 flex items-center gap-1.5 text-[12.5px]">
                        {m.live && <span className="live-dot h-1.5 w-1.5 rounded-full bg-danfo" />}
                        {m.closes.split(",")[0]}
                      </span>
                    </span>
                    <span className="score shrink-0 text-[30px] text-chalk"><Pct value={lead(m, prices).p} /></span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="faint mt-2 text-[12.5px]">{t("The big number is the chance of yes. It moves as people trade.")}</p>
        </aside>
      </section>

      <TakesRail />

      <section className="mt-14" aria-labelledby="all-h">
        <div className="sticky top-16 z-30 -mx-4 flex flex-col gap-3 bg-night/85 px-4 py-3 backdrop-blur-xl sm:-mx-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <h2 id="all-h" className="shrink-0 text-[22px] font-semibold tracking-[-0.02em]">
              {t("All markets")} <span className="mute ml-1 hidden text-[13px] font-medium tracking-normal sm:inline">{t("Newest first")}</span>
            </h2>
            <label className="relative ml-auto w-full max-w-[260px] sm:ml-2" id="search">
              <span className="sr-only">{t("Search markets")}</span>
              <MagnifyingGlass size={16} weight="bold" aria-hidden className="mute pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input ref={search} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Naira, Arsenal, Bitcoin…"
                className="field h-11 w-full scroll-mt-40 rounded-full pl-10 pr-4 text-[14px]" />
            </label>
          </div>
          <div role="tablist" aria-label="Categories" className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none]">
            {categories.map((c) => {
              const on = cat === c;
              return (
                <button key={c} role="tab" aria-selected={on} onClick={() => setCat(c)}
                  className={`press relative inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[14px] font-medium ${on ? "text-ink" : "mute hover:text-chalk"}`}>
                  {on && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-chalk" transition={{ type: "spring", duration: 0.4, bounce: 0.12 }} />}
                  <CatIcon c={c} size={15} className="relative" />
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        </div>

        <LayoutGroup>
          <motion.div layout layoutDependency={`${cat}|${q}`} className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((m, i) => (
                <motion.div
                  key={m.id}
                  className={`cv-card ${span(i, list.length)}`}
                  layout
                  layoutDependency={`${cat}|${q}`}
                  initial={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.97, filter: "blur(4px)", transition: { duration: 0.15 } }}
                  transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
                >
                  <MarketCardView {...cardProps(m, prices, deltas)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
        {!list.length && (
          <div className="card mt-3 flex flex-col items-start gap-3 p-8">
            <MagnifyingGlass size={28} weight="bold" aria-hidden className="text-danfo" />
            <p className="text-[17px] font-semibold">
              {q ? t("Nothing matches “{q}”.", { q }) : t("No {cat} markets are open right now.", { cat })}
            </p>
            <button onClick={() => { setQ(""); setCat("All"); }} className="press h-11 rounded-xl bg-chalk px-5 font-semibold text-ink">{t("Show all markets")}</button>
          </div>
        )}
      </section>
    </div>
  );
}

/**
 * No orphan cards. Three across on desktop, but when the count leaves one or two over, the last
 * row (or two) go two across instead, so 10 markets read 3, 3, 2, 2 rather than 3, 3, 3, 1.
 * On tablets (two across) an odd last card takes the full row.
 */
function span(i: number, n: number) {
  const r = n % 3;
  const wide = (r === 1 && n > 3 && i >= n - 4) || (r === 2 && i >= n - 2);
  const solo = n % 2 === 1 && i === n - 1; // lg: spans below win over sm: in the cascade
  return `${solo ? "sm:col-span-2 " : ""}${wide ? "lg:col-span-3" : "lg:col-span-2"}`;
}
