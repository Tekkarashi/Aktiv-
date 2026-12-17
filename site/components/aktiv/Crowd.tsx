"use client";

import { useEffect, useRef } from "react";

export type CrowdPhase = "split" | "verdict" | "formed";

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; yes: boolean; r: number; alive: boolean };

/**
 * Every dot is 10 traders. Before settlement they gather on their side.
 * At the verdict the losing side falls away, and the winning side assembles the outcome word.
 */
export function Crowd({ yes, no, phase, word = "YES", className = "" }: { yes: number; no: number; phase: CrowdPhase; word?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, dots: Dot[] = [], wordTargets: [number, number][] = [];
    const yesC = getComputedStyle(c).getPropertyValue("--color-danfo").trim() || "#FFD21F";
    const noC = "rgba(244,242,234,.42)";
    // Before the result, both sides are the same white (filled vs ring tells them apart).
    // Only the winners take the brand yellow, and only once the source has spoken.
    const sideC = "rgba(244,242,234,.82)";

    function sampleWord() {
      const o = document.createElement("canvas");
      o.width = W; o.height = H;
      const g = o.getContext("2d")!;
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-tiktok").trim() || "sans-serif";
      g.font = `800 ${Math.min(H * 0.86, W * 0.5)}px ${fam}, sans-serif`;
      (g as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = "condensed";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(word, W / 2, H * 0.52);
      const data = g.getImageData(0, 0, W, H).data;
      // pick the grid step that gives about one target per winning dot, so the word reads solid
      const filled = (step: number) => {
        let n = 0;
        for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) n++;
        return n;
      };
      // estimate the step from a coarse count, then walk up until targets ≤ dots
      const start = Math.max(3, Math.floor(6 * Math.sqrt(filled(6) / Math.max(1, yes))) - 1);
      let pts: [number, number][] = [];
      for (let step = start; step < 60; step++) {
        pts = [];
        for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
        if (pts.length <= yes) break;
      }
      return pts.sort(() => Math.random() - 0.5);
    }

    function layout() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = c.clientWidth; H = c.clientHeight;
      if (W < 2 || H < 2) return; // hidden or mid-resize: nothing to draw into yet
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wordTargets = sampleWord();
      const n = yes + no;
      if (dots.length !== n) {
        dots = Array.from({ length: n }, (_, i) => ({
          x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0,
          yes: i < yes, r: W < 600 ? 2.4 : 3.4, alive: true,
        }));
      }
      assign();
    }

    function assign() {
      const ph = phaseRef.current;
      let wi = 0;
      for (const d of dots) {
        if (ph === "split" || !d.yes) {
          const cx = d.yes ? W * 0.3 : W * 0.72;
          const a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * Math.min(W, H) * (d.yes ? 0.3 : 0.2);
          d.tx = cx + Math.cos(a) * rr; d.ty = H * 0.5 + Math.sin(a) * rr * 0.8;
        } else {
          const t = wordTargets[wi++ % Math.max(1, wordTargets.length)] || [W / 2, H / 2];
          d.tx = t[0]; d.ty = t[1];
        }
      }
    }

    let lastPhase = phaseRef.current;
    function frame() {
      if (phaseRef.current !== lastPhase) { lastPhase = phaseRef.current; assign(); }
      const ph = phaseRef.current;
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        if (!d.yes && ph !== "split") {
          // the losing side falls away
          d.vy += 0.35; d.vx *= 0.98;
        } else {
          const k = ph === "split" ? 0.012 : 0.05;
          d.vx += (d.tx - d.x) * k + (ph === "split" ? (Math.random() - 0.5) * 0.6 : 0);
          d.vy += (d.ty - d.y) * k + (ph === "split" ? (Math.random() - 0.5) * 0.6 : 0);
          d.vx *= ph === "split" ? 0.86 : 0.78; d.vy *= ph === "split" ? 0.86 : 0.78;
        }
        d.x += d.vx; d.y += d.vy;
        if (d.y > H + 20) continue;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        if (d.yes) { ctx.fillStyle = phaseRef.current === "split" ? sideC : yesC; ctx.fill(); }
        else { ctx.lineWidth = 1.25; ctx.strokeStyle = noC; ctx.stroke(); }
      }
      raf = visible ? requestAnimationFrame(frame) : 0;
    }

    // Only animate while on screen: the loop costs main-thread time nobody sees otherwise.
    let visible = false, laidOut = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !laidOut) { laidOut = true; layout(); settleIfReduced(); }
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    function settleIfReduced() {
      if (!reduce) return;
      for (const d of dots) { d.x = d.tx; d.y = d.ty; if (!d.yes && phaseRef.current !== "split") d.y = H + 50; }
    }

    const ro = new ResizeObserver(() => { if (laidOut && c.clientWidth !== W) layout(); });
    ro.observe(c);
    document.fonts?.ready.then(() => { if (laidOut) { wordTargets = sampleWord(); assign(); } });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [yes, no, word]);

  return <canvas ref={ref} className={className} aria-hidden />;
}
