"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Compass, MagnifyingGlass, Wallet, type Icon } from "@phosphor-icons/react";
import { useAktiv } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { Naira } from "./Num";
import { NewDot } from "./New";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-extrabold leading-none tracking-[-0.03em] [font-stretch:80%] ${className}`}>
      Aktiv<span className="text-danfo">!</span>
    </span>
  );
}

const tabs: { href: string; label: string; I: Icon; on: (p: string) => boolean }[] = [
  { href: "/app", label: "Markets", I: Compass, on: (p) => p === "/app" || p.startsWith("/app/m") },
  { href: "/app/portfolio", label: "Portfolio", I: Wallet, on: (p) => p.startsWith("/app/portfolio") || p.startsWith("/app/settled") },
];

/**
 * English / Pidgin. A two-way switch on desktop; on phones a single button that flips it,
 * so it fits beside the wallet. The choice is remembered on this device.
 */
export function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <>
      <div role="radiogroup" aria-label="Language" className="hidden items-center gap-0.5 rounded-full bg-raised p-1 text-[13px] font-semibold md:flex">
        {(["en", "pcm"] as const).map((l) => (
          <button key={l} role="radio" aria-checked={lang === l} onClick={() => setLang(l)}
            className={`press relative h-8 rounded-full px-3 ${lang === l ? "text-ink" : "mute hover:text-chalk"}`}>
            {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-chalk" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} />}
            <span className="relative">{l === "en" ? t("English") : t("Pidgin")}</span>
          </button>
        ))}
      </div>
      <button onClick={() => setLang(lang === "en" ? "pcm" : "en")} aria-label={lang === "en" ? t("Read in Pidgin") : t("Read in English")}
        className="press grid h-11 min-w-11 place-items-center rounded-full bg-raised px-3 text-[12.5px] font-bold md:hidden">
        {lang === "en" ? t("Pidgin") : t("English")}
      </button>
    </>
  );
}

export function TopBar() {
  const path = usePathname();
  const { wallet, user, unseen } = useAktiv();
  const { t: tr } = useLang();
  if (path.startsWith("/app/signin")) return null;
  return (
    <header className="sticky top-0 z-40 border-b border-white/[.06] bg-night/80 backdrop-blur-xl backdrop-saturate-150">
      {/* three columns, equal sides: the tabs sit dead centre whatever the wallet or language widths are */}
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-8">
        <Link href="/app" className="press inline-flex min-h-11 items-center justify-self-start text-[28px]" aria-label="Aktiv! markets home">
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full bg-raised p-1 sm:flex" aria-label="Main">
          {tabs.map((t) => {
            const on = t.on(path);
            const fresh = t.href === "/app/portfolio" && !on && unseen.length > 0;
            return (
              <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined}
                aria-label={fresh ? `${tr(t.label)}, ${tr("{n} new", { n: unseen.length })}` : undefined}
                className={`press relative inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium ${on ? "text-ink" : "mute hover:text-chalk"}`}>
                {on && <motion.span layoutId="top-tab" className="absolute inset-0 -z-0 rounded-full bg-chalk" transition={{ type: "spring", duration: 0.45, bounce: 0.15 }} />}
                <t.I size={16} weight={on ? "fill" : "bold"} className="relative" aria-hidden />
                <span className="relative">{tr(t.label)}</span>
                {fresh && <NewDot className="absolute right-1.5 top-1.5" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 justify-self-end">
        <LangSwitch />
        {user ? (
          <Link href="/app/portfolio" className="press inline-flex h-10 items-center gap-2 rounded-full bg-raised pl-3 pr-1.5 text-[14px] font-semibold hover:bg-lift">
            <span className="mute hidden font-normal min-[400px]:inline">{tr("Wallet")}</span>
            <Naira value={wallet} className="tnum" />
            <span aria-hidden className="ml-1 grid h-7 w-7 place-items-center rounded-full bg-danfo text-[12px] font-bold text-ink">{user.name.slice(0, 1)}</span>
          </Link>
        ) : (
          <Link href={`/app/signin?next=${encodeURIComponent(path)}`} className="press on-yellow inline-flex h-10 items-center rounded-full bg-danfo px-4 text-[14px] font-semibold text-ink hover:bg-[#ffda45]">
            {tr("Sign in")}
          </Link>
        )}
        </div>
      </div>
    </header>
  );
}

/**
 * Phones: a floating tab bar, icons only (Abdul's call, the Instagram pattern). Markets, Search,
 * Portfolio are icons everyone already reads; each still has an accessible name for screen readers.
 * Search jumps to the search box on Markets (and focuses it), so there is one search, not two.
 */
export function BottomTabs() {
  const path = usePathname();
  const { t: tr } = useLang();
  const { unseen } = useAktiv();
  if (path.startsWith("/app/signin") || path.startsWith("/app/m/")) return null;
  const items = [
    tabs[0],
    { href: "/app#search", label: "Search", I: MagnifyingGlass, on: () => false },
    tabs[1],
  ];
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 sm:hidden">
      <div className="mx-auto grid max-w-[260px] grid-cols-3 gap-1 rounded-full border border-white/[.08] bg-raised/85 p-1.5 shadow-[0_16px_48px_rgb(0_0_0/.55)] backdrop-blur-xl backdrop-saturate-150">
        {items.map((t) => {
          const on = t.on(path);
          // a dot on Portfolio until you open it, after you buy something
          const fresh = t.label === "Portfolio" && !on && unseen.length > 0;
          return (
            <Link key={t.label} href={t.href} aria-label={fresh ? `${tr(t.label)}, ${tr("{n} new", { n: unseen.length })}` : tr(t.label)} aria-current={on ? "page" : undefined}
              onClick={() => { if (t.label === "Search" && path === "/app") requestAnimationFrame(() => window.dispatchEvent(new Event("aktiv:search"))); }}
              className={`press relative grid h-12 place-items-center rounded-full ${on ? "text-ink" : "text-chalk/75"}`}>
              {on && <motion.span layoutId="bottom-tab" className="absolute inset-0 rounded-full bg-chalk" transition={{ type: "spring", duration: 0.45, bounce: 0.15 }} />}
              <t.I size={24} weight={on ? "fill" : "regular"} className="relative" aria-hidden />
              {fresh && <NewDot className="absolute right-[calc(50%-17px)] top-2" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function DemoNote() {
  const { reset } = useAktiv();
  const path = usePathname();
  const { t } = useLang();
  if (path.startsWith("/app/signin")) return null;
  return (
    <footer className="mx-auto max-w-[1280px] px-4 pb-32 pt-16 text-[12.5px] leading-relaxed sm:px-8 sm:pb-12">
      <p className="faint max-w-[720px]">
        {t("Demo. Every market, price and balance here is made up, and no real money moves. 18+ only. Aktiv! is a design prototype by Tekkarashi.")}{" "}
        <Link href="/" className="underline underline-offset-2 hover:text-chalk">{t("See how it was made")}</Link>
        {", "}
        <button type="button" onClick={reset} className="underline underline-offset-2 hover:text-chalk">{t("Reset the demo")}</button>
      </p>
    </footer>
  );
}
