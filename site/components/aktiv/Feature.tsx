"use client";

import Link from "next/link";
import { ViewTransition, useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { getMarket, ranked, type Side } from "@/lib/markets";
import { QuickCall } from "./QuickCall";
import { NewTag } from "./New";
import { isNew } from "@/lib/feed";
import { OutcomeRows } from "./Outcomes";
import { useAktiv } from "@/lib/store";
import { Pct } from "./Num";
import { Line } from "./Line";
import { Delta, LiveChip, PhotoChip, SideButtons } from "./MarketCard";
import { Mark, MarketPhoto } from "./Visual";
import { GistHook } from "./Gist";
import { question, useLang } from "@/lib/i18n";

const EASE = [0.23, 1, 0.32, 1] as const;
const HOLD = 7000;

/**
 * The front page: the three newest stories (lib/feed.ts picks them), each told by its photo first.
 * Round 6: it keeps turning, every 7 seconds, whatever you do. Picking a story with the arrows, the
 * bars or a swipe jumps there and restarts the timer; it never stops for good, and pointing at it or
 * clicking inside it doesn't freeze it (that read as broken, especially on phones, where a tap never
 * "leaves"). The one way to stop it is the pause button, which is there for anyone who needs it to
 * hold still (WCAG 2.2.2). Reduced motion starts it paused, with no slow zoom.
 */
export function Feature({ ids }: { ids: string[] }) {
  const { prices, deltas } = useAktiv();
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState<boolean | null>(null);
  // Round 7: Yes, No or an answer opens the payout over the photo, and the carousel holds while it's open.
  const [quick, setQuick] = useState<null | { id: string; side: Side; o?: string }>(null);
  const closeQuick = useCallback(() => setQuick(null), []);
  const paused = !!quick || (held ?? !!reduce);
  const [round, setRound] = useState(0);   // bumps on every pick, so the bar restarts from empty
  const go = useCallback((n: number) => setI((n + ids.length) % ids.length), [ids.length]);

  const m = getMarket(ids[i % ids.length])!;
  const top = m.outcomes ? ranked(m, prices)[0] : undefined;
  const p = top ? top.p : prices[m.id];
  const qo = quick?.id === m.id && quick.o ? m.outcomes?.find((x) => x.id === quick.o) : undefined;
  const pick = (n: number) => { go(n); setRound((r) => r + 1); setQuick(null); };

  return (
    <motion.section
      aria-roledescription="carousel"
      aria-label="Featured markets"
      className="relative isolate flex min-h-[500px] overflow-hidden rounded-[28px] bg-card sm:min-h-[560px]"
      onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) pick(i + (info.offset.x < 0 ? 1 : -1)); }}
      style={{ touchAction: "pan-y" }}
    >
      {/* The photo: crossfades between stories, and drifts slowly while it holds */}
      <AnimatePresence initial={false}>
        <motion.div
          key={m.id}
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <ViewTransition name={`img-${m.id}`} share="morph" default="none">
            {/* The slow drift is CSS, so it runs off the main thread while the page loads */}
            <div className="aktiv-drift absolute inset-0">
              <MarketPhoto id={m.id} priority={i === 0} sizes="(min-width:1024px) 820px, 100vw" />
            </div>
          </ViewTransition>
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0A0A09_0%,rgb(10_10_9/.88)_38%,rgb(10_10_9/.25)_70%,rgb(10_10_9/.45)_100%)] lg:bg-[linear-gradient(90deg,rgb(10_10_9/.94)_0%,rgb(10_10_9/.72)_44%,rgb(10_10_9/.05)_100%)]" />

      {/* Progress: one bar per story, the current one fills while it holds */}
      <div className="absolute inset-x-5 top-5 flex gap-1.5 sm:inset-x-8 sm:top-7" aria-hidden>
        {ids.map((id, n) => (
          <span key={id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/20">
            {n < i ? (
              <span className="block h-full w-full bg-chalk" />
            ) : n === i ? (
              // A CSS animation, so pausing it is one property; when it ends, the next story comes in.
              <span
                key={`${id}-${i}-${round}`}
                className="block h-full w-full origin-left bg-chalk [animation:aktiv-fill_var(--hold)_linear_both]"
                style={{ "--hold": `${HOLD}ms`, animationPlayState: paused ? "paused" : "running" } as React.CSSProperties}
                onAnimationEnd={() => go(i + 1)}
              />
            ) : null}
          </span>
        ))}
      </div>

      <div className="relative flex w-full flex-col justify-end p-5 pt-12 sm:p-8 sm:pt-20 lg:max-w-[640px] lg:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: EASE, delay: 0.1 } }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)", transition: { duration: 0.2, ease: EASE } }}
            aria-live={paused ? "polite" : "off"}
          >
            <div className="flex flex-wrap items-center gap-2">
              <PhotoChip m={m} />
              {m.live ? <LiveChip /> : isNew(m, 0) ? <NewTag size="md" /> : null}
            </div>

            <ViewTransition name={`q-${m.id}`} share="morph" default="none">
              <h2 className="mt-3 text-[27px] font-semibold sm:mt-4 leading-[1.04] tracking-[-0.03em] text-balance sm:text-[42px]">
                <Link href={`/app/m/${m.id}`} className="decoration-2 underline-offset-[6px] hover:underline">{question(lang, m)}</Link>
              </h2>
            </ViewTransition>
            <GistHook id={m.id} className="mt-3 hidden max-w-[520px] text-[14.5px] text-chalk/85 sm:flex" />

            <div className="mt-3 flex items-end gap-4 sm:mt-6">
              <ViewTransition name={`p-${m.id}`} share="morph" default="none">
                <div className="flex items-end gap-3">
                  <Pct value={p} className="score text-[80px] sm:text-[120px]" />
                  <span className="pb-3 text-[15px] font-medium leading-tight">{t("chance")}<br />{top ? top.o.label : t("of yes")}</span>
                </div>
              </ViewTransition>
              <Mark id={m.id} size={52} className="mb-4 ml-auto ring-[3px] ring-night/60 lg:hidden" />
              <Delta d={deltas[m.id]} k={p} className="mb-4 hidden lg:inline-flex" />
            </div>

            {m.outcomes ? (
              <div className="mt-4 max-w-[520px] sm:mt-6"><OutcomeRows m={m} prices={prices} onPick={(o) => setQuick({ id: m.id, side: "yes", o })} /></div>
            ) : (
              <>
                <div className="mt-3 max-w-[520px] sm:hidden"><Line id={m.id} /></div>
                <div className="mt-5 hidden max-w-[520px] sm:block"><Line id={m.id} size="page" /></div>
                <div className="mt-4 max-w-[520px] sm:mt-6"><SideButtons m={m} p={p} size="lg" onPick={(s) => setQuick({ id: m.id, side: s })} /></div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {quick?.id === m.id && (
            <div className="absolute inset-x-5 bottom-5 z-10 sm:inset-x-8 sm:bottom-8 lg:inset-x-10 lg:bottom-10 lg:max-w-[520px]">
              <QuickCall key={quick.o ?? "bin"} float m={m} side={quick.side} outcome={qo}
                price={qo ? prices[`${m.id}~${qo.id}`] ?? qo.yes : p} onClose={closeQuick} />
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute right-5 top-9 flex items-center gap-2 sm:right-8 sm:top-12">
        <span className="mr-1 hidden text-[13px] font-medium text-chalk/70 tnum sm:inline">{t("{i} of {n}", { i: i + 1, n: ids.length })}</span>
        <button onClick={() => setHeld(!paused)} aria-label={paused ? t("Play") : t("Pause")} aria-pressed={paused}
          className="press grid h-11 w-11 place-items-center rounded-full bg-night/55 text-chalk ring-1 ring-white/15 backdrop-blur-md hover:bg-night/80">
          {paused ? <Play size={16} weight="fill" aria-hidden /> : <Pause size={16} weight="fill" aria-hidden />}
        </button>
        {[
          { label: t("Previous market"), n: i - 1, I: CaretLeft },
          { label: t("Next market"), n: i + 1, I: CaretRight },
        ].map(({ label, n, I }) => (
          <button key={label} onClick={() => pick(n)} aria-label={label}
            className="press hidden h-11 w-11 place-items-center sm:grid rounded-full bg-night/55 text-chalk ring-1 ring-white/15 backdrop-blur-md hover:bg-night/80">
            <I size={18} weight="bold" aria-hidden />
          </button>
        ))}
      </div>
    </motion.section>
  );
}
