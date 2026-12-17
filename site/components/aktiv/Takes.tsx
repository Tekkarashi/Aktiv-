"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Heart, LinkBreak, PushPin } from "@phosphor-icons/react";
import { useAktiv } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { leaderOf, resolveKey, type Market, type Side } from "@/lib/markets";
import { hasLink, records, RECORD_FROM, seedTakes, TAKE_MAX, type Take } from "@/lib/takes";

const EASE = [0.23, 1, 0.32, 1] as const;

/** "12m", "3h", "2d": short enough to read in any language. */
export function ago(at: number, now: number) {
  const m = Math.max(0, Math.round((now - at) / 60_000));
  if (m < 1) return "now";
  if (m < 60) return `${m}m`;
  if (m < 60 * 24) return `${Math.round(m / 60)}h`;
  return `${Math.round(m / 1440)}d`;
}

/** Which side a take holds, in words: "Holds Yes", or "Holds Yes on APC" for a bigger market. */
function holdsLabel(m: Market, h: NonNullable<Take["holds"]>, t: (k: string, v?: Record<string, string | number>) => string) {
  const side = h.side === "yes" ? "Yes" : "No";
  const o = h.outcome && m.outcomes?.find((x) => x.id === h.outcome);
  return o ? t("Holds {side} on {o}", { side, o: o.label }) : t("Holds {side}", { side });
}

/** For the pinned pair: does this take argue for the headline answer, or against it? */
function argues(m: Market, h?: Take["holds"]): "for" | "against" | null {
  if (!h) return null;
  if (!m.outcomes) return h.side === "yes" ? "for" : "against";
  const leader = leaderOf(m)!.id;
  return h.outcome === leader ? (h.side === "yes" ? "for" : "against") : h.side === "yes" ? "against" : "for";
}

export function Takes({ m }: { m: Market }) {
  const { takes: mine, liked, like, post, user, positions } = useAktiv();
  const { t } = useLang();
  const reduce = useReducedMotion();
  // Seeds are timed from when you opened the page, so "12m" stays true while you read.
  const [now] = useState(() => Date.now());
  const [sort, setSort] = useState<"top" | "new">("top");
  const [holders, setHolders] = useState(false);
  const [text, setText] = useState("");
  const [justPosted, setJustPosted] = useState<string | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  // The ticket's receipt sends people here: "Add your take".
  useEffect(() => {
    const go = () => {
      document.getElementById("takes")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setTimeout(() => area.current?.focus({ preventScroll: true }), 350);
    };
    window.addEventListener("aktiv:take", go);
    return () => window.removeEventListener("aktiv:take", go);
  }, [reduce]);

  // Your badge comes from your biggest position on this market. You can't claim a side you don't hold.
  const myHold = useMemo(() => {
    const ps = positions.filter((p) => resolveKey(p.marketId)?.m.id === m.id).sort((a, b) => b.shares - a.shares);
    if (!ps.length) return undefined;
    const r = resolveKey(ps[0].marketId)!;
    return { side: ps[0].side as Side, ...(r.o ? { outcome: r.o.id } : {}) };
  }, [positions, m.id]);

  const all = useMemo(() => {
    const ts = [...mine.filter((x) => x.marketId === m.id), ...seedTakes(m.id, now)];
    return ts.map((x) => ({ ...x, likes: x.likes + (liked.includes(x.id) ? 1 : 0) }));
  }, [mine, liked, m.id, now]);

  // Best case for each side: the most-liked take from someone holding it. Equal size, side by side.
  const best = (dir: "for" | "against") =>
    all.filter((x) => argues(m, x.holds) === dir).sort((a, b) => b.likes - a.likes)[0];
  const pinFor = best("for"), pinAgainst = best("against");

  const list = all
    .filter((x) => !holders || x.holds)
    .sort((a, b) => (sort === "new" ? b.at - a.at : b.likes - a.likes || b.at - a.at));

  const tooLong = text.length > TAKE_MAX;
  const linky = hasLink(text);
  const empty = !text.trim();
  const blocked = tooLong || linky || empty;
  const leader = leaderOf(m)?.label;

  function submit() {
    if (blocked) return;
    const tk = post({ marketId: m.id, text: text.trim(), ...(myHold ? { holds: myHold } : {}) });
    if (tk) { setText(""); setSort("new"); setJustPosted(tk.id); }
  }

  return (
    <section id="takes" aria-labelledby={`${id}-h`} className="card mt-3 scroll-mt-24 p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={`${id}-h`} className="text-[19px] font-semibold tracking-[-0.01em]">
          {t("Takes")} <span className="mute font-medium tnum">{all.length}</span>
        </h2>
        <span className="faint text-[12.5px]">{t("What people think, and why. Badges come from real positions.")}</span>
      </div>

      {/* The best case on each side, pinned with equal weight: the loudest side doesn't win by volume */}
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {([
          ["for", pinFor, leader ? t("Best case for {o}", { o: leader }) : t("Best case for Yes")],
          ["against", pinAgainst, leader ? t("Best case against {o}", { o: leader }) : t("Best case for No")],
        ] as const).map(([dir, tk, label]) => (
          <figure key={dir} className="flex flex-col rounded-2xl bg-white/[.04] p-4 ring-1 ring-inset ring-white/[.07]">
            <figcaption className="mute flex items-center gap-1.5 text-[12.5px] font-semibold">
              <PushPin size={13} weight="fill" aria-hidden /> {label}
            </figcaption>
            {tk ? (
              <>
                <blockquote className="mt-2.5 flex-1 text-[15.5px] leading-snug text-chalk/95 text-pretty">{tk.text}</blockquote>
                <div className="mt-3 flex items-center gap-2 text-[12.5px]">
                  <Avatar name={tk.by} size={22} />
                  <span className="font-semibold">{tk.by}</span>
                  <span className="mute ml-auto inline-flex items-center gap-1 tnum"><Heart size={13} weight="fill" aria-hidden /> {tk.likes}</span>
                </div>
              </>
            ) : (
              <p className="mute mt-2.5 text-[14px] leading-snug">{t("No one on this side has made the case yet.")}</p>
            )}
          </figure>
        ))}
      </div>

      {/* Post a take: a reason, not a reaction. No links, so nothing here can lead you off Aktiv! */}
      <div className="mt-5">
        {user ? (
          <div>
            <label htmlFor={`${id}-in`} className="sr-only">{t("Your take")}</label>
            <div className="field rounded-2xl p-3.5" data-invalid={tooLong || linky || undefined} onClick={() => area.current?.focus()}>
              <textarea ref={area} id={`${id}-in`} value={text} onChange={(e) => setText(e.target.value)} rows={2}
                placeholder={t("What's your call, and why?")}
                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(); }}
                aria-invalid={tooLong || linky || undefined} aria-describedby={`${id}-hint`}
                className="block w-full resize-none bg-transparent text-[15.5px] leading-snug outline-none placeholder:text-chalk/40" />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Avatar name={user.name} size={24} />
                <span className="text-[13px] font-semibold">{user.name}</span>
                {myHold ? (
                  <span className="rounded-full bg-white/[.08] px-2 py-0.5 text-[12px] font-semibold">{holdsLabel(m, myHold, t)}</span>
                ) : (
                  <span className="faint text-[12px]">{t("No position here yet, so no badge")}</span>
                )}
                <span className="ml-auto flex items-center gap-3">
                  <span className={`text-[12px] tnum ${tooLong ? "text-loss" : "faint"}`}>{TAKE_MAX - text.length}</span>
                  <button type="button" onClick={submit} disabled={blocked}
                    className="press h-9 rounded-xl bg-chalk px-4 text-[13.5px] font-semibold text-ink disabled:bg-raised disabled:text-chalk/40">
                    {t("Post")}
                  </button>
                </span>
              </div>
            </div>
            <p id={`${id}-hint`} aria-live="polite" className={`mt-2 flex min-h-[18px] items-center gap-1.5 text-[12.5px] ${linky ? "text-loss" : "faint"}`}>
              {linky ? <><LinkBreak size={14} weight="bold" aria-hidden /> {t("Links and @handles can't be posted. Say it in your own words.")}</> : t("Give a reason. Takes with one get read.")}
            </p>
          </div>
        ) : (
          <Link href={`/app/signin?next=${encodeURIComponent(`/app/m/${m.id}#takes`)}`}
            className="press flex h-14 items-center gap-3 rounded-2xl bg-white/[.04] px-4 text-[15px] ring-1 ring-inset ring-white/[.08] hover:bg-white/[.07]">
            <span className="mute flex-1">{t("What's your call, and why?")}</span>
            <span className="font-semibold">{t("Sign in to post")}</span>
          </Link>
        )}
      </div>

      {/* Sort and filter */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label={t("Sort takes")} className="flex gap-1 rounded-full bg-raised p-1">
          {(["top", "new"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={sort === k} onClick={() => setSort(k)}
              className={`press relative h-9 rounded-full px-3.5 text-[13.5px] font-semibold ${sort === k ? "text-ink" : "mute hover:text-chalk"}`}>
              {sort === k && <motion.span layoutId={`${id}-sort`} className="absolute inset-0 rounded-full bg-chalk" transition={{ type: "spring", duration: 0.35, bounce: 0.1 }} />}
              <span className="relative">{k === "top" ? t("Top") : t("Newest")}</span>
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] font-medium">
          <span className="mute">{t("Holders only")}</span>
          <button type="button" role="switch" aria-checked={holders} onClick={() => setHolders((h) => !h)}
            className={`relative h-6 w-10 rounded-full transition-colors duration-200 ${holders ? "bg-chalk" : "bg-white/[.14]"}`}>
            <motion.span className={`absolute top-1 h-4 w-4 rounded-full ${holders ? "bg-ink" : "bg-chalk"}`}
              animate={{ left: holders ? 20 : 4 }} transition={{ type: "spring", duration: 0.3, bounce: 0.15 }} />
          </button>
        </label>
      </div>

      <LayoutGroup>
        <ul className="mt-2">
          <AnimatePresence initial={false}>
            {list.map((x) => {
              const rec = records[x.by];
              const isLiked = liked.includes(x.id);
              return (
                <motion.li key={x.id} layout={!reduce}
                  initial={x.id === justPosted && !reduce ? { opacity: 0, y: -8, filter: "blur(4px)" } : false}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex gap-3 border-t border-white/[.06] py-4 first:border-0">
                  <Avatar name={x.by} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
                      <span className="font-semibold">{x.by}</span>
                      {x.mine && <span className="rounded-full bg-white/[.08] px-1.5 text-[11.5px] font-semibold">{t("You")}</span>}
                      {x.holds && <span className="rounded-full bg-white/[.08] px-2 py-0.5 text-[12px] font-semibold">{holdsLabel(m, x.holds, t)}</span>}
                      {rec && rec[1] >= RECORD_FROM && <span className="faint tnum">{t("Right {r} of {n}", { r: rec[0], n: rec[1] })}</span>}
                      <span className="faint ml-auto tnum">{ago(x.at, now) === "now" ? t("Just now") : ago(x.at, now)}</span>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-snug text-chalk/90 text-pretty">{x.text}</p>
                    <button type="button" onClick={() => like(x.id)} aria-pressed={isLiked}
                      aria-label={t(isLiked ? "Unlike, {n} likes" : "Like, {n} likes", { n: x.likes })}
                      className={`press -ml-2 mt-1.5 inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium tnum ${isLiked ? "text-chalk" : "mute hover:text-chalk"}`}>
                      <motion.span key={String(isLiked)} initial={reduce || !isLiked ? false : { scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.35, bounce: 0.5 }} className="grid">
                        <Heart size={16} weight={isLiked ? "fill" : "bold"} aria-hidden />
                      </motion.span>
                      {x.likes}
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </LayoutGroup>
      {!list.length && <p className="mute py-6 text-[14px]">{t("No holders have posted here yet.")}</p>}
    </section>
  );
}

/** Initials on a neutral disc. Hue varies a little by name so a thread is easy to follow, never by side. */
export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const ini = name.split(/\s+/).map((w) => w[0]).filter((c) => /[A-Za-z]/.test(c)).slice(0, 2).join("").toUpperCase();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-full font-semibold text-chalk/90"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `oklch(0.32 0.03 ${h})`, boxShadow: "inset 0 0 0 1px rgb(255 255 255 / .08)" }}>
      {ini}
    </span>
  );
}
