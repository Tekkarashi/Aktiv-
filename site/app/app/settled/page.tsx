"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { naira, settled } from "@/lib/markets";
import { useAktiv } from "@/lib/store";
import { Crowd, type CrowdPhase } from "@/components/aktiv/Crowd";
import { Naira } from "@/components/aktiv/Num";
import { Line } from "@/components/aktiv/Line";
import { Mark, MarketPhoto } from "@/components/aktiv/Visual";
import { question, useLang } from "@/lib/i18n";
import { ArrowCounterClockwise, ArrowLeft, CheckCircle } from "@phosphor-icons/react";

// 0 gathering · 1 reading the source · 2 result read · 3 verdict (crowd forms the word) · 4 your payout
type Step = 0 | 1 | 2 | 3 | 4;
const ease = [0.23, 1, 0.32, 1] as const;

export default function Settled() {
  const { claim, settledClaimed } = useAktiv();
  const { lang, t } = useLang();
  const [step, setStep] = useState<Step>(0);
  const [run, setRun] = useState(0);
  const pos = settled.position;
  const payout = pos.shares * 100;
  const cost = Math.round(pos.shares * pos.avg);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(4); return; }
    setStep(0);
    const t = [1200, 2500, 3700, 5300].map((ms, i) => setTimeout(() => setStep((i + 1) as Step), ms));
    return () => t.forEach(clearTimeout);
  }, [run]);

  const phase: CrowdPhase = step < 3 ? "split" : step === 3 ? "verdict" : "formed";

  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-4 sm:px-8 sm:pt-6">
      <header className="relative isolate flex min-h-[280px] flex-col overflow-hidden rounded-[28px] bg-card p-5 sm:min-h-[320px] sm:p-8">
        <div className="absolute inset-0 -z-10"><MarketPhoto id="naira-dec12" priority sizes="(min-width:1280px) 1216px, 100vw" /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0A0A09_0%,rgb(10_10_9/.8)_45%,rgb(10_10_9/.35)_100%)]" />
        <div className="flex items-center justify-between gap-2">
          <Link href="/app/portfolio" className="press inline-flex h-10 items-center gap-2 rounded-full bg-night/55 pl-3 pr-4 text-[14px] font-medium ring-1 ring-white/10 backdrop-blur-md hover:bg-night/80">
            <ArrowLeft size={16} weight="bold" aria-hidden /> {t("Portfolio")}
          </Link>
          <button onClick={() => setRun((r) => r + 1)} className="press inline-flex h-10 items-center gap-2 rounded-full bg-night/55 px-4 text-[14px] font-medium ring-1 ring-white/10 backdrop-blur-md hover:bg-night/80">
            <ArrowCounterClockwise size={16} weight="bold" aria-hidden /> {t("Replay")}
          </button>
        </div>
        <div className="mt-auto pt-12">
          <div className="flex items-center gap-3">
            <Mark id="naira-dec12" size={40} />
            <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-night/55 px-3 text-[12.5px] font-medium ring-1 ring-white/10 backdrop-blur-md">
              <CheckCircle size={14} weight="fill" aria-hidden className="text-danfo" /> {settled.category}, {t("settled")}
            </span>
          </div>
          <h1 className="mt-4 max-w-[860px] text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[40px]">{question(lang, settled)}</h1>
        </div>
      </header>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_380px] lg:gap-4">
        {/* The crowd: every dot is 10 traders */}
        <div className="card relative overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-5 text-[13px]">
            <span className="inline-flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full transition-colors duration-500 ${step >= 3 ? "bg-danfo" : "bg-chalk/80"}`} /> {t("{n} said yes", { n: settled.traders.yes.toLocaleString() })}</span>
            <span className="mute inline-flex items-center gap-2">{t("{n} said no", { n: settled.traders.no.toLocaleString() })} <span className="h-2.5 w-2.5 rounded-full shadow-[inset_0_0_0_1.25px_rgb(244_242_234/.5)]" /></span>
          </div>
          <Crowd yes={Math.round(settled.traders.yes / 10)} no={Math.round(settled.traders.no / 10)} phase={phase} className="block h-[300px] w-full sm:h-[460px]" />
          <p className="faint px-5 pb-5 text-[13px]">{t("Each dot is 10 traders.")}</p>
        </div>

        {/* The source, then the verdict, then your money */}
        <div className="flex flex-col gap-3">
          <div className="card p-5" aria-live="polite">
            <div className="text-[15px] font-semibold">{t("The source")}</div>
            <p className="mute mt-1 text-[14px] leading-snug">{settled.source}</p>
            <div className="mt-4 min-h-[118px]">
              {step < 1 ? (
                <span className="mute text-[15px]">{t("Waiting for 4:00 PM WAT")}</span>
              ) : step < 2 ? (
                <span className="inline-flex items-center gap-2 text-[15px]"><span className="live-dot h-2 w-2 rounded-full bg-danfo" /> {t("Reading the CBN closing rate")}</span>
              ) : (
                <motion.div initial={{ opacity: 0, y: 8, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.45, ease }}>
                  <div className="mute text-[13px]">{settled.result.label}</div>
                  <div className="score mt-1 text-[48px]">{settled.result.value}</div>
                  <div className="mt-3"><Line id="naira-dec12" /></div>
                </motion.div>
              )}
            </div>
          </div>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0 round 24px)" }}
                animate={{ clipPath: "inset(0 0% 0 0 round 24px)" }}
                transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
                className="on-yellow rounded-[24px] bg-danfo p-5 text-ink"
                role="status"
              >
                <div className="text-[14px] text-ink/70">{settled.result.verdict}</div>
                <div className="score mt-1 text-[72px]">{t("It's a Yes")}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 4 && (
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="card p-5">
                <div className="text-[15px] font-semibold">{t("You called it")}</div>
                <p className="mute mt-1 text-[14px]">{t("Your {n} Yes shares pay ₦100 each.", { n: pos.shares })}</p>
                <Naira value={step >= 4 ? payout : 0} className="score mt-3 block text-[64px] text-danfo" />
                <dl className="mt-3 text-[14px]">
                  <div className="flex justify-between border-b border-white/[.06] py-2"><dt className="mute">{t("You paid")}</dt><dd className="tnum">{naira(cost)}</dd></div>
                  <div className="flex justify-between py-2 font-semibold"><dt>{t("Profit")}</dt><dd className="tnum">+{naira(payout - cost)}</dd></div>
                </dl>
                {settledClaimed ? (
                  <Link href="/app/portfolio" className="press mt-2 flex h-13 min-h-12 w-full items-center justify-center rounded-2xl bg-raised text-[16px] font-semibold hover:bg-lift">
                    {t("In your wallet. Back to portfolio")}
                  </Link>
                ) : (
                  <button onClick={claim} className="press on-yellow mt-2 h-13 min-h-12 w-full rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45]">
                    {t("Add {v} to my wallet", { v: naira(payout) })}
                  </button>
                )}
                <p className="faint mt-2.5 text-[12.5px]">{t("Settled under the published rule. Disputes can be raised for 24 hours.")}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
