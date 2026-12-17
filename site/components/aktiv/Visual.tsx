import Image from "next/image";
import {
  Bus, CurrencyBtc, CurrencyNgn, Lightning, MicrophoneStage, SoccerBall, SquaresFour, Bank,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { Category } from "@/lib/markets";
import { media, type Kit } from "@/lib/media";

/** One icon family (Phosphor), one weight per context. */
export const catIcon: Record<"All" | Category, Icon> = {
  All: SquaresFour,
  Football: SoccerBall,
  Politics: Bank,
  Economy: CurrencyNgn,
  Crypto: CurrencyBtc,
  Culture: MicrophoneStage,
  Lagos: Bus,
  Tech: Lightning,
};

export function CatIcon({ c, size = 16, weight = "bold", className = "" }: { c: "All" | Category; size?: number; weight?: "regular" | "bold" | "fill"; className?: string }) {
  const I = catIcon[c];
  return <I size={size} weight={weight} className={className} aria-hidden />;
}

const BTC_PATH =
  "M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z";

function KitBadge({ k, size, className = "" }: { k: Kit; size: number; className?: string }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-extrabold [font-stretch:80%] ${className}`}
      style={{ width: size, height: size, background: k.bg, color: k.fg, boxShadow: `inset 0 0 0 2px ${k.ring}`, fontSize: size * 0.3 }}
    >
      {k.abbr}
    </span>
  );
}

/**
 * The market's mark: what the question is about, at a glance.
 * Bitcoin's logo, the flag for Nigerian numbers, both clubs' colours for a match, a photo crop otherwise.
 */
export function Mark({ id, size = 40, className = "" }: { id: string; size?: number; className?: string }) {
  const m = media[id];
  if (!m) return null;
  const box = `relative shrink-0 overflow-hidden rounded-[30%] ${className}`;
  switch (m.mark.kind) {
    case "btc":
      return (
        <span className={`${box} grid place-items-center bg-[#F7931A]`} style={{ width: size, height: size }} aria-hidden>
          <svg viewBox="0 0 24 24" width={size * 0.66} height={size * 0.66}><path d={BTC_PATH} fill="#fff" /></svg>
        </span>
      );
    case "flag":
      return (
        <span className={`${box} grid grid-cols-3 ring-1 ring-white/15`} style={{ width: size, height: size }} aria-hidden>
          <span className="bg-[#008751]" /><span className="bg-[#F4F2EA]" /><span className="bg-[#008751]" />
        </span>
      );
    case "kits": {
      // Two badges on a diagonal, home on top-left, so both clubs read even at 40px.
      const b = Math.round(size * 0.68);
      // Rings and shadows meant for a square mark would draw a box around two circles: drop them.
      const cls = className.split(" ").filter((c) => !c.startsWith("ring") && !c.startsWith("shadow")).join(" ");
      return (
        <span className={`relative shrink-0 ${cls}`} style={{ width: size, height: size }} aria-hidden>
          <KitBadge k={m.mark.home} size={b} className="absolute left-0 top-0" />
          <KitBadge k={m.mark.away} size={b} className="absolute bottom-0 right-0 ring-2 ring-[var(--mark-ring,#141412)]" />
        </span>
      );
    }
    default:
      return (
        <span className={box} style={{ width: size, height: size }} aria-hidden>
          <Image src={m.thumb} alt="" fill sizes={`${size * 2}px`} className="object-cover" />
        </span>
      );
  }
}

/** The market photo. Callers wrap it to add a scrim; `priority` only for the first thing on screen. */
export function MarketPhoto({ id, sizes, priority = false, className = "" }: { id: string; sizes: string; priority?: boolean; className?: string }) {
  const m = media[id];
  if (!m) return null;
  return (
    <Image
      src={m.img}
      alt={m.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      style={m.pos ? { objectPosition: m.pos } : undefined}
    />
  );
}
