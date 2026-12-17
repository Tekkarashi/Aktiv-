import Link from "next/link";
import Image from "next/image";
import { Underline, Circle, Arrow, Cursor, Label, Reveal } from "@/components/process/Marks";
import { HeroCard, NumberDemo, LinesDemo, TicketDemo, CrowdDemo, ProductFrame } from "@/components/process/Demos";
import { decisions, findings, lighthouse } from "@/lib/process";
import { cabinet, switzer } from "./tk-fonts";
import { Lazy } from "@/components/process/Lazy";
import { BeforeAfter } from "@/components/process/BeforeAfter";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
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

      <CaseNav links={[["research", "Research"], ["audit", "Audit"], ["directions", "Directions"], ["round-2", "Round 2"], ["round-3", "Round 3"], ["system", "System"], ["decisions", "Decisions"]]} />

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

        {/* Round two */}
        <section id="round-2" className="scroll-mt-20 bg-qarar py-20 text-safaa">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 max-w-[900px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
                The UX held up. The look didn&apos;t, so I measured before redrawing.
              </h2>
              <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-safaa/80">
                After round one I sent my agents back with notes: keep the Danfo yellow, black and white but make it premium, change the font after research, add sign-in,
                and take the birthday with a wheel. Here is what the research found and what changed because of it.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {[
                ["42 sites, fonts read from the page", "Stripe uses Söhne, Wise uses Wise Sans, Robinhood uses Capsule Sans, Kalshi uses its own Kalshi Sans in three widths. Signal, Polymarket and Myriad all use Inter. The best money brands own a grotesk with more than one width; prediction markets don't."],
                ["1,081 families tested for ₦", "I asked Google Fonts for the U+20A6 glyph in every family. 272 draw a real naira sign. Geist, Manrope, DM Sans and Mona Sans don't, so they would fall back to another font mid-price."],
                ["The gap nobody fills", "Most market cards show only what the crowd thinks, not where reality is right now against the line the question draws. Signal's own hourly markets hide the price being predicted."],
              ].map(([h, b], i) => (
                <Reveal key={h} delay={i * 0.05}>
                  <div className="h-full rounded-3xl bg-white/[.06] p-6 ring-1 ring-white/10">
                    <h3 className="font-cabinet text-[21px] font-bold leading-tight">{h}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-safaa/75">{b}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <figure className="mt-10">
                <Image src="/process/round2/compare.jpg" alt="First screen at 1440 pixels: Signal, Polymarket, Kalshi and Aktiv! round two, side by side" width={1455} height={915} className="h-auto w-full rounded-2xl ring-1 ring-white/10" />
                <figcaption className="mt-3 text-[14px] text-safaa/70">
                  The same first screen, same width. Signal leads with a promo, Polymarket with perps, Kalshi with a sign-up wall. Aktiv! leads with one question, its chance, where reality is, and two prices.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* Round three */}
        <section id="round-3" className="scroll-mt-20 py-20">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 max-w-[900px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
                Clear wasn&apos;t enough. It had to look like the news, not a trading desk.
              </h2>
              <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-qarar/75">
                After round two I sent them back again: the hierarchy was right but the page was bare. No pictures, no icons, a dashboard feel, and Yes painted yellow
                as if we wanted people to pick it. So I told my agents to look past the usual products, at what Dribbble, Cosmos and Awwwards put in the spotlight.
              </p>
            </Reveal>
            <Reveal>
              <div className="mt-10">
                <BeforeAfter before="/process/round3/before.jpg" after="/process/round3/after.jpg" w={1600} h={1000}
                  beforeLabel="Round two" afterLabel="Round three" alt="Discover, first screen at 1440 pixels, round three" />
                <p className="mt-3 text-[14px] text-qarar/65">Drag across to compare the same first screen, round two against round three.</p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {[
                ["Every market gets a face", "The best Dribbble shot I found gives every market a flag, a logo or a face. Aktiv! now leads with a photo of the thing in question, plus a mark: the Bitcoin logo, the Nigerian flag, or both clubs in their colours."],
                ["Yes and No are equals", "A yellow Yes is a nudge, and a market must never nudge. Both sides share one neutral style everywhere, and your pick lights white either way. Yellow is the brand, the main action, the line and a settled result."],
                ["A front page, not a dashboard", "Discover opens on three stories that turn like a front page, photo first. Photos carry from the card into the market page, and phones get a tab bar with Markets, Search and Portfolio."],
              ].map(([h, b], i) => (
                <Reveal key={h} delay={i * 0.05}>
                  <div className="border-t-2 border-qarar pt-5">
                    <h3 className="font-cabinet text-[22px] font-bold leading-tight">{h}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-qarar/75">{b}</p>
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
            <Reveal>
              <figure className="mt-10">
                <Image src="/process/round3/references.jpg" alt="Twenty prediction-market and trading shots from Dribbble, studied for round three" width={2000} height={1200} className="h-auto w-full rounded-2xl ring-1 ring-qarar/10" />
                <figcaption className="mt-3 text-[14px] text-qarar/65">
                  Twenty prediction-market shots from Dribbble, plus searches on Cosmos and Awwwards. What the best ones share: a picture for every market, one big moment instead of equal boxes, and neutral sides.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <figure className="mt-10">
                <Image src="/process/round3/compare.jpg" alt="First screen at 1440 pixels: Aktiv! round three, Signal, Polymarket, Aktiv! round two, Kalshi and the Dribbble shot, side by side" width={2000} height={917} className="h-auto w-full rounded-2xl ring-1 ring-qarar/10" />
                <figcaption className="mt-3 text-[14px] text-qarar/65">
                  The same first screen at the same width, judged on looks this time, not only on hierarchy. Round three is the only one that opens on a picture of the story, with its chance, where reality stands and two equal prices all in one place.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
                <div>
                  <h3 className="font-cabinet text-[32px] font-extrabold leading-[1.04] tracking-[-0.02em]">Then I hunted for AI tells, in this page too.</h3>
                  <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-qarar/75">
                    The brief said nothing that looks AI-made, so I had my agents check both the product and this case study against the patterns that give generated work away.
                  </p>
                  <ul className="mt-5 space-y-3 text-[15px] leading-relaxed">
                    {[
                      ["A numbered label above every section", "Twelve of them on this page. All gone; the headlines carry the sections."],
                      ["Dashes as bullets, dots as separators", "Lists now lead with their words, or with an icon that means something: a check for what was fixed, an arrow for what comes next. Dots became commas."],
                      ["“Step 1 to Step 6”", "The verbs are the labels now: Research, Audit, Decide."],
                      ["The same three boxes, section after section", "Round three is laid out unlike round two."],
                      ["Stock photos that could be anywhere", "Swapped for Lagos where a good one exists: a tomato stall, the Lekki-Ikoyi bridge, Danfo traffic. One grade over all of them, so they read as one shoot."],
                      ["A market page that was a stack of panels", "Score and line now sit on the photo. Settlement is three steps, the share is drawn, and the latest calls move."],
                    ].map(([h, b]) => (
                      <li key={h} className="flex gap-3">
                        <Check aria-hidden size={18} weight="bold" className="mt-[3px] shrink-0 text-uns-deep" />
                        <span><b className="font-semibold">{h}.</b> <span className="text-qarar/75">{b}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <BeforeAfter before="/process/round3/grade-raw.jpg" after="/process/round3/grade-after.jpg" w={1600} h={1000}
                    beforeLabel="As shot" afterLabel="Night Danfo grade" alt="A Lagos tomato stall with the Night Danfo grade applied" />
                  <p className="mt-3 text-[14px] text-qarar/65">
                    The grade: blacks settle into the page colour, colour pulled back 12% so no photo out-shouts the yellow, highlights warmed toward
                    streetlight, one film grain for every camera. It runs once, offline, when the photos are prepared, so it costs nothing in the browser.
                  </p>
                </div>
              </div>
            </Reveal>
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

        {/* Decisions */}
        <section id="decisions" className={`${S} scroll-mt-20 py-20`}>
          <Reveal>
            <h2 className="mt-3 max-w-[860px] font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
              Each fix answers a finding.
            </h2>
          </Reveal>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_440px]">
            <Reveal>
              <div className="space-y-8">
                {[
                  ["1 + 2", "What you see is what you pay", "The ticket shows shares × average price, and what stays in your wallet. Every naira is accounted for. If your order moves the price by more than 5%, it says so in plain words before you buy."],
                  ["3", "Risk gets the same size as reward", "“Chance of yes 8%” sits next to “If you're right ₦…” at the same size. Under 15%, a long-shot note appears. Try it: this demo is the 8% inflation market."],
                  ["4 + 5", "One unit everywhere", "Buttons show the ₦ price of a share. The score shows the chance. No multipliers. Why Yes + No is ₦102 is explained on every market page, drawn as a share split between the two sides."],
                  ["6", "The payout before you type", "The ticket opens on ₦1,000 with ₦500 / ₦1,000 / ₦5,000 / ₦10,000 presets, so the outcome is visible on arrival."],
                  ["7", "The real number, and the rules, up front", "Next to the score: “Official rate now ₦1,462/$” and “Yes if below ₦1,450/$”. How it settles, the source and the time are spelled out as three steps on every market page."],
                ].map(([n, h, b]) => (
                  <div key={h} className="grid grid-cols-[64px_1fr] gap-4">
                    <span className="h-fit rounded-full bg-qarar px-2 py-1 text-center font-cabinet text-[13px] font-bold text-safaa">#{n}</span>
                    <div>
                      <h3 className="font-cabinet text-[24px] font-bold leading-tight">{h}</h3>
                      <p className="mt-1.5 text-[16px] leading-relaxed text-qarar/80">{b}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative">
                <Lazy minHeight={760}><TicketDemo /></Lazy>
                <Arrow className="pointer-events-none absolute -left-24 top-48 hidden h-16 w-28 -scale-x-100 xl:block" />
              </div>
            </Reveal>
          </div>

          <div className="mt-20 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
            <Reveal>
              <figure>
                <Image src="/process/audit/m-home.jpg" alt="Signal on a phone: a promo banner fills the first screen" width={375} height={812} className="mx-auto h-auto w-full max-w-[300px] rounded-[28px] ring-1 ring-qarar/15" />
                <figcaption className="mt-3 text-center text-[14px]">Signal: the first screen is a promo.</figcaption>
              </figure>
            </Reveal>
            <div className="text-center font-cabinet text-[22px] font-bold">#8 →</div>
            <Reveal delay={0.06}>
              <figure>
                <Image src="/process/aktiv/m-home.jpg" alt="Aktiv! on a phone: the biggest market with Yes and No buttons on the first screen" width={375} height={812} className="mx-auto h-auto w-full max-w-[300px] rounded-[28px] ring-1 ring-qarar/15" />
                <figcaption className="mt-3 text-center text-[14px]">Aktiv!: a market you can trade, on the first screen.</figcaption>
              </figure>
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
              The same test, run on both.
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
                  { k: "Page weight", s: 2747, a: parseFloat(a.weight), unit: " KB", lower: true },
                ]} />
              </table>
            </div>
            <p className="mt-3 text-[13px] text-qarar/70">
              Lighthouse 12, mobile preset, same machine. Signal: one run of signal.markets on 16 Dec 2026. Aktiv!: median of eight
              runs of the current production build on 17 Dec, served from this PC, so it skips the real network trip Signal makes (Lighthouse
              slows both down the same way, but a deployed run is the fairer test). Accessibility, best practices and SEO were 100, and axe finds nothing on seven pages.
              Each round cost some speed: Discover scored 59 in round two, 54 in round three and 51 with thirty markets, photos and takes. A speed
              pass brought it back to 55: cards off screen skip layout, and numbers paint as plain text until they first change. The closest row
              to Signal is still the time the page can&apos;t respond while scripts run (2.4 s against 3.4 s). The market page: Signal 29 / 96 / 79 / 100,
              Aktiv! 58 (median of five) / 100 / 100 / 100.
              Signal is a live product with real data, sign-in, analytics and a campaign running; Aktiv! is a prototype with demo data.
              So this shows what the design and front end allow, not a like-for-like race.
            </p>
          </Reveal>
        </section>

        {/* Decision log */}
        <section className="bg-white/45 py-20">
          <div className={S}>
            <Reveal>
              <h2 className="mt-3 font-cabinet text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[50px]">Every call, in order.</h2>
            </Reveal>
            <DecisionLog decisions={decisions} />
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
