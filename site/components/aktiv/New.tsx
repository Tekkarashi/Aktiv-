"use client";

import { useLang } from "@/lib/i18n";

/**
 * The "New" marker (round 5), after Polymarket's pill: small, yellow, right next to the thing that's new.
 * Yellow is allowed here because it marks freshness, never a side. Used on new calls, new positions,
 * fresh headlines and newly listed markets.
 */
export function NewTag({ size = "sm", className = "" }: { size?: "sm" | "md"; className?: string }) {
  const { t } = useLang();
  const s = size === "md" ? "h-8 px-3 text-[12.5px]" : "h-5 px-1.5 text-[11px] leading-none";
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full bg-danfo font-semibold text-ink ${s} ${className}`}>
      {t("New")}
    </span>
  );
}

/** The dot on a tab that has something you haven't seen yet. */
export function NewDot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`h-2 w-2 rounded-full bg-danfo ring-2 ring-night ${className}`} />;
}
