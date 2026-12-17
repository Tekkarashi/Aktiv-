"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart } from "@phosphor-icons/react";
import { getMarket, markets } from "@/lib/markets";
import { seedTakes } from "@/lib/takes";
import { question, useLang } from "@/lib/i18n";
import { useAktiv } from "@/lib/store";
import { Mark } from "./Visual";
import { Avatar } from "./Takes";

/**
 * What people are saying (round 6): the most-liked take on each of the liveliest markets, in one row
 * you can flick through. It makes the front page feel like people are here, and every card opens
 * the market at its takes. One take per market, so no single question takes over the row.
 */
export function TakesRail() {
  const { lang, t } = useLang();
  const { liked } = useAktiv();
  const [now] = useState(() => Date.now());
  const picks = markets
    .flatMap((m) => seedTakes(m.id, now).filter((x) => x.holds).sort((a, b) => b.likes - a.likes).slice(0, 1))
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 8);

  return (
    <section className="mt-14" aria-labelledby="rail-h">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="rail-h" className="text-[22px] font-semibold tracking-[-0.02em]">{t("What people are saying")}</h2>
        <span className="faint hidden text-[12.5px] sm:inline">{t("The most-liked take on each market")}</span>
      </div>
      <ul className="-mx-4 mt-2 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 pt-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [mask-image:linear-gradient(90deg,transparent,#000_16px,#000_calc(100%-48px),transparent)] sm:[mask-image:linear-gradient(90deg,transparent,#000_32px,#000_calc(100%-72px),transparent)]">
        {picks.map((x) => {
          const m = getMarket(x.marketId)!;
          const o = x.holds?.outcome && m.outcomes?.find((y) => y.id === x.holds!.outcome);
          const side = x.holds!.side === "yes" ? "Yes" : "No";
          return (
            <li key={x.id} className="w-[300px] shrink-0 snap-start sm:w-[340px]">
              <Link href={`/app/m/${m.id}#takes`} className="card card-lift group relative flex h-full flex-col p-5">
                <div className="flex items-center gap-2.5">
                  <Mark id={m.id} size={30} />
                  <span className="mute line-clamp-1 text-[13px] font-medium group-hover:text-chalk">{question(lang, m)}</span>
                </div>
                <p className="mt-3.5 line-clamp-3 flex-1 text-[15.5px] leading-snug text-chalk/95 text-pretty">{x.text}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[12.5px]">
                  <Avatar name={x.by} size={24} />
                  <span className="font-semibold">{x.by}</span>
                  <span className="shrink-0 rounded-full bg-white/[.08] px-2 py-0.5 font-semibold">
                    {o ? t("Holds {side} on {o}", { side, o: o.label }) : t("Holds {side}", { side })}
                  </span>
                  <span className="mute ml-auto inline-flex shrink-0 items-center gap-1 tnum">
                    <Heart size={13} weight={liked.includes(x.id) ? "fill" : "bold"} aria-hidden /> {x.likes + (liked.includes(x.id) ? 1 : 0)}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
