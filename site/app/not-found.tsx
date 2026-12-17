import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found · Aktiv!" };

// A wrong link still lands somewhere useful: the product and the case study are one tap away.
export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-night px-6 text-center font-sans text-chalk">
      <p className="score text-[96px] text-danfo">404</p>
      <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em]">This page isn't here.</h1>
      <p className="mute mt-2 max-w-[420px] text-[15px] leading-relaxed">The link may be old or mistyped. The markets and the case study are still where they were.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/app" className="press inline-flex h-12 items-center rounded-full bg-danfo px-6 text-[15px] font-semibold text-ink">Open the markets</Link>
        <Link href="/" className="press inline-flex h-12 items-center rounded-full bg-raised px-6 text-[15px] font-semibold hover:bg-lift">Read the case study</Link>
      </div>
    </main>
  );
}
