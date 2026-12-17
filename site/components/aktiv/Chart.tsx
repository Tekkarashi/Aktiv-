"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { history, type Market } from "@/lib/markets";

/**
 * The chance over time. Stepped like a scoreboard, not smoothed: every change is a real trade.
 * Draws itself in on mount, then the live price extends the line.
 */
export function Chart({ m, live }: { m: Market; live: number }) {
  const base = useMemo(() => history(m), [m]);
  const [pts, setPts] = useState(base);
  const last = useRef(live);
  useEffect(() => {
    if (live !== last.current) {
      last.current = live;
      setPts((p) => [...p.slice(1), live]);
    }
  }, [live]);

  const W = 720, H = 260, pad = 8;
  const x = (i: number) => pad + (i / (pts.length - 1)) * (W - pad * 2 - 40);
  // Scale to the data (with a little air), snapped to 10s, so a 12% market isn't a flat line on the floor.
  const lo = Math.max(0, Math.floor((Math.min(...pts) - 6) / 10) * 10);
  const hi = Math.min(100, Math.ceil((Math.max(...pts) + 6) / 10) * 10);
  const y = (v: number) => pad + (1 - (v - lo) / (hi - lo)) * (H - pad * 2);
  const step = hi - lo > 40 ? 20 : 10;
  const grid: number[] = [];
  for (let g = Math.ceil(lo / step) * step; g <= hi; g += step) if (g > lo && g < hi) grid.push(g);
  let d = `M${x(0)} ${y(pts[0])}`;
  for (let i = 1; i < pts.length; i++) d += ` H${x(i)} V${y(pts[i])}`;
  const area = `${d} V${y(lo)} H${x(0)} Z`;
  const lx = x(pts.length - 1), ly = y(pts[pts.length - 1]);

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label={`Chance of Yes over the last 60 trades, now ${live}%`}>
        {grid.map((g) => (
          <g key={g}>
            <line x1={pad} x2={W - 40} y1={y(g)} y2={y(g)} stroke="var(--color-chalk)" strokeOpacity=".08" />
            <text x={W - 30} y={y(g) + 4} className="fill-chalk/45 text-[12px] tnum">{g}%</text>
          </g>
        ))}
        <defs>
          <linearGradient id={`g-${m.id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--color-danfo)" stopOpacity=".22" />
            <stop offset="1" stopColor="var(--color-danfo)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#g-${m.id})`} />
        <path d={d} fill="none" stroke="var(--color-danfo)" strokeWidth="2.5" strokeLinejoin="round" pathLength={1}
          className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-[aktiv-draw_1.4s_var(--ease-out)_.1s_forwards]" />
        <circle cx={lx} cy={ly} r="12" fill="var(--color-danfo)" fillOpacity=".18" className="transition-all duration-700 ease-[var(--ease-out)]" />
        <circle cx={lx} cy={ly} r="5" fill="var(--color-danfo)" className="transition-all duration-700 ease-[var(--ease-out)]" />
      </svg>
    </figure>
  );
}
