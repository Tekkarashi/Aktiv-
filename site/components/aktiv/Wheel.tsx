"use client";

import { useCallback, useEffect, useRef } from "react";

const ITEM = 44; // px per row
const VISIBLE = 5;

/**
 * One column of an iOS-style wheel: native scroll with snap (so flicks, momentum and
 * trackpads all feel right), rows tilt away from the centre like a drum.
 * Keyboard: it's a spinbutton, so arrow keys, Page Up/Down, Home and End work.
 */
export function WheelColumn({
  items, value, onChange, label, disabled, width = "1fr",
}: {
  items: { v: number; label: string }[];
  value: number;
  onChange: (v: number) => void;
  label: string;
  disabled?: (v: number) => boolean;
  width?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const idx = Math.max(0, items.findIndex((i) => i.v === value));
  const settleTimer = useRef<number>(0);
  const raf = useRef(0);

  const paint = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const center = el.scrollTop / ITEM;
    rows.current.forEach((r, i) => {
      if (!r) return;
      const d = i - center;
      const a = Math.max(-1, Math.min(1, d / 2.6));
      r.style.transform = `rotateX(${-a * 62}deg) translateZ(0)`;
      r.style.opacity = String(1 - Math.min(0.8, Math.abs(d) * 0.28));
    });
  }, []);

  // Place the wheel on the current value (and when it changes from outside).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Math.round(el.scrollTop / ITEM) !== idx) el.scrollTo({ top: idx * ITEM, behavior: el.dataset.ready ? "smooth" : "auto" });
    el.dataset.ready = "1";
    paint();
  }, [idx, paint]);

  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(paint);
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const el = ref.current!;
      const i = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / ITEM)));
      if (items[i].v !== value) onChange(items[i].v);
    }, 90);
  };

  const step = (n: number) => {
    const i = Math.max(0, Math.min(items.length - 1, idx + n));
    onChange(items[i].v);
  };

  return (
    <div
      ref={ref}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuenow={value}
      aria-valuetext={items[idx]?.label}
      aria-valuemin={items[0]?.v}
      aria-valuemax={items[items.length - 1]?.v}
      onScroll={onScroll}
      onKeyDown={(e) => {
        const k: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5, Home: -1e4, End: 1e4 };
        if (k[e.key] !== undefined) { e.preventDefault(); step(k[e.key]); }
      }}
      data-lenis-prevent
      className="relative snap-y snap-mandatory overflow-y-scroll overscroll-contain rounded-xl [scrollbar-width:none] [perspective:600px] focus-visible:outline-offset-[-2px] [&::-webkit-scrollbar]:hidden"
      style={{ height: ITEM * VISIBLE, width, paddingBlock: ITEM * 2, maskImage: "linear-gradient(transparent, #000 30%, #000 70%, transparent)" }}
    >
      {items.map((it, i) => {
        const off = disabled?.(it.v);
        return (
          <div
            key={it.v}
            ref={(n) => { rows.current[i] = n; }}
            onClick={() => onChange(it.v)}
            className={`flex snap-center items-center justify-center text-[20px] font-medium tnum [backface-visibility:hidden] ${off ? "text-chalk/25 line-through decoration-1" : ""}`}
            style={{ height: ITEM }}
          >
            {it.label}
          </div>
        );
      })}
    </div>
  );
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function ageOn(d: { day: number; month: number; year: number }, today = new Date()) {
  let a = today.getFullYear() - d.year;
  if (today.getMonth() + 1 < d.month || (today.getMonth() + 1 === d.month && today.getDate() < d.day)) a--;
  return a;
}

/** Day, month and year wheels behind one selection band. */
export function DateWheel({ value, onChange }: { value: { day: number; month: number; year: number }; onChange: (v: { day: number; month: number; year: number }) => void }) {
  const thisYear = new Date().getFullYear();
  const days = new Date(value.year, value.month, 0).getDate();
  const set = (p: Partial<typeof value>) => {
    const n = { ...value, ...p };
    const max = new Date(n.year, n.month, 0).getDate();
    onChange({ ...n, day: Math.min(n.day, max) });
  };
  const under18 = (y: number) => thisYear - y < 18;
  return (
    <div className="relative grid grid-cols-[0.8fr_1.6fr_1fr] gap-1 rounded-2xl bg-raised px-2" aria-label="Date of birth" role="group">
      <div aria-hidden className="pointer-events-none absolute inset-x-2 top-1/2 h-11 -translate-y-1/2 rounded-xl bg-white/[.07]" />
      <WheelColumn label="Day" value={value.day} onChange={(day) => set({ day })} items={Array.from({ length: days }, (_, i) => ({ v: i + 1, label: String(i + 1) }))} />
      <WheelColumn label="Month" value={value.month} onChange={(month) => set({ month })} items={MONTHS.map((m, i) => ({ v: i + 1, label: m }))} />
      <WheelColumn label="Year" value={value.year} onChange={(year) => set({ year })} disabled={under18} items={Array.from({ length: thisYear - 1930 + 1 }, (_, i) => ({ v: 1930 + i, label: String(1930 + i) }))} />
    </div>
  );
}

export { MONTHS };
