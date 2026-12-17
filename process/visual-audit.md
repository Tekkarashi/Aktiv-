# Visual audit: Aktiv! as built (16 Dec 2026, round 2)

Abdul's brief for this round: *"UX is covered. UI is not. Audit what was built against best practice and the competition, research a better typeface, a more premium finish, fluid motion and a scroll-to-pick date of birth, and make the screenshots sharp."*

**Method.** Every page of Aktiv! was captured at 2× on desktop (1440 × 900) and 3× on a phone (390 × 844). Signal, Polymarket, Kalshi and Robinhood were captured the same way. They were compared side by side, at the same size. The files are in `visual-audit/`.

## Verdict

The UX holds up, but the UI looks like a poster, not a product people trust with money. Three things cause most of it:

1. **Every surface shouts.** Every card, pill, input and button has a 2 px ink outline and a hard offset shadow. That is the neo-brutalist "sticker" look of 2022-era templates. When everything has the same weight, nothing has hierarchy, and nothing feels expensive.
2. **The brand colour is the wallpaper.** Full-bleed Danfo yellow behind every screen means yellow can't mean anything: not YES, not "live", not "act here". The premium products in the category keep the base quiet and spend the colour (Signal's pink appears on about 3 elements per screen).
3. **The type is a flyer, not an instrument.** Condensed all-caps Big Shoulders, quirky Familjen and JetBrains Mono add up to three voices plus ever-present spaced mono labels. Big Shoulders also draws ₦ badly, and JetBrains Mono has no ₦ at all.

Signal looks premium for boring, learnable reasons: one family (Inter Variable), weights 400–600, tonal fills (white at 15% on #121111), no outlines, consistent radii, and an image on every market. Robinhood: one family, large numerals at a light weight, a small "%", and a lot of space. Aktiv! can keep its Lagos identity and adopt the same discipline.

## Findings

Severity: **H** makes it look cheap or broken. **M** weakens it. **L** is polish.

### Surfaces, colour, depth

| # | Sev | Finding | Evidence | Fix |
|---|---|---|---|---|
| V1 | H | A 2 px ink outline and a 4 px hard shadow on every card, pill, input and chip. There are about 25 outlined objects on the Discover screen. | `aktiv-discover-desk.png` | One elevation system: tonal fills, a 1 px hairline only where needed, and soft shadows only on floating layers (the ticket sheet). |
| V2 | H | Yellow is the page background, so it can't signal anything. It also tires the eye after a minute. | all `aktiv-*` | Neutral base (ink or chalk). Spend yellow on YES, live data, the primary action and the one hero moment. |
| V3 | M | The NO side is grey on chalk but muddy olive on yellow (ink at 50% over #F4B400). | `aktiv-market-desk.png` | NO gets its own token: an outlined or chalk treatment that reads well on every base. |
| V4 | M | Five separator styles on one screen: dashed rules, the left-border quote, tinted boxes, the stripe band, and outlines. | `aktiv-market-desk.png` | Two at most: spacing and one hairline. |
| V5 | M | The double Danfo stripe and the ticker band take about 140 px above every page, and the marquee never stops. | all | Keep the stripe once, thinner, as a signature. The ticker becomes a quiet strip that only moves when a price moves, or lives on Discover only. |

### Typography

| # | Sev | Finding | Evidence | Fix |
|---|---|---|---|---|
| T1 | H | Big Shoulders draws ₦ with a wide gap, so "₦1,000" and "₦12,000" look broken. | `aktiv-ticket-phone.png`, `aktiv-settled-desk.png` | A family with a well-drawn ₦ (see the research below). |
| T2 | H | **JetBrains Mono has no ₦ glyph.** Every naira sign in the ticker and labels renders in a fallback font. | glyph test below | A mono with ₦ (Fragment Mono, Chivo Mono or IBM Plex Mono). |
| T3 | H | Condensed all-caps headings ("CALL IT BEFORE THE HEADLINE.", "CHANCE OF YES, OVER TIME") read as a sports flyer. | `aktiv-discover-desk.png` | Sentence case, one display size, no condensed caps for sentences. Condensed only for numerals. |
| T4 | M | Spaced uppercase mono labels: 8–12 per screen. This is the most common AI-template tell. | all | Labels in the UI face, sentence case, quiet colour. Mono only for live numbers. |
| T5 | M | Familjen's quirky details fight the numerals and feel unfinished at body sizes. | all | One family for UI and display. |

### Numbers and data

| # | Sev | Finding | Evidence | Fix |
|---|---|---|---|---|
| N1 | H | The odometer clips digits with a hard mask. While rolling, neighbouring digits bleed into view (a stray "_" under ₦1,500; "₦6,70⁹" mid-roll). | `aktiv-ticket-phone.png`, portfolio capture | A soft gradient mask, spring timing, and width that animates when the digit count changes (NumberFlow's approach). |
| N2 | M | The "%" sits low and small; the "–" separator is a heavy bar; the ▲1 delta floats unanchored. | `aktiv-market-desk.png` | Superscript % at 40% size on the cap line (as Robinhood does), a hairline separator, and the delta attached to its number. |
| N3 | M | The chart is a static draw-in with no scrub. | market page | Press-and-drag scrub with the score following your finger. |
| N4 | L | The wallet visibly rolls from ₦24,600 to the saved value on every load. | portfolio | Don't animate the first value after hydration. |

### Layout and identity

| # | Sev | Finding | Evidence | Fix |
|---|---|---|---|---|
| L1 | H | No imagery. Every market is text only, so a grid of 10 looks identical. Signal, Polymarket and Kalshi all give each market a crest, logo or photo. | `aktiv-discover-desk.png` vs `signal-home-desk.png`, `polymarket-home-desk.png` | A small subject mark per market: a club crest, a coin, the naira, the event. |
| L2 | M | The lead card has dead space; the "CALL IT…" column floats with about 250 px empty above it. | `aktiv-discover-desk.png` | Recompose the hero: the lead market is the hero, and the explainer becomes one line. |
| L3 | M | On phones the ₦10,000 preset wraps to its own row. | `aktiv-ticket-phone.png` | Presets as a 4-up segmented row, or a horizontal scroller. |
| L4 | M | Three box styles inside one ticket (tinted, inverted, dashed rows). | `aktiv-ticket-phone.png` | One surface; the payout becomes the single emphasised element. |
| L5 | L | The "IT'S A YES" rotated sticker and the "You called it" stamp repeat the sticker cliché. | settled | Keep the moment; express it with type and motion, not a tilted sticker. |

### Motion and fluidity

| # | Sev | Finding | Fix |
|---|---|---|---|
| M1 | H | Every page fades up the same way on load with a stagger. That is template motion with no meaning. | Motion only where something changes: prices, your order, settlement. |
| M2 | H | No press feedback. Buttons don't respond to a tap. | Scale to 0.97 on press with an ease-out of 120–160 ms, everywhere. |
| M3 | H | Hard cuts between pages. The scoreboard on a card and on the market page are the same object, but they don't travel. | A shared-element transition: the card's score morphs into the market page's score. |
| M4 | M | The ticker marquee loops forever at a constant speed, whether prices move or not. | It moves only on a tick. |
| M5 | M | The crowd's "YES" is snapped to a pixel grid, so the letters collide and read like a dot-matrix printer. | Sample the word from outline points with jitter. Dots ease into place on a spring, with a short settle. |
| M6 | M | Odometer timing is one CSS curve for every move, whether 1 point or 40. | A spring; small moves feel quick, big moves travel. |
| M7 | L | The trade ticket on phones is inline, not a sheet. | A bottom sheet with drag-to-dismiss and a spring (the pattern Signal and every trading app use). |

### The case study page

| # | Sev | Finding | Fix |
|---|---|---|---|
| P1 | H | **Screenshots are soft.** They were captured at 1× through the preview pane (800 px wide), shown larger than that on 2× screens, saved as JPEG, then recompressed by `next/image` at quality 75. | Recapture at 2× (desktop) and 3× (phone) as PNG; this is done, in `visual-audit/`. Serve them at quality 90 with correct `sizes`. |
| P2 | M | The Robinhood reference has a cookie banner over it. The Kalshi capture shows its sign-up modal (useful as a sign-in reference). | Retake Robinhood after declining cookies. |

## Research

### 1. Typefaces: the ₦ test

A naira product needs a font that draws ₦ (U+20A6) itself. I tested each candidate in the browser: when the font lacks the glyph, the width of ₦ changes with the fallback font. Live test: `styleframes/type-specimen.html`, capture `visual-audit/type-specimen.png`.

**No ₦ (ruled out):** Geist, Geist Mono, Mona Sans, Instrument Sans, Host Grotesk, Onest, Schibsted Grotesk, Funnel Display, Manrope, DM Sans, Figtree, Hanken Grotesk, Sora, Outfit, Urbanist, Albert Sans, Be Vietnam Pro, Poppins, Rubik, Karla, General Sans, JetBrains Mono (the current mono), DM Mono, Martian Mono, Roboto Mono.

**Has ₦:** Inter, Inter Tight, Archivo, Chivo, Chivo Mono, Libre Franklin, IBM Plex Sans, IBM Plex Mono, Bricolage Grotesque, Public Sans, Work Sans, Epilogue, Fragment Mono, Space Grotesk, Plus Jakarta Sans.

Shortlist, set with real Aktiv! content on dark and light:

| Option | Pairing | Why | Risk |
|---|---|---|---|
| **A (recommended)** | **Archivo** (width 62–125, weight 100–900) + **Fragment Mono** | One family covers everything. Condensed heavy numerals keep the scoreboard DNA, normal width keeps the UI calm, and it was drawn by Omnibus-Type for news and data. Single-family discipline is what makes Signal feel premium, without copying Inter. | Needs restraint: condensed only for numbers. |
| B | **Chivo** + **Chivo Mono** | A grotesque superfamily: solid, neutral, quietly premium. | Less scoreboard character. |
| C | **Libre Franklin** + **IBM Plex Mono** | The Franklin Gothic lineage, the classic headline and scoreboard face. | Can feel American-newspaper. |
| Not chosen | Inter / Inter Tight | It's what Signal uses. | Would read as a copy. |
| Not chosen | Bricolage Grotesque | Warm and characterful. | Trend-heavy right now. |

### 2. A premium finish that keeps the Danfo colours

Keep yellow, ink and chalk. Change how they're spent. Two bases to styleframe:

- **Night Danfo.** Base is ink (#121110), surfaces are tonal (ink plus 4–8% chalk), and yellow means YES, live and act, like the bus's paint under street light. It sits closest to the category, and the yellow carries more value on black.
- **Day Danfo.** Base is chalk, surfaces are tonal (ink at 4–6%), and yellow appears in a few large, deliberate moments: the scoreboard band, the primary action, settlement. It's the more distinctive of the two; no one in the category is light.

Both drop outlines and hard shadows, use one radius scale (12 / 20 / pill), use one hairline, and keep the stripe as a single signature motif.

### 3. Fluid motion

- **NumberFlow** (number-flow.barvian.me, used by X and Dub): digits roll on a spring behind a soft gradient mask, width animates as digits are added, and ₦ comes from `Intl` currency formatting. It fixes N1 and M6 directly.
- **Principles** (Emil Kowalski's "Animations on the Web", which the NumberFlow author credits):
  - ease-out for anything entering, 150–300 ms for UI;
  - springs for anything a finger drives;
  - never animate from scale 0;
  - press feedback at about 0.97;
  - transform and opacity only;
  - no motion on actions people repeat many times;
  - respect reduced motion.
- **Shared-element transitions** from card to market page (M3), and a **bottom sheet** for the ticket on phones (M7).

### 4. Sign in and date of birth

- **References:** Signal's sign-in modal (your screenshot) offers "Continue with Busha" above phone/email. Kalshi's offers Google, Apple and email (`visual-audit/kalshi-home-desk.png`).
- **The insight:** the best date picker is none at all. "Continue with Busha" already has the KYC'd legal name and date of birth, so Aktiv! can confirm them instead of asking. The age check (18+, required by the gaming licence) passes silently.
- **Only on the email/phone route**, a three-column scroll wheel (day · month · year):
  - Inertia, snap, the iOS cylinder fade, and a highlight band. Reference: React Wheel Picker (react-wheel-picker.chanhdai.com), iOS-style with keyboard and type-ahead support.
  - It opens on a sensible year rather than today, so nobody scrolls through 20 years.
  - Years that would make someone under 18 are disabled with a plain reason.
- **Honest trade-off:** GOV.UK's Design System recommends three typed fields with autofill for memorable dates like a birthday. A wheel can't be autofilled. So the wheel keeps full keyboard support and type-ahead, and the Busha route skips the question entirely.

## Proposed next step

Styleframes for sign-off before any rebuild. Each frame shows Discover, Market + ticket, and Settlement at desktop and phone size:

1. Night Danfo and Day Danfo, both in the chosen typeface.
2. A motion sample: score roll, press, and the card-to-market transition.
3. The sign-in flow: Continue with Busha, and the wheel date of birth.

Then rebuild, recapture every screenshot at 2× and 3×, and re-run Lighthouse.
