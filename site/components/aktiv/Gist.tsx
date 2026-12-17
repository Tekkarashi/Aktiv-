"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChatsCircle, Newspaper } from "@phosphor-icons/react";
import { gists, type Gist } from "@/lib/gist";
import { pcmGists } from "@/lib/pcm-content";
import { useLang, type Lang } from "@/lib/i18n";

/** The gist in the reader's language (the live-news topic is the same in both). */
function gistFor(id: string, lang: Lang): Gist | undefined {
  const g = gists[id];
  if (!g) return undefined;
  return lang === "pcm" && pcmGists[id] ? { ...g, ...pcmGists[id] } : g;
}
import { leaderOf, rng, type Market } from "@/lib/markets";
import type { Headline } from "@/app/api/gist/[id]/route";
import { NewTag } from "./New";

const EASE = [0.23, 1, 0.32, 1] as const;

function ago(iso: string, lang: Lang) {
  const pcmTime = lang === "pcm";
  const m = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (m < 60) return pcmTime ? `${m} min wey pass` : `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return pcmTime ? `${h} h wey pass` : `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? (pcmTime ? "yesterday" : "yesterday") : pcmTime ? `${d} days wey pass` : `${d} days ago`;
}

/** One line of gist under a question, for cards and the front page. */
export function GistHook({ id, className = "", clamp = false }: { id: string; className?: string; clamp?: boolean }) {
  const { lang } = useLang();
  const g = gistFor(id, lang);
  if (!g) return null;
  return (
    <p className={`flex gap-2 text-[13.5px] leading-snug ${className}`}>
      <ChatsCircle size={16} weight="fill" aria-hidden className="mt-[1px] shrink-0 text-danfo" />
      <span className={clamp ? "line-clamp-2" : ""}><span className="sr-only">Gist: </span>{g.hook}</span>
    </p>
  );
}

/**
 * Here's the gist. The quick context that makes a market worth an opinion: the hook, the case
 * people make for each side (same box, same weight, so the gist adds heat without pushing a side),
 * live headlines, and what's happening on Aktiv! this hour.
 */
export function GistCard({ m }: { m: Market }) {
  const { lang, t } = useLang();
  const g = gistFor(m.id, lang);
  const [news, setNews] = useState<Headline[] | null>(null);
  const live = !!g?.news;
  useEffect(() => {
    if (!live) return;
    let alive = true;
    fetch(`/api/gist/${m.id}`).then((r) => r.json()).then((d) => alive && setNews(d.headlines ?? [])).catch(() => alive && setNews([]));
    return () => { alive = false; };
  }, [m.id, live]);
  if (!g) return null;

  // This hour on Aktiv! (demo activity, seeded per market so it reads the same each visit)
  const r = rng(m.seed * 31);
  const calls = 120 + Math.floor(r() * 260);
  const yesShare = Math.max(8, Math.min(92, m.yes + Math.round((r() - 0.5) * 14)));
  const big = [10000, 25000, 50000][Math.floor(r() * 3)];
  const bigSide = r() * 100 < m.yes ? "Yes" : "No";

  return (
    <section aria-labelledby="gist-h" className="card overflow-hidden p-6 sm:p-8">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-danfo text-ink"><ChatsCircle size={19} weight="fill" aria-hidden /></span>
        <h2 id="gist-h" className="text-[19px] font-semibold tracking-[-0.01em]">{t("Here's the gist")}</h2>
      </div>

      <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: EASE }}
        className="mt-4 max-w-[640px] text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-balance sm:text-[25px]">
        {g.hook}
      </motion.p>

      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {([["Yes", g.yes], ["No", g.no]] as const).map(([side, points], i) => (
          <motion.div key={side} className="rounded-2xl bg-white/[.05] p-4 ring-1 ring-inset ring-white/[.07]"
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, ease: EASE, delay: 0.08 + i * 0.06 }}>
            {/* A bigger market argues about its leader: why it might win, and why it might not */}
            <h3 className="text-[13px] font-semibold text-chalk/70">
              {m.outcomes
                ? side === "Yes" ? <>{t("Why")} <span className="text-chalk">{leaderOf(m)!.label}</span> {t("might win")}</> : t("Why it might not")
                : <>{t("Why people say")} <span className="text-chalk">{side}</span></>}
            </h3>
            <ul className="mt-2 space-y-1.5 text-[14.5px] leading-snug">
              {points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>

      {live && <div className="mt-6">
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-chalk/70">
          <Newspaper size={15} weight="bold" aria-hidden /> {t("Fresh off the news")}
          {news && news.length > 0 && <span className="ml-1 inline-flex items-center gap-1.5 text-danfo"><span className="live-dot h-1.5 w-1.5 rounded-full bg-danfo" />{t("Live")}</span>}
        </h3>
        <ul className="mt-2" aria-live="polite" aria-busy={news === null}>
          {news === null &&
            [0, 1, 2].map((i) => <li key={i} className="my-2 h-[46px] animate-pulse rounded-xl bg-white/[.04]" />)}
          <AnimatePresence>
            {news?.map((h, i) => (
              <motion.li key={h.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE, delay: i * 0.07 }}
                className="border-t border-white/[.06] py-3 first:border-0">
                {/* Headline only, on purpose: the gist keeps people on Aktiv!, so there is no link out */}
                <p className="line-clamp-2 text-[15px] font-medium leading-snug">{h.title}</p>
                <p className="mute mt-0.5 flex items-center gap-2 text-[12.5px]">
                  <span><b className="font-semibold text-chalk/80">{h.source}</b>, {ago(h.at, lang)}</span>
                  {/* under three hours old counts as new */}
                  {Date.now() - Date.parse(h.at) < 3 * 3_600_000 && <NewTag />}
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
          {news?.length === 0 && <li className="mute py-2 text-[14px]">{t("No fresh headlines right now. The cases above still stand.")}</li>}
        </ul>
      </div>}

      <div className="mt-5 flex flex-wrap items-center gap-2 text-[13px]">
        <span className="mute mr-1">{t("On Aktiv! this hour")}</span>
        <span className="rounded-full bg-white/[.06] px-3 py-1.5 font-semibold tnum">{t("{n} calls", { n: calls })}</span>
        <span className="rounded-full bg-white/[.06] px-3 py-1.5 font-semibold tnum">{t("{p}% bought Yes", { p: yesShare })}</span>
        <span className="rounded-full bg-white/[.06] px-3 py-1.5 font-semibold tnum">{t("Biggest: {amount} on {side}", { amount: `₦${big.toLocaleString("en-NG")}`, side: bigSide })}</span>
      </div>

      <p className="faint mt-4 text-[12.5px] leading-snug">
        {t("Context, not advice.")} {live ? `${t("Headlines are real and live (Google News).")} ` : ""}{t("Aktiv!'s markets, prices and activity are demo data.")}
      </p>
    </section>
  );
}
