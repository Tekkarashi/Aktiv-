"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowsLeftRight } from "@phosphor-icons/react";

/**
 * Two images on one frame. Grab anywhere and drag to wipe between them (arrow keys work too).
 * Each time it scrolls into view it sweeps across by itself, until you grab it.
 * The frame also tips up out of the page in 3D as it arrives.
 */
export function BeforeAfter({ before, after, w, h, beforeLabel, afterLabel, alt }: {
  before: string; after: string; w: number; h: number; beforeLabel: string; afterLabel: string; alt: string;
}) {
  const [x, setX] = useState(50);
  const [drag, setDrag] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const inView = useInView(box, { amount: 0.55 });
  const reduce = useReducedMotion();

  // 3D arrival, scrubbed by scroll (and reversible)
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 1", "start 0.35"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const rotateX = useTransform(p, [0, 1], [32, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const y = useTransform(p, [0, 1], [80, 0]);

  // Sweep every time it comes into view, unless someone is holding it.
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(50, [50, 90, 10, 50], {
      duration: 2.4, delay: 0.25, ease: "easeInOut", times: [0, 0.32, 0.72, 1],
      onUpdate: (v: number) => { if (!held.current) setX(v); },
    });
    return () => c.stop();
  }, [inView, reduce]);

  const move = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setX(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className="[perspective:1600px]">
      <motion.div
        ref={box}
        style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }}
        className={`relative select-none overflow-hidden rounded-2xl ring-1 ring-qarar/10 [touch-action:pan-y] ${drag ? "cursor-grabbing" : "cursor-grab"}`}
        onPointerDown={(e) => {
          held.current = true; setDrag(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e.clientX);
        }}
        onPointerMove={(e) => { if (held.current) move(e.clientX); }}
        onPointerUp={(e) => { held.current = false; setDrag(false); e.currentTarget.releasePointerCapture(e.pointerId); }}
        onPointerCancel={() => { held.current = false; setDrag(false); }}
        onDragStart={(e) => e.preventDefault()}
      >
        <Image src={after} alt={alt} width={w} height={h} draggable={false} className="pointer-events-none block h-auto w-full" sizes="(min-width:1280px) 1216px, 100vw" />
        <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} aria-hidden>
          <Image src={before} alt="" width={w} height={h} draggable={false} className="block h-auto w-full" sizes="(min-width:1280px) 1216px, 100vw" />
        </div>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-qarar/80 px-3 py-1.5 text-[12.5px] font-semibold text-safaa">{beforeLabel}</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-uns px-3 py-1.5 text-[12.5px] font-semibold text-qarar">{afterLabel}</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-safaa shadow-[0_0_0_1px_rgb(0_0_0/.2)]" style={{ left: `${x}%` }} aria-hidden>
          <span className={`absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-safaa text-qarar shadow-lg transition-transform duration-200 ${drag ? "scale-110" : ""}`}>
            <ArrowsLeftRight size={20} weight="bold" />
          </span>
        </div>
        <input
          type="range" min={0} max={100} value={Math.round(x)}
          onChange={(e) => { held.current = true; setX(Number(e.target.value)); }}
          onBlur={() => { held.current = false; }}
          aria-label={`Wipe between ${beforeLabel} and ${afterLabel}`}
          className="peer sr-only"
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-4 ring-inset ring-uns peer-focus-visible:opacity-100" />
      </motion.div>
    </div>
  );
}
