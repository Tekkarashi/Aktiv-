"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, DownloadSimple, LinkSimple, ShareNetwork, WhatsappLogo, XLogo } from "@phosphor-icons/react";
import type { Market, Outcome, Side } from "@/lib/markets";
import { question, useLang } from "@/lib/i18n";

/**
 * Share your call. Makes a picture of the call (app/api/call-card) and hands it to the phone's own
 * share sheet, so it goes to WhatsApp, Instagram or X with the picture attached. Where the browser
 * can't share files (most desktops), a small menu offers WhatsApp, X, save the picture, or copy the link.
 * The link points back to the market, so whoever taps it lands on the same question.
 */
export function ShareCall({ m, side, chance, variant = "button", outcome }: { m: Market; side: Side; chance: number; variant?: "button" | "icon"; outcome?: Outcome }) {
  const { lang, t } = useLang();
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const sideWord = side === "yes" ? "Yes" : "No";
  const yesChance = side === "yes" ? chance : 100 - chance;
  const card = `/api/call-card?m=${m.id}&side=${side}&p=${yesChance}${outcome ? `&o=${outcome.id}` : ""}${lang === "pcm" ? "&lang=pcm" : ""}`;
  const url = typeof window === "undefined" ? `/app/m/${m.id}` : `${window.location.origin}/app/m/${m.id}`;
  const text = outcome
    ? t("I called {side} on {o} in “{q}” at a {p}% chance. What's your call?", { side: sideWord, o: outcome.label, q: question(lang, m), p: chance })
    : t("I called {side} on “{q}” at a {p}% chance. What's your call?", { side: sideWord, q: question(lang, m), p: chance });

  async function share() {
    try {
      const blob = await fetch(card).then((r) => r.blob());
      const file = new File([blob], `aktiv-${m.id}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${text} ${url}` });
        return;
      }
    } catch (e) {
      if ((e as Error).name === "AbortError") return; // they closed the share sheet
    }
    setMenu((v) => !v);
  }

  const item = "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[14px] font-medium hover:bg-white/[.06]";
  return (
    <div className="relative">
      {variant === "button" ? (
        <button onClick={share} className="press inline-flex h-11 items-center gap-2 rounded-xl bg-raised px-4 font-semibold hover:bg-lift">
          <ShareNetwork size={18} weight="bold" aria-hidden /> {t("Share your call")}
        </button>
      ) : (
        <button onClick={share} aria-label={t("Share your call")} className="press grid h-11 w-11 place-items-center rounded-full bg-white/[.07] ring-1 ring-inset ring-white/10 hover:bg-white/[.12]">
          <ShareNetwork size={18} weight="bold" aria-hidden />
        </button>
      )}
      <AnimatePresence>
        {menu && (
          <motion.div role="menu"
            initial={{ opacity: 0, scale: 0.96, y: 6 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute z-30 w-[230px] origin-bottom rounded-2xl bg-lift p-1.5 shadow-[0_20px_50px_rgb(0_0_0/.55)] ring-1 ring-white/10 ${variant === "button" ? "bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2" : "bottom-[calc(100%+8px)] right-0"}`}>
            <a role="menuitem" className={item} href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>
              <WhatsappLogo size={18} weight="fill" aria-hidden /> {t("Share on WhatsApp")}
            </a>
            <a role="menuitem" className={item} href={`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>
              <XLogo size={18} weight="bold" aria-hidden /> {t("Post on X")}
            </a>
            <a role="menuitem" className={item} href={card} download={`aktiv-${m.id}.png`} onClick={() => setMenu(false)}>
              <DownloadSimple size={18} weight="bold" aria-hidden /> {t("Save image")}
            </a>
            <button role="menuitem" className={item} onClick={async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => { setCopied(false); setMenu(false); }, 1100); } catch {} }}>
              {copied ? <Check size={18} weight="bold" aria-hidden className="text-danfo" /> : <LinkSimple size={18} weight="bold" aria-hidden />}
              {copied ? t("Link copied") : t("Copy link")}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
