"use client";

import { useEffect, useRef, useState } from "react";

/** Mounts an interactive demo only when it nears the viewport, so the page doesn't pay for it on load. */
export function Lazy({ children, minHeight }: { children: React.ReactNode; minHeight: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={on ? undefined : { minHeight }}>{on ? children : null}</div>;
}
