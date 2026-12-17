"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useAktiv } from "@/lib/store";
import { getMarket } from "@/lib/markets";
import { Wordmark } from "@/components/aktiv/Chrome";
import { Pct } from "@/components/aktiv/Num";
import { Line } from "@/components/aktiv/Line";
import Image from "next/image";
import { danfoPhoto } from "@/lib/media";
import { Mark } from "@/components/aktiv/Visual";
import { DateWheel, MONTHS, ageOn } from "@/components/aktiv/Wheel";

type Step = "start" | "busha" | "email" | "details";
const ease = [0.23, 1, 0.32, 1] as const;

/**
 * Signing in, the round-2 way.
 * The best date picker is no date picker: Busha has already verified who you are, so
 * "Continue with Busha" carries your name and date of birth across and you just confirm.
 * Only the email route asks for a birthday, and it asks with a wheel, not three text boxes.
 */
export default function SignIn() {
  const router = useRouter();
  const { signIn, prices } = useAktiv();
  const [step, setStep] = useState<Step>("start");
  const [dir, setDir] = useState(1);
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState({ day: 15, month: 6, year: 1998 });
  const [typed, setTyped] = useState(false);
  const age = ageOn(dob);
  const go = (s: Step, d = 1) => { setDir(d); setStep(s); };
  const finish = (u: { name: string; via: "busha" | "email" }) => {
    signIn(u);
    const next = new URLSearchParams(window.location.search).get("next");
    router.push(next && next.startsWith("/app") ? next : "/app");
  };
  const lead = getMarket("naira-1450")!;

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_minmax(480px,560px)]">
      {/* The bus: a wet Lagos street of Danfos, and a yellow ticket for what you're signing in to call */}
      <aside className="relative isolate hidden flex-col justify-between overflow-hidden p-10 lg:flex">
        <Image src={danfoPhoto.img} alt={danfoPhoto.alt} fill priority sizes="(min-width:1024px) 60vw, 0px" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_10_9/.55)_0%,rgb(10_10_9/.1)_35%,rgb(10_10_9/.75)_100%)]" />
        <Link href="/app" className="press self-start text-[34px]" aria-label="Aktiv! markets"><Wordmark /></Link>
        <div className="on-yellow max-w-[520px] rounded-[28px] bg-danfo p-7 text-ink shadow-[0_30px_80px_rgb(0_0_0/.5)]">
          <div className="flex items-center gap-3">
            <Mark id={lead.id} size={36} />
            <p className="text-[14px] text-ink/70">{lead.category}, closes {lead.closesShort}</p>
          </div>
          <p className="mt-3 text-[28px] font-semibold leading-[1.08] tracking-[-0.025em] text-balance">{lead.question}</p>
          <div className="mt-5 flex items-end gap-3">
            <Pct value={prices[lead.id]} className="score text-[120px]" />
            <span className="pb-3 text-[16px] font-medium leading-tight">chance<br />of yes</span>
          </div>
          <div className="mt-5"><Line id={lead.id} tone="yellow" size="page" /></div>
          <p className="mt-5 text-[14px] text-ink/70">Every share pays ₦100 if you&apos;re right.</p>
        </div>
      </aside>

      <div className="flex flex-col px-5 pb-10 pt-5 sm:px-10">
        {/* Phones: the same street, as a strip */}
        <div className="relative -mx-5 -mt-5 mb-4 h-40 overflow-hidden sm:-mx-10 lg:hidden">
          <Image src={danfoPhoto.img} alt="" fill priority sizes="100vw" className="object-cover object-[50%_60%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_10_9/.3),#0A0A09)]" />
        </div>
        <div className="flex items-center justify-between">
          <Link href="/app" className="press text-[28px] lg:invisible" aria-label="Aktiv! markets"><Wordmark /></Link>
          <Link href="/app" className="press mute inline-flex h-10 items-center rounded-full px-3 text-[14px] hover:text-chalk">Just browsing</Link>
        </div>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: 24 * dir, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -16 * dir, filter: "blur(4px)", transition: { duration: 0.14 } }}
              transition={{ duration: 0.32, ease }}
            >
              {step === "start" && (
                <>
                  <h1 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.035em]">Sign in to call it</h1>
                  <p className="mute mt-2 text-[16px] leading-snug">New here? The same buttons make your account. You need to be 18 or older.</p>
                  <button onClick={() => go("busha")} className="press on-yellow mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45]">
                    Continue with Busha
                  </button>
                  <p className="faint mt-2 text-center text-[13px]">Fastest. Your verified details come with you.</p>
                  <div className="my-6 flex items-center gap-3 text-[13px]"><span className="h-px flex-1 bg-white/10" /><span className="faint">or</span><span className="h-px flex-1 bg-white/10" /></div>
                  <button onClick={() => go("email")} className="press flex h-14 w-full items-center justify-center rounded-2xl bg-raised text-[16px] font-semibold hover:bg-lift">
                    Use email or phone
                  </button>
                </>
              )}

              {step === "busha" && (
                <>
                  <Back onClick={() => go("start", -1)} />
                  <h1 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em]">Busha will share this with Aktiv!</h1>
                  <ul className="card mt-6 divide-y divide-white/[.06] text-[15px]">
                    <Share k="Name" v="Tolu Adeyemi" />
                    <Share k="Date of birth" v="Verified, 18+" check />
                    <Share k="Naira wallet" v="To fund your calls" />
                  </ul>
                  <p className="faint mt-3 text-[13px] leading-snug">Demo: no real Busha account is used, and nothing leaves this browser.</p>
                  <button onClick={() => finish({ name: "Tolu", via: "busha" })} className="press on-yellow mt-6 flex h-14 w-full items-center justify-center rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45]">
                    Allow and continue
                  </button>
                </>
              )}

              {step === "email" && (
                <form onSubmit={(e) => { e.preventDefault(); if (contact.trim()) go("details"); }}>
                  <Back onClick={() => go("start", -1)} />
                  <h1 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em]">Your email or phone</h1>
                  <label htmlFor="contact" className="mute mt-6 block text-[14px]">We&apos;ll send a code to it</label>
                  <input id="contact" value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="email" inputMode="email"
                    placeholder="you@example.com or 0803 000 0000"
                    className="mt-2 h-14 w-full field rounded-2xl px-4 text-[17px]" />
                  <button disabled={!contact.trim()} className="press on-yellow mt-4 flex h-14 w-full items-center justify-center rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45] disabled:bg-raised disabled:text-chalk/45">
                    Continue
                  </button>
                </form>
              )}

              {step === "details" && (
                <form onSubmit={(e) => { e.preventDefault(); if (name.trim() && age >= 18) finish({ name: name.trim(), via: "email" }); }}>
                  <Back onClick={() => go("email", -1)} />
                  <h1 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em]">A little about you</h1>
                  <label htmlFor="name" className="mute mt-6 block text-[14px]">First name</label>
                  <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name"
                    className="mt-2 h-14 w-full field rounded-2xl px-4 text-[17px]" />

                  <div className="mt-5 flex items-baseline justify-between">
                    <span id="dob-l" className="mute text-[14px]">Date of birth</span>
                    <button type="button" onClick={() => setTyped((t) => !t)} className="text-[13px] text-danfo underline-offset-4 hover:underline">
                      {typed ? "Use the wheel" : "Type it instead"}
                    </button>
                  </div>
                  <div className="mt-2" aria-labelledby="dob-l">
                    {typed ? (
                      <div className="grid grid-cols-[1fr_1fr_1.4fr] gap-2">
                        {([["Day", "day", "bday-day"], ["Month", "month", "bday-month"], ["Year", "year", "bday-year"]] as const).map(([l, k, ac]) => (
                          <label key={k} className="block">
                            <span className="faint text-[12.5px]">{l}</span>
                            <input inputMode="numeric" autoComplete={ac} value={dob[k]} onChange={(e) => setDob({ ...dob, [k]: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                              className="mt-1 h-12 w-full field rounded-xl px-3 text-[17px] tnum" />
                          </label>
                        ))}
                      </div>
                    ) : (
                      <DateWheel value={dob} onChange={setDob} />
                    )}
                  </div>
                  <p className={`mt-2 text-[14px] ${age < 18 ? "text-loss" : "mute"}`} role="status">
                    {age < 18 ? `That makes you ${Math.max(0, age)}. Aktiv! is for people 18 and over.` : `${dob.day} ${MONTHS[dob.month - 1]} ${dob.year}. You're ${age}.`}
                  </p>
                  <button disabled={!name.trim() || age < 18} className="press on-yellow mt-5 flex h-14 w-full items-center justify-center rounded-2xl bg-danfo text-[16px] font-semibold text-ink hover:bg-[#ffda45] disabled:bg-raised disabled:text-chalk/45">
                    Create account
                  </button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="faint text-center text-[12.5px]">Demo. No real money moves. 18+ only.</p>
      </div>
    </div>
  );
}

function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="press mute inline-flex h-10 items-center gap-2 text-[14px] hover:text-chalk">
      <span aria-hidden>←</span> Back
    </button>
  );
}

function Share({ k, v, check }: { k: string; v: string; check?: boolean }) {
  return (
    <li className="flex items-center justify-between gap-4 px-5 py-4">
      <span className="mute">{k}</span>
      <span className="inline-flex items-center gap-2 font-medium">
        {check && <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-danfo text-[11px] font-bold text-ink">✓</span>}
        {v}
      </span>
    </li>
  );
}
