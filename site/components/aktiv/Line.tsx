"use client";

import { useEffect, useMemo, useState } from "react";
import { liveTimer } from "@/lib/live";
import { motion, useReducedMotion } from "motion/react";
import { lines, fmt, gap, type Line as L } from "@/lib/lines";
import { rng } from "@/lib/markets";
import { Plain } from "./Num";
import { MicrophoneStage } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";

type Tone = "night" | "yellow";
type Size = "card" | "page";
const EASE = [0.23, 1, 0.32, 1] as const;

/**
 * The line. Every Aktiv! question draws one: a rate, a price, a count, a final whistle.
 * It shows where reality is against that line, so the price (what people think) sits next to
 * the fact (what is happening).
 *
 * Round 3 redraw (Abdul: "the lines look weird"): everything is said in words on the track.
 * The two sides are named zones ("Yes", "No") in the same neutral, the line is one yellow tick,
 * the dot carries a "Now" tag, and a bracket measures the distance left.
 */
export function Line({ id, tone = "night", size = "card" }: { id: string; tone?: Tone; size?: Size }) {
  const l = lines[id];
  if (!l) return null;
  const vars =
    tone === "yellow"
      ? { "--fg": "var(--color-ink)", "--mute": "color-mix(in oklab, var(--color-ink) 64%, transparent)", "--rule": "color-mix(in oklab, var(--color-ink) 22%, transparent)", "--yes": "color-mix(in oklab, var(--color-ink) 14%, transparent)", "--no": "color-mix(in oklab, var(--color-ink) 6%, transparent)", "--base": "transparent", "--edge": "color-mix(in oklab, var(--color-ink) 14%, transparent)", "--mark": "var(--color-ink)", "--on-mark": "var(--color-danfo)", "--line": "var(--color-ink)" }
      : { "--fg": "var(--color-chalk)", "--mute": "color-mix(in oklab, var(--color-chalk) 60%, transparent)", "--rule": "color-mix(in oklab, var(--color-chalk) 18%, transparent)", "--yes": "color-mix(in oklab, var(--color-chalk) 15%, transparent)", "--no": "color-mix(in oklab, var(--color-chalk) 7%, transparent)", "--base": "rgb(10 10 9 / .55)", "--edge": "color-mix(in oklab, var(--color-chalk) 12%, transparent)", "--mark": "var(--color-chalk)", "--on-mark": "var(--color-night)", "--line": "var(--color-danfo)" };
  return (
    <div style={vars as React.CSSProperties} className={`text-[var(--fg)] ${size === "page" ? "min-h-[138px]" : "min-h-[118px]"}`}>
      {l.kind === "threshold" && <Threshold l={l} size={size} />}
      {l.kind === "count" && <Count l={l} size={size} />}
      {l.kind === "hour" && <Hour l={l} size={size} seed={id.length} />}
      {l.kind === "match" && <Match l={l} size={size} />}
      {l.kind === "field" && <Field l={l} size={size} />}
      {l.kind === "season" && <Season l={l} size={size} />}
      {l.kind === "event" && <Event l={l} size={size} />}
    </div>
  );
}

function Head({ left, right, size }: { left: React.ReactNode; right?: React.ReactNode; size: Size }) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 ${size === "page" ? "text-[15px]" : "text-[13px]"}`}>
      <span className="text-[var(--mute)]">{left}</span>
      {right && <span className="text-[var(--mute)]">{right}</span>}
    </div>
  );
}

/** A named stretch of the track. Yes is a touch lighter than No; the word says which is which. */
function Zone({ side, style, size, children }: { side: "yes" | "no"; style: React.CSSProperties; size: Size; children: React.ReactNode }) {
  return (
    <div
      className={`absolute inset-y-0 flex items-center overflow-hidden whitespace-nowrap font-semibold ${size === "page" ? "rounded-[10px] px-3 text-[12.5px]" : "rounded-lg px-2.5 text-[11.5px]"} ${side === "no" ? "justify-end text-[var(--mute)]" : ""}`}
      // A dark base under the tint and a hairline edge: the track reads the same on a photo as on a card (round 6)
      style={{ background: `linear-gradient(${side === "yes" ? "var(--yes)" : "var(--no)"} 0 0), var(--base)`, boxShadow: "inset 0 0 0 1px var(--edge)", backdropFilter: "blur(6px)", ...style }}
    >
      {children}
    </div>
  );
}

/** The line: one yellow tick, taller than the track. */
function Tick({ x }: { x: number }) {
  return <span aria-hidden className="absolute -inset-y-1.5 w-[3px] -translate-x-1/2 rounded-full bg-[var(--line)]" style={{ left: `${x}%` }} />;
}

/** The dot for "now", with its tag. Springs from the line to where things stand. */
function Now({ x, from, size }: { x: number; from: number; size: Size }) {
  const reduce = useReducedMotion();
  const { t } = useLang();
  const label = t("Now");
  const d = size === "page" ? 18 : 14;
  return (
    <motion.div
      className="absolute top-1/2"
      style={{ left: `${x}%` }}
      initial={reduce ? false : { left: `${from}%` }}
      whileInView={{ left: `${x}%` }}
      viewport={{ once: true }}
      transition={{ type: "spring", duration: 0.9, bounce: 0.18, delay: 0.15 }}
    >
      <span className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--mark)]"
        style={{ width: d, height: d, boxShadow: "0 0 0 3px var(--on-mark), 0 0 0 5px color-mix(in oklab, var(--mark) 35%, transparent)" }} />
      <span className={`absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--mark)] font-bold text-[var(--on-mark)] ${size === "page" ? "-top-[38px] px-2 py-[3px] text-[11.5px]" : "-top-[31px] px-1.5 py-[2px] text-[10.5px]"}`}>
        {label}
        <span aria-hidden className="absolute -bottom-[3px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[1px] bg-[var(--mark)]" />
      </span>
    </motion.div>
  );
}

/** A bracket under the track that measures the distance from now to the line. */
function Brace({ a, b, size, children }: { a: number; b: number; size: Size; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const l = Math.min(a, b), w = Math.abs(a - b);
  const mid = Math.max(14, Math.min(86, l + w / 2));
  return (
    <div className={`relative ${size === "page" ? "mt-2.5 h-7" : "mt-2 h-6"}`}>
      <motion.span aria-hidden className="absolute top-0 h-2 rounded-b-md border-x-[1.5px] border-b-[1.5px] border-[var(--rule)]"
        style={{ left: `${l}%`, width: `${w}%`, transformOrigin: a < b ? "left" : "right" }}
        initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.25 }} />
      <span className={`absolute -translate-x-1/2 whitespace-nowrap font-semibold tnum ${size === "page" ? "top-2.5 text-[13px]" : "top-2 text-[11.5px]"}`} style={{ left: `${mid}%` }}>
        {children}
      </span>
    </div>
  );
}

const trackH = (s: Size) => (s === "page" ? "mt-11 h-[34px]" : "mt-9 h-7");

function Threshold({ l, size }: { l: Extract<L, { kind: "threshold" }>; size: Size }) {
  const pos = (v: number) => Math.max(3, Math.min(97, ((v - l.lo) / (l.hi - l.lo)) * 100));
  const nowX = pos(l.now), lineX = pos(l.line);
  const g = gap(l);
  const below = l.wins === "below";
  const { t } = useLang();
  const rule = t("Yes if {wins} {line}", { wins: t(l.wins), line: fmt(l, l.line) });
  const left = t(g.onYes ? "{amount} past the line" : "{amount} to go", { amount: g.amount });
  return (
    <div>
      <Head size={size} left={<>{t(l.label)} <b className="font-semibold text-[var(--fg)] tnum">{fmt(l, l.now)}</b></>} right={rule} />
      <div className={`relative ${trackH(size)}`} role="img" aria-label={`${l.label} ${fmt(l, l.now)}. ${rule}. ${g.text}.`}>
        <Zone side="yes" size={size} style={below ? { left: 0, width: `calc(${lineX}% - 2px)` } : { left: `calc(${lineX}% + 2px)`, right: 0, justifyContent: "flex-end" }}>Yes</Zone>
        <Zone side="no" size={size} style={below ? { left: `calc(${lineX}% + 2px)`, right: 0 } : { left: 0, width: `calc(${lineX}% - 2px)`, justifyContent: "flex-start" }}>No</Zone>
        <Tick x={lineX} />
        <Now x={nowX} from={lineX} size={size} />
      </div>
      <Brace a={nowX} b={lineX} size={size}>{left}</Brace>
    </div>
  );
}

function Count({ l, size }: { l: Extract<L, { kind: "count" }>; size: Size }) {
  const left = l.need - l.have;
  const { t } = useLang();
  return (
    <div>
      <Head size={size} left={<><b className="font-semibold text-[var(--fg)] tnum">{l.have} / {l.need}</b> {t(l.noun)}</>} right={t("Yes if {n} sell out", { n: l.need })} />
      <div className={`relative flex items-center gap-1.5 ${trackH(size)}`} role="img" aria-label={`${l.have} of ${l.need} ${l.noun}. Yes at ${l.need}.`}>
        {Array.from({ length: l.need }, (_, i) => (
          <motion.span
            key={i}
            className={`flex h-full flex-1 items-center justify-center rounded-lg font-bold tnum ${size === "page" ? "text-[12.5px]" : "text-[11.5px]"}`}
            style={i < l.have ? { background: "var(--mark)", color: "var(--on-mark)" } : { boxShadow: "inset 0 0 0 1.5px var(--rule)", color: "var(--mute)", background: "var(--base)" }}
            initial={{ opacity: 0, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.45, ease: EASE }}
          >
            {i < l.have ? t("Sold out") : i === l.need - 1 ? t("Yes at {n}", { n: l.need }) : ""}
          </motion.span>
        ))}
      </div>
      <div className={`${size === "page" ? "mt-2.5 text-[13px]" : "mt-2 text-[11.5px]"} text-right font-semibold`}>{left > 0 ? t("{n} to go", { n: left }) : t("Past the line")}</div>
    </div>
  );
}

/** Bitcoin this hour: the live price against the 5 PM price. Above the line is Yes. */
function Hour({ l, size, seed }: { l: Extract<L, { kind: "hour" }>; size: Size; seed: number }) {
  const { t } = useLang();
  const base = useMemo(() => {
    const r = rng(seed * 97);
    const pts: number[] = [];
    let v = l.open;
    for (let i = 0; i < 40; i++) { v += (r() - 0.47) * 22; pts.push(v); }
    const shift = l.now - pts[pts.length - 1];
    return pts.map((p, i) => p + shift * (i / (pts.length - 1)));
  }, [l, seed]);
  const [pts, setPts] = useState(base);
  useEffect(() => liveTimer(() => setPts((p) => {
      const last = p[p.length - 1];
      const pull = (l.now - last) * 0.15;
      return [...p.slice(1), last + (Math.random() - 0.5) * 36 + pull];
    }), 2000), [l.now]);
  const now = pts[pts.length - 1];
  const diff = now - l.open;
  // centre the chart on the 5 PM line, so both named sides always have room
  const span = Math.max(...pts.map((v) => Math.abs(v - l.open))) * 1.25 + 20;
  const lo = l.open - span, hi = l.open + span;
  const W = 300, H = size === "page" ? 70 : 48;
  const y = (v: number) => H - ((v - lo) / (hi - lo)) * H;
  const d = pts.map((p, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * W} ${y(p)}`).join(" ");
  const ly = y(l.open);
  const txt = size === "page" ? "text-[12.5px]" : "text-[11px]";
  return (
    <div>
      <Head
        size={size}
        left={<>{t("Bitcoin now")} <b className="font-semibold text-[var(--fg)]"><Plain value={Math.round(now)} prefix="$" /></b></>}
        right={t("Yes if above 5 PM")}
      />
      {/* The chart is centred on the 5 PM line, so each named side always gets half the height.
          Side names sit in their own gutter and the line's value sits under the chart: nothing the
          price draws can run through a word. */}
      <div className={`flex gap-2 ${size === "page" ? "mt-3" : "mt-2"}`}>
        <div className={`grid w-8 shrink-0 grid-rows-2 overflow-hidden rounded-lg font-semibold ${txt}`} style={{ height: H }} aria-hidden>
          <span className="grid place-items-center" style={{ background: "linear-gradient(var(--yes) 0 0), var(--base)" }}>Yes</span>
          <span className="grid place-items-center text-[var(--mute)]" style={{ background: "linear-gradient(var(--no) 0 0), var(--base)" }}>No</span>
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-lg" style={{ height: H }}>
          <div className="absolute inset-x-0 top-0" style={{ height: ly, background: "linear-gradient(var(--yes) 0 0), var(--base)" }} />
          <div className="absolute inset-x-0 bottom-0" style={{ top: ly, background: "linear-gradient(var(--no) 0 0), var(--base)" }} />
          <svg viewBox={`-4 0 ${W + 20} ${H}`} preserveAspectRatio="none" className="absolute inset-0 block h-full w-full" role="img"
            aria-label={`Bitcoin is ${diff >= 0 ? "above" : "below"} its 5 PM price`}>
            <line x1="-4" x2={W + 16} y1={ly} y2={ly} stroke="var(--line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d={d} fill="none" stroke="var(--mark)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" style={{ transition: "d 1.8s linear" }} />
          </svg>
          {/* the live dot is HTML, so it stays round however wide the chart stretches */}
          <span className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--mark)] ring-2 ring-[var(--on-mark)]"
            style={{ left: `${(W + 4) / (W + 20) * 100}%`, top: y(now), transition: "top 1.8s linear" }} />
        </div>
      </div>
      <div className={`${size === "page" ? "mt-2 text-[13px]" : "mt-1.5 text-[11.5px]"} flex items-center justify-between gap-3 font-semibold tnum`}>
        <span className="inline-flex items-center gap-1.5 text-[var(--mute)]">
          <span aria-hidden className="h-[3px] w-3 rounded-full bg-[var(--line)]" />
          {t("5 PM line")} <b className="font-semibold text-[var(--fg)]">{fmt({ prefix: "$" }, l.open)}</b>
        </span>
        <span>{diff >= 0 ? "▲" : "▼"} <Plain value={Math.abs(Math.round(diff))} prefix="$" /> {t(diff >= 0 ? "above the line" : "below the line")}</span>
      </div>
    </div>
  );
}

function Match({ l, size }: { l: Extract<L, { kind: "match" }>; size: Size }) {
  const big = size === "page";
  const { t } = useLang();
  const box = `grid place-items-center rounded-lg font-bold tnum ${big ? "h-[34px] w-9 text-[17px]" : "h-7 w-7 text-[14px]"}`;
  return (
    <div>
      <Head size={size} left={<>{t("Kicks off")} <b className="font-semibold text-[var(--fg)]">{l.kickoff}</b></>} right={t("Yes if {home} win", { home: l.home })} />
      <div className={`flex items-center justify-between gap-3 font-semibold ${big ? "mt-4 text-[20px]" : "mt-3 text-[16px]"}`}>
        <span>{l.home}</span>
        <span className="flex items-center gap-1.5">
          <span className={box} style={{ background: "linear-gradient(var(--yes) 0 0), var(--base)" }}>0</span>
          <span className={box} style={{ background: "linear-gradient(var(--no) 0 0), var(--base)", color: "var(--mute)" }}>0</span>
        </span>
        <span className="text-[var(--mute)]">{l.away}</span>
      </div>
      <div className={`${big ? "mt-2.5 text-[13px]" : "mt-2 text-[11.5px]"} text-center text-[var(--mute)]`}>{t("A draw is No. Settles at the final whistle.")}</div>
    </div>
  );
}

function Field({ l, size }: { l: Extract<L, { kind: "field" }>; size: Size }) {
  const { t } = useLang();
  return (
    <div>
      <Head size={size} left={<><b className="font-semibold text-[var(--fg)]">{l.n}</b> {t(l.noun)}</>} right={t("Yes if any one wins")} />
      <div className={`flex items-center gap-1.5 ${size === "page" ? "mt-4 h-[34px]" : "mt-3 h-7"}`} role="img" aria-label={`${l.n} ${l.noun}. ${l.note}.`}>
        {Array.from({ length: l.n }, (_, i) => (
          <span key={i} className={`flex h-full flex-1 items-center justify-center rounded-lg font-semibold text-[var(--mute)] ${size === "page" ? "text-[12.5px]" : "text-[11.5px]"}`}
            style={{ boxShadow: "inset 0 0 0 1.5px var(--rule)" }}>
            <MicrophoneStage size={size === "page" ? 18 : 16} weight="bold" aria-hidden />
          </span>
        ))}
      </div>
      <div className={`${size === "page" ? "mt-2.5 text-[13px]" : "mt-2 text-[11.5px]"} text-right font-semibold`}>{t("Winners named Feb 7")}</div>
    </div>
  );
}

function Season({ l, size }: { l: Extract<L, { kind: "season" }>; size: Size }) {
  const { t } = useLang();
  return (
    <div>
      <Head size={size} left={<>{t("Now: {t}", { t: "" })}<b className="font-semibold text-[var(--fg)]">{t(l.text)}</b></>} right={t("Yes if any rain")} />
      <div className={`relative ${trackH(size)}`} role="img" aria-label={`Now ${l.text}. ${l.note}.`}>
        <Zone side="no" size={size} style={{ left: 0, width: "calc(70% - 2px)", justifyContent: "flex-start" }}>No</Zone>
        <Zone side="yes" size={size} style={{ left: "calc(70% + 2px)", right: 0, justifyContent: "flex-end" }}>Yes</Zone>
        <Tick x={70} />
        <Now x={38} from={70} size={size} />
      </div>
      <div className={`${size === "page" ? "mt-2.5 text-[13px]" : "mt-2 text-[11.5px]"} text-right font-semibold`}>{t("0.1 mm at Ikeja is enough")}</div>
    </div>
  );
}

/** An event with nothing to count: where it stands now on the No side, and the one thing that makes it Yes. */
function Event({ l, size }: { l: Extract<L, { kind: "event" }>; size: Size }) {
  const { t } = useLang();
  return (
    <div>
      <Head size={size} left={<>{t(l.label)} <b className="font-semibold text-[var(--fg)]">{t(l.text)}</b></>} right={t(l.rule)} />
      <div className={`relative ${trackH(size)}`} role="img" aria-label={`${l.label}: ${l.text}. ${l.rule}.`}>
        <Zone side="no" size={size} style={{ left: 0, width: "calc(70% - 2px)", justifyContent: "flex-start" }}>No</Zone>
        <Zone side="yes" size={size} style={{ left: "calc(70% + 2px)", right: 0, justifyContent: "flex-end" }}>Yes</Zone>
        <Tick x={70} />
        <Now x={38} from={70} size={size} />
      </div>
      <div className={`${size === "page" ? "mt-2.5 text-[13px]" : "mt-2 text-[11.5px]"} text-right font-semibold`}>{t(l.foot)}</div>
    </div>
  );
}
