import Link from "next/link";
import { Underline, Circle, Cursor, Label, Reveal } from "@/components/process/Marks";
import { HeroCard, NumberDemo, LinesDemo, CrowdDemo, ProductFrame } from "@/components/process/Demos";
import { decisions, findings, keyCalls, lighthouse } from "@/lib/process";
import { cabinet, switzer } from "./tk-fonts";
import { Lazy } from "@/components/process/Lazy";
import { BeforeAfter } from "@/components/process/BeforeAfter";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { AuditPinned, CaseNav, Deck, DecisionLog, DirectionsPick, FloatChips, Magnetic, MeasuredRows, PhotoRing, ScrollAway, Tilt } from "@/components/process/Motion";

/** Splits a line into words that rise out of a mask one after another (CSS only, see .rise in globals). */
function rise(text: string, start: number) {
  return text.split(" ").map((w, k, all) => (
    <span key={k}>
      <span className="rise-m"><span className="rise" style={{ "--i": start + k } as React.CSSProperties}>{w}</span></span>
      {k < all.length - 1 ? " " : ""}
    </span>
  ));
}

const S = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

// Real pixel sizes of the reference screenshots, so the images keep their aspect ratio.
const dims: Record<string, [number, number]> = {
  "signal-home": [800, 609],
  "polymarket-home": [560, 426],
  "kalshi-home": [560, 420],
  "robinhood-predictions": [480, 428],
};

export default function Process() {
  const a = lighthouse.aktiv;
  const sg = lighthouse.signal;

  return (
    <div className={`tk ${cabinet.variable} ${switzer.variable} grain min-h-dvh bg-safaa font-switzer text-qarar`}>
      {/* Intro: once per visit, pure CSS so it never waits on JavaScript */}
      <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('tk-intro'))document.documentElement.classList.add('tk-seen');sessionStorage.setItem('tk-intro','1')}catch(e){}" }} />
      <div className="tk-intro" aria-hidden>
        <span className="tk-intro-word font-cabinet">Aktiv<span className="tk-intro-bang">!</span></span>
      </div>

      <CaseNav links={[["research", "Research"], ["audit", "Audit"], ["directions", "Directions"], ["rounds", "Rounds"], ["system", "System"], ["decisions", "Decisions"]]} />

      <main>
        {/* Hero */}
        {/* Text centred on top, the live product as a wide stage underneath */}
        <section className={`${S} pb-20 pt-10 lg:pt-16`}>
          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <Label className="text-balance text-uns-deep">Design engineer take-home for Busha, 16 Dec 2026</Label>
            <h1 className="mt-5 font-cabinet text-[44px] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-[64px] lg:text-[76px]">
              {rise("Aktiv! is a prediction market for people who", 0)}{" "}
              <span className="rise-m"><span className="rise relative inline-block whitespace-nowrap" style={{ "--i": 8 } as React.CSSProperties}>
                call it
                <Underline className="absolute -bottom-2 left-0 h-[14px] w-full" delay={1.55} />
              </span></span>{" "}
              {rise("before the headline.", 9)}
            </h1>
            <p className="late mt-7 max-w-[620px] text-pretty text-[18px] leading-relaxed text-qarar/80">
              Designed in a day, and built by directing my AI agents. This page is the process behind it: the research, an audit of Signal by
              Busha, three directions, the design system, and every decision with its reason. The product is live, so
              try it as you read.
            </p>
            <div className="late mt-8 flex flex-wrap justify-center gap-3 [animation-delay:1.45s]">
              <Magnetic>
                <Link href="/app" className="inline-flex min-h-12 items-center rounded-full bg-qarar px-6 font-semibold text-safaa transition-colors hover:bg-uns hover:text-qarar">
                  Try the product
                </Link>
              </Magnetic>
              <a href="#decisions" className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold ring-1 ring-qarar/25 transition-colors hover:text-uns-deep hover:ring-uns">
                Skip to the decisions
              </a>
            </div>
            <p className="mt-6 text-[14px] text-qarar/70">By Abdul Rasheed Brimah (Tekkarashi), product and brand designer.</p>
          </div>
          <ScrollAway className="mx-auto mt-14 max-w-[1080px] lg:mt-16">
            <div className="late [animation-delay:1.2s]">
              <Tilt className="relative" deg={0.45}>
                <HeroCard />
                <FloatChips />
              </Tilt>
            </div>
          </ScrollAway>
        </section>


        {/* The short version: for a reader who stops here */}
        <section id="short" className={`${S} scroll-mt-24 pb-20`}>
          <Reveal>
            <h2 className="font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">The short version.</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <Reveal className="h-full">
              <div className="h-full rounded-3xl bg-white/50 p-6 ring-1 ring-qarar/10">
                <h3 className="font-cabinet text-[22px] font-bold">The problem</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-qarar/80">
                  Signal, Busha&apos;s prediction market, works. But I found ten places where it costs people money or clarity. The worst three:
                  the price on the button isn&apos;t the price you pay, ₦86 of every ₦1,000 goes unexplained, and long shots are sold harder than their odds.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.05} className="h-full">
              <div className="h-full rounded-3xl bg-qarar p-6 text-safaa">
                <h3 className="font-cabinet text-[22px] font-bold">Three calls that answer it</h3>
                <ul className="mt-2 space-y-2.5 text-[15.5px] leading-relaxed text-safaa/85">
                  <li><b className="text-safaa">Every naira has a row.</b> What your shares cost, what stays in your wallet, and what selling straight back returns.</li>
                  <li><b className="text-safaa">Yes and No are equals.</b> A coloured side is a nudge, so neither side is ever coloured.</li>
                  <li><b className="text-safaa">The Line.</b> Every market shows where reality is now against the line the question draws, not just what the crowd thinks.</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="flex h-full flex-col rounded-3xl bg-white/50 p-6 ring-1 ring-qarar/10">
                <h3 className="font-cabinet text-[22px] font-bold">What the design decides</h3>
                <div className="mt-3 flex items-end gap-3">
                  <span className="font-cabinet text-[44px] font-extrabold leading-none tabular-nums">{a.accessibility}</span>
                  <span className="pb-1 text-[14px] leading-tight text-qarar/75">accessibility<br />Signal {sg.accessibility}</span>
                </div>
                <p className="mt-2 text-[14px] leading-snug text-qarar/80">Contrast, labels and tap sizes are design choices, so this is the fair comparison.</p>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 border-t border-qarar/10 pt-3">
                  {[
                    ["Speed score", `${a.performance}`, `${sg.performance}`],
                    ["First big paint", a.lcp, sg.lcp],
                  ].map(([k, v, s]) => (
                    <div key={k}>
                      <dt className="text-[13px] text-qarar/70">{k}</dt>
                      <dd className="font-cabinet text-[24px] font-extrabold leading-none tabular-nums">{v}</dd>
                      <dd className="mt-1 text-[13px] text-qarar/70">Signal {s}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-auto pt-4 text-[13px] leading-snug text-qarar/70">
                  Both live, same test, same connection. Signal also runs marketing and analytics tools a prototype doesn&apos;t, so read speed as what a prototype allows, not a win.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#audit" className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold ring-1 ring-qarar/25 transition-colors hover:text-uns-deep hover:ring-uns">
                Read the audit
              </a>
              <a href="https://github.com/Tekkarashi/Aktiv-" className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold ring-1 ring-qarar/25 transition-colors hover:text-uns-deep hover:ring-uns">
                The code on GitHub <ArrowUpRight aria-hidden size={16} weight="bold" />
              </a>
            </div>
          </Reveal>
        </section>

        {/* Brief */}
        <section className="bg-qarar py-20 text-safaa">
          <div className={`${S} grid gap-10 lg:grid-cols-[1fr_1.2fr]`}>
            <Reveal>
              <h2 className="mt-3 font-cabinet text-[40px] font-extrabold leading-none tracking-[-0.03em] sm:text-[52px]">What Michael asked for</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <blockquote className="border-l-2 border-uns pl-5 text-[20px] leading-relaxed">
                Design a prediction market with a few pages, and send a link with the design, the decisions and the whole
                process. Not pictures and text. Nothing generic, nothing that looks AI-made.
              </blockquote>
              <p className="mt-6 text-[16px] leading-relaxed text-safaa/80">How I read it:</p>
              <ul className="mt-3 space-y-3 text-[16px] leading-relaxed text-safaa/90">
                <li><span><b>It has to work.</b> Live prices, a real trade ticket, a portfolio, a settlement. Not static screens.</span></li>
                <li><span><b>It has to be argued.</b> Each choice traces back to research, a measured gap or a stated preference, and every one is logged.</span></li>
                <li><span><b>It has to be ours.</b> Busha already runs Signal, so the bar is beating what exists, not matching it.</span></li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* How I work */}
        <section className={`${S} py-20`}>
          <Reveal>
            <h2 className="mt-3 max-w-[760px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
              I make the calls. AI agents do the typing, and I check every screen.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[720px] text-[17px] leading-relaxed text-qarar/80">
              I design by directing AI agents (Claude Code). I set the brief and the bar; my agents research, build and measure, and I check every screen.
              The research ran in a browser pane I watched, so I could steer it. Nothing was built until I picked a direction from styleframes,
              and every decision is logged at the bottom of this page: mine, and the ones my agents made on my brief.
            </p>
          </Reveal>
          <ol className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ["Research", "Busha, Signal, Polymarket, Kalshi, Robinhood"],
              ["Audit", "Signal, measured: Lighthouse, flows, copy"],
              ["Directions", "Three styleframes, same content"],
              ["Decide", "I pick, with the audit as the test"],
              ["Build", "Tokens first, then the pages"],
              ["Measure", "The same audit on Aktiv!"],
            ].map(([h, b], i) => (
              <Reveal as="li" key={h} delay={i * 0.05} className="h-full rounded-2xl bg-white/50 p-4 ring-1 ring-qarar/10">
                  <h3 className="font-cabinet text-[22px] font-bold">{h}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-qarar/75">{b}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Research */}
        <section id="research" className={`${S} scroll-mt-20 py-16`}>
          <Reveal>
            <h2 className="mt-3 max-w-[820px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
              The whole category looks like a trading terminal.
            </h2>
          </Reveal>
          <Deck items={[
            ["signal-home", "Signal by Busha", "Dark, pink. ₦0 to ₦100 shares, the price is the chance. Licensed by the Lagos State Lottery and Gaming Authority."],
            ["polymarket-home", "Polymarket", "Dark, card grid, multi-line probability charts."],
            ["kalshi-home", "Kalshi", "Dark, card grid, green accents, carousel up top."],
            ["robinhood-predictions", "Robinhood", "The outlier: the featured market is a giant typographic score."],
          ].map(([f, title, body]) => ({ src: `/process/refs/${f}.jpg`, w: dims[f][0], h: dims[f][1], title, body }))} />
          <Reveal>
            <div className="mt-10 grid gap-4 rounded-3xl bg-white/50 p-6 ring-1 ring-qarar/10 sm:grid-cols-3">
              <div><Label className="text-uns-deep">What I took from Busha</Label><p className="mt-2 text-[15px] leading-relaxed">busha.io is built on GSAP, Lenis and Lottie. Motion is part of the brand, so a static prototype would miss the bar.</p></div>
              <div><Label className="text-uns-deep">From Signal&apos;s own guide</Label><p className="mt-2 text-[15px] leading-relaxed">&ldquo;Read the rules first.&rdquo; A ₦500 minimum deposit. Markets framed as news that arrives early, not betting.</p></div>
              <div><Label className="text-uns-deep">The opening</Label><p className="mt-2 text-[15px] leading-relaxed">Robinhood shows the odds as a score. In Lagos, the loudest scoreboard is a yellow danfo bus.</p></div>
            </div>
          </Reveal>
        </section>

        {/* Audit */}
        <section id="audit" className="scroll-mt-20 bg-qarar py-20 text-safaa">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 max-w-[860px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
                Signal works. Here&apos;s where it costs people money or clarity, and what Aktiv! does about each.
              </h2>
            </Reveal>
            <AuditPinned findings={findings} />
            <p className="mt-4 text-[13px] text-safaa/70">H can cost someone money or trust. M slows people down or confuses them. Checked on 16 Dec 2026 and again on 17 Dec, logged out, on a phone-sized screen; the second check corrected finding 7. Lighthouse 12, single lab runs.</p>
            <Reveal>
              <p className="mt-10 max-w-[760px] text-[16px] leading-relaxed text-safaa/85">
                What Signal does well, and Aktiv! keeps: rules that name the exact data source, login with the Busha
                account (no second KYC), and a short trade sheet.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Directions */}
        <section id="directions" className={`${S} scroll-mt-20 py-20`}>
          <Reveal>
            <h2 className="mt-3 max-w-[820px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
              Three directions, one market, the same numbers.
            </h2>
            <p className="mt-4 max-w-[680px] text-[17px] leading-relaxed text-qarar/80">
              Each styleframe shows the same naira market with the same price and ticket, so the only thing being judged is the direction.
            </p>
          </Reveal>
          <DirectionsPick items={[
            { f: "a-security-print", h: "A. Security print", b: "Every share is a banknote that pays ₦100. A guilloché rosette fills to the chance.", v: "Premium and calm, but quiet for a product that lives on live sport and news." },
            { f: "b-danfo-scoreboard", h: "B. Danfo scoreboard", b: "Lagos bus yellow and black. The odds read like a live score on rolling digits.", v: "Picked. Nobody in the category looks like it, and a score makes price and chance one number." },
            { f: "c-the-crowd", h: "C. The crowd", b: "The chance shown as people: every dot is ₦10,000 of conviction.", v: "The best moment of the three, so I kept it for one place: settlement." },
          ]} />
        </section>

        {/* Rounds two and three, as one story */}
        <section id="rounds" className="scroll-mt-20 bg-qarar py-20 text-safaa">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 max-w-[900px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
                The UX held up. The look had to earn it, twice.
              </h2>
              <p className="mt-5 max-w-[700px] text-[17px] leading-relaxed text-safaa/80">
                After round one I sent my agents back to make it premium and to change the font, but only after research. After round two the hierarchy
                was right and the page was bare: no pictures, a dashboard feel, and Yes painted yellow as if we wanted people to pick it.
              </p>
            </Reveal>
            <Reveal>
              <div className="mt-10">
                <BeforeAfter before="/process/round3/before.jpg" after="/process/round3/after.jpg" w={1600} h={1000}
                  beforeLabel="Round two" afterLabel="Round three" alt="Discover, first screen at 1440 pixels, round three" />
                <p className="mt-3 text-[14px] text-safaa/70">Drag across to compare the same first screen, round two against round three.</p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["A font that draws the naira", "I had 42 money sites read for their fonts and 1,081 families tested for the ₦ sign; only 272 draw one. The best money brands own a grotesk in more than one width, so Aktiv! uses TikTok Sans: condensed for scores, normal for reading."],
                ["Yes and No are equals", "A yellow Yes is a nudge, and a market must never nudge. Both sides share one neutral style everywhere, and your pick lights white either way."],
                ["Every market gets a face", "After twenty Dribbble shots and searches on Cosmos and Awwwards, the pattern was clear: a picture for every market. Aktiv! leads with a photo of the thing in question, plus a flag, a logo or both clubs' colours."],
                ["A front page, not a dashboard", "Discover opens on three stories that turn like a front page. Photos carry from the card into the market page, and phones get a tab bar."],
                ["One grade over every photo", "Blacks settle into the page, colour pulled back so no photo out-shouts the yellow, one film grain for every camera. It runs once, offline, so it costs nothing in the browser."],
                ["Then a hunt for AI tells", "The brief said nothing AI-made, so I had the product and this page checked for the giveaways: numbered labels on every section, dashes as bullets, the same three boxes again and again. All gone."],
              ].map(([h, b], i) => (
                <Reveal key={h} delay={(i % 3) * 0.05}>
                  <div className="border-t-2 border-safaa/80 pt-5">
                    <h3 className="font-cabinet text-[22px] font-bold leading-tight">{h}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-safaa/75">{b}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <PhotoRing photos={[
              ["arsenal-mufc", "Arsenal v United"], ["naira-1450", "The naira at ₦1,450"], ["inflation-15", "Inflation under 15%"],
              ["detty-december", "Detty December"], ["fintech-100m", "A $100M fintech raise"], ["btc-6pm", "Bitcoin this hour"],
              ["petrol-1100", "Petrol over ₦1,100"], ["grammy-ng", "A Nigerian Grammy"], ["nye-rain", "Rain on New Year's Eve"],
              ["btc-120k", "Bitcoin at $120K"], ["danfo", "Sign-in"], ["naira-dec12", "Settled: the naira at ₦1,480"],
            ].map(([id, label]) => ({ src: `/img/m/${id}.jpg`, label }))} />
          </div>
        </section>

        {/* System */}
        <section id="system" className="scroll-mt-20 bg-white/45 py-20">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 max-w-[900px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
                Night Danfo: a black board, one yellow light, and the line.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                ["Night", "#0A0A09", "The page.", "bg-night"],
                ["Card", "#141412", "Every surface.", "bg-card"],
                ["Raised", "#1E1E1B", "Fields and quiet buttons.", "bg-raised"],
                ["Chalk", "#F4F2EA", "Type, and both Yes and No.", "bg-chalk"],
                ["Danfo", "#FFD21F", "The brand and its accents: the main action, the line, payouts, live markers, a settled result. Never a side.", "bg-danfo"],
                ["Loss", "#FF6B5E", "Risk warnings and losses only.", "bg-loss"],
              ].map(([n, hex, r, c], i) => (
                <Reveal key={n} delay={i * 0.04}>
                  <div className="h-full overflow-hidden rounded-2xl bg-safaa ring-1 ring-qarar/10">
                    <div className={`h-24 ${c} ${n === "Chalk" ? "border-b border-qarar/10" : ""}`} />
                    <div className="p-3">
                      <div className="font-cabinet text-[17px] font-bold">{n}</div>
                      <div className="text-[12px] tabular-nums text-qarar/70">{hex}</div>
                      <div className="mt-1 text-[13px] text-qarar/75">{r}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <Reveal>
                <ProductFrame className="h-full p-6">
                  <div className="flex items-end gap-6">
                    <span className="score text-[96px]">63<span className="text-[.46em]">%</span></span>
                    <span className="pb-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">Will Arsenal beat United?</span>
                  </div>
                  <p className="mute mt-4 text-[14px]">
                    <b className="text-chalk">TikTok Sans</b>, by Grilli Type with Contrast Foundry, open licence. One family, two jobs: its width axis squeezes to 76% for scores and opens to normal for reading. Tabular figures, a real ₦, weights 300 to 900.
                  </p>
                </ProductFrame>
              </Reveal>
              <Reveal delay={0.06}><Lazy minHeight={240}><NumberDemo /></Lazy></Reveal>
            </div>
            <Reveal>
              <h3 className="mt-14 font-cabinet text-[26px] font-bold">The Line, one instrument per kind of question</h3>
              <p className="mt-2 max-w-[700px] text-[15px] leading-relaxed text-qarar/80">
                Every instrument says itself in words: the track names its Yes and No zones, the line is one yellow tick, the dot is tagged "Now", and a bracket measures what is left. A count gets numbered steps, an hourly market gets the live price against the 5 PM line, a match gets the score. (Round 3: the first version hatched the Yes zone and drew the line as a double stripe. It didn't read at a glance, so it got words.)
              </p>
            </Reveal>
            <Reveal><div className="mt-6"><Lazy minHeight={360}><LinesDemo /></Lazy></div></Reveal>
            <Reveal>
              <div className="mt-6 rounded-3xl bg-safaa p-6 ring-1 ring-qarar/10">
                <h3 className="font-cabinet text-[22px] font-bold">Rules the components follow</h3>
                <ul className="mt-3 grid gap-x-8 gap-y-2.5 text-[15px] leading-snug text-qarar/85 md:grid-cols-2">
                  <li><b>Yes and No look the same until you pick.</b> A colour on one side is a nudge, and a market must not nudge. Yellow never marks a side.</li>
                  <li><b>Red only means risk:</b> price impact, long shots, losses.</li>
                  <li><b>Prices and balances spin</b> to their new values instead of jumping.</li>
                  <li><b>Questions and scores morph</b> from the card into the market page, so you never lose your place.</li>
                  <li><b>Presses scale to 97%.</b> Feedback motion (presses, toggles, pills) stays under 300 ms; only story moments run longer. Hover effects only on devices that hover.</li>
                  <li><b>Reduced motion is respected:</b> numbers swap, the crowd skips to the result.</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Motion */}
        <section className="bg-qarar py-20 text-safaa">
          <div className={`${S} grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]`}>
            <Reveal>
              <h2 className="mt-3 font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">Settlement is a moment, so it gets one.</h2>
              <ul className="mt-6 space-y-3 text-[16px] leading-relaxed text-safaa/85">
                <li><b className="text-safaa">Prices spin, never jump.</b> Every digit travels, so you feel how far a market moved.</li>
                <li><b className="text-safaa">Your trade stamps.</b> “You called it” lands on the ticket with a short spring. Buying something should feel like a decision.</li>
                <li><b className="text-safaa">The truth lands in order.</b> The source is read, then the verdict stamps on, then the losing crowd falls away, the winners spell the result, and only then does your payout roll in.</li>
                <li><b className="text-safaa">You never lose your place.</b> Tap a card and its question and score travel into the market page instead of the page cutting.</li>
                <li><b className="text-safaa">Nothing loops for decoration.</b> Round one had a scrolling ticker. It went. In the product, only live things move on their own: prices, the hourly line and the front page's turning stories. The playful loops live on this page, not in the product.</li>
              </ul>
              <Link href="/app/settled" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-safaa px-6 font-semibold text-qarar transition-colors hover:bg-uns">
                Watch the full resolution page ↗
              </Link>
            </Reveal>
            <Reveal delay={0.08}><Lazy minHeight={370}><CrowdDemo /></Lazy></Reveal>
          </div>
        </section>

        {/* Results */}
        <section className={`${S} py-20`}>
          <Reveal>
            <h2 className="mt-3 max-w-[820px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
              The same test, on both live sites.
            </h2>
          </Reveal>
          <Reveal>
            <div className="mt-8 overflow-x-auto rounded-3xl bg-white/50 ring-1 ring-qarar/10">
              <table className="w-full min-w-[640px] text-left text-[15px]">
                <caption className="sr-only">Lighthouse, mobile, home page</caption>
                <thead>
                  <tr className="border-b border-qarar/10">
                    <th scope="col" className="p-4 font-semibold">Lighthouse, mobile, home page (Aktiv!: Discover)</th>
                    <th scope="col" className="p-4 font-semibold">Signal</th>
                    <th scope="col" className="p-4 font-semibold">Aktiv!</th>
                  </tr>
                </thead>
                <MeasuredRows rows={[
                  { k: "Performance", s: sg.performance, a: a.performance, note: `range ${a.perfRange}` },
                  { k: "Accessibility", s: sg.accessibility, a: a.accessibility },
                  { k: "Best practices", s: sg.bestPractices, a: a.bestPractices },
                  { k: "SEO", s: sg.seo, a: a.seo },
                  { k: "Largest contentful paint", s: parseFloat(sg.lcp), a: parseFloat(a.lcp), unit: " s", dp: 1, lower: true },
                  { k: "Total blocking time", s: parseFloat(sg.tbt.replace(/,/g, "")), a: parseFloat(a.tbt.replace(/,/g, "")), unit: " ms", lower: true },
                  { k: "Page weight", s: parseFloat(sg.weight.replace(/,/g, "")), a: parseFloat(a.weight.replace(/,/g, "")), unit: " KB", lower: true },
                ]} />
              </table>
            </div>
            <p className="mt-3 text-[13px] text-qarar/70">
              Lighthouse 12, mobile preset, 17 Dec 2026. Both sites live, tested from the same PC on the same connection, five runs each; the
              table shows the medians (Aktiv! speed ranged {a.perfRange}, Signal {sg.perfRange}). Both servers answered in about 140 ms.
              What this doesn&apos;t settle: Signal is a live business. Its home page loads {sg.thirdParty} of marketing and analytics tools
              (Google Tag Manager, MoEngage, Clarity, Snapchat, X and YouTube), and they account for about {sg.thirdPartyBlocking} of its blocking
              time. Aktiv! has none. Its images, {sg.images} against {a.images}, are a front-end choice. Accessibility is the fairest row: it comes
              from design decisions, and axe also finds nothing on seven Aktiv! pages. So this shows what the design and front end allow, not a
              like-for-like race.
            </p>
          </Reveal>
        </section>

        {/* Decision log */}
        <section id="decisions" className="scroll-mt-20 bg-white/45 py-20">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">The calls that shaped it.</h2>
              <p className="mt-4 max-w-[680px] text-[17px] leading-relaxed text-qarar/80">
                Ten of my own calls, in order. Every decision is logged with its reason: mine, and the ones my agents made on my brief.
              </p>
            </Reveal>
            <DecisionLog decisions={decisions} keyCalls={keyCalls} />
            <Reveal>
              <div className="mt-12 grid gap-6 rounded-3xl bg-qarar p-6 text-safaa sm:p-8 md:grid-cols-2">
                <div>
                  <h3 className="font-cabinet text-[26px] font-bold">What I&apos;d do next</h3>
                  <p className="mt-2 text-[15px] text-safaa/80">With a week and a team.</p>
                </div>
                <ul className="space-y-2 text-[15px] leading-relaxed text-safaa/90">
                  <li className="flex gap-3"><ArrowRight aria-hidden size={16} weight="bold" className="mt-[5px] shrink-0 text-uns" /><span>Put the ticket in front of five Lagos traders and watch where they hesitate.</span></li>
                  <li className="flex gap-3"><ArrowRight aria-hidden size={16} weight="bold" className="mt-[5px] shrink-0 text-uns" /><span>Wire it to a real order book, so price impact comes from depth, not a model.</span></li>
                  <li className="flex gap-3"><ArrowRight aria-hidden size={16} weight="bold" className="mt-[5px] shrink-0 text-uns" /><span>Fund from the Busha wallet inside the ticket, so a short balance never ends the trade.</span></li>
                  <li className="flex gap-3"><ArrowRight aria-hidden size={16} weight="bold" className="mt-[5px] shrink-0 text-uns" /><span>Feed the Line from live sources (CBN, exchanges, match data) so reality updates as fast as the price.</span></li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={`${S} flex flex-col gap-4 py-12 sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <div className="font-cabinet text-[22px] font-extrabold uppercase text-uns-deep">Tekkarashi</div>
          <p className="text-[14px] text-qarar/75">Abdul Rasheed Brimah, product and brand designer in Lagos</p>
        </div>
        <div className="flex flex-wrap gap-2 text-[14px]">
          <a href="https://tekkas-portfolio.vercel.app" className="inline-flex min-h-11 items-center rounded-full px-4 ring-1 ring-qarar/20 hover:text-uns-deep hover:ring-uns">Portfolio</a>
          <a href="https://www.linkedin.com/in/abdul-rasheed-brimah/" className="inline-flex min-h-11 items-center rounded-full px-4 ring-1 ring-qarar/20 hover:text-uns-deep hover:ring-uns">LinkedIn</a>
          <a href="mailto:tekkadstudio@gmail.com" className="inline-flex min-h-11 items-center rounded-full bg-qarar px-4 text-safaa hover:bg-uns hover:text-qarar">tekkadstudio@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}
