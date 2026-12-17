# Round 2 research: typeface, category, and the idea

Abdul's brief for this round: the fonts I shortlisted weren't good enough, so broaden the search and find out what the best fintechs actually use. Research how a prediction market should be designed and built, look for something genuinely new, and keep comparing against the best products until Aktiv! is obviously better.

## 1. What the best fintechs actually ship (measured, not guessed)

I loaded 42 home pages in headless Chrome and read which webfonts each one actually loaded, plus the computed family of its h1. Script: `scratchpad/lh/fontprobe.mjs`. Raw results: `process/audit/fonts.json`.

| Product | Typeface | Kind |
|---|---|---|
| Stripe | Söhne | Klim foundry, licensed |
| Wise | Wise Sans (+ Inter for UI) | custom |
| Robinhood | Capsule Sans, Phonic, Martina Plantijn | custom + Klim |
| Monzo | Monzo Sans Display | custom |
| Mercury | Arcadia | custom |
| Ramp | Lausanne | Weltkern foundry, licensed |
| Nubank | Nu Sans | custom |
| Plaid | Plaid Sans, Cern | custom |
| Apple Card | SF Pro | Apple |
| Wealthsimple | "the-future", Tiempos | Klim |
| Public | Denton, Inter | licensed |
| Kuda | Modena, Suisse | Swiss Typefaces |
| Paystack | Graphik, Boing | Commercial Type |
| OPay, Chipper | Graphik | Commercial Type |
| Busha | TT Travels | TypeType |
| Kalshi | Kalshi Sans (3 widths) | custom |
| Novig | Monument Grotesk | Dinamo |
| **Signal, Polymarket, Myriad, Limitless, Moniepoint, FairMoney** | **Inter** | free default |

What this shows:
1. The premium tier pays for a foundry grotesk or commissions its own, and usually ships it in two widths: a normal one for text and a condensed one for numbers. Kalshi Sans comes in standard, condensed and extra-condensed; Robinhood pairs Capsule with Phonic.
2. Every prediction market except Kalshi and Novig uses Inter, Signal by Busha included. Using Inter makes a prediction market look like all the others.
3. We can't license Söhne or Graphik for a take-home. So the question became: which free typeface is drawn to foundry quality, has a width axis, and draws ₦ itself?

## 2. The ₦ test, run on every candidate

I checked 1,081 Google Fonts families (all sans, mono and display, excluding Noto) for a real U+20A6 glyph in the font's character map, rather than one the browser borrows from a fallback font. Script: `scratchpad/lh/nairascan.mjs`. **272 pass.** Geist, Mona Sans, Manrope and DM Sans fail. JetBrains Mono, the font in round 1, also fails, which is why the round-1 ticker drew ₦ in a fallback font.

I set the strongest passes on Night Danfo with real Aktiv! content (`styleframes/type-specimen-2.html`, screenshot `process/visual-audit/type-specimen-2.png`).

**Chosen: TikTok Sans** (Grilli Type × Contrast Foundry, 2025, SIL Open Font License)
- Grilli Type draws GT America and GT Walsheim, the faces fintechs license. This family has the same Swiss-grotesk discipline.
- It has a width axis from 75 to 150, so the scores can run condensed at about 80% like a scoreboard while the body text stays at normal width, all in one family. That is Kalshi's three-width system without the licence.
- Optical size runs from 12 to 36, so small labels are drawn for small sizes and headlines for large ones.
- It has true tabular figures (`tnum`), so prices don't jitter as they change, and its ₦ is drawn by the typeface's own designers.
- The name is the platform's, but the drawing is Grilli's. I'm noting that because a reviewer may ask.

Also good, and rejected:
- **Geologica:** friendly, but no width axis.
- **Special Gothic:** has character, but only for headlines.
- **Science Gothic:** too wide and quirky.
- **Finlandica:** its numbers set loosely.

I dropped the second monospace font. Premium fintechs don't use monospace for money; they use tabular figures.

## 3. How a prediction market should be designed (sources)

- [Human Invariant, "Novel Interface Designs for Prediction Markets"](https://humaninvariant.substack.com/p/novel-interface-designs-for-prediction): Polymarket and Kalshi have looked the same since 2022 and copied exchange UI. Every question gets the same Yes/No page, whatever its shape. The essay proposes **layouts specific to the type of question** (maps, ranks, calendars, ranges, price ladders), news shown on the probability line, and a mark-to-market toggle for portfolio value.
- [Avark, "UX/UI patterns for prediction markets" (2026)](https://avark.agency/learn/prediction-market-design-patterns) (agency guide, so its claims are unverified):
  - Show the chance in plain words first, with the price beside it.
  - Put the resolution rule above the fold.
  - Roll numbers over 200–300 ms rather than snapping them.
  - Never use colour alone; pair it with an arrow or a word.
  - Let people browse without signing up; only the trade needs KYC.
  - Show market quality (liquidity, spread, number of traders).
  - Show the fee and slippage at the moment of the trade.
  - Reward calibration, never volume.
- [Swipe1 on Crypto.com's OG (2026)](https://swipe1.org/crypto-coms-og-and-the-rise-of-mobile-native-prediction-apps/): phone-first apps, social login, swipe-to-answer.
- [Harvard DASH, market interface design](https://dash.harvard.edu/server/api/core/bitstreams/7312037c-da54-6bd4-e053-0100007fdf3b/content): traders make better trades with a simplified market interface.
- Reviews ([SI](https://www.si.com/prediction-markets/reviews/kalshi-vs-polymarket), [Action Network](https://www.actionnetwork.com/online-sports-betting/reviews/kalshi-vs-polymarket)) rate Kalshi friendlier for beginners. Polymarket's complaints are complexity, unclear fees and reliability.
- [Kalshi brand kit](https://kalshi.com/brandkit): a proprietary three-width family, and system fonts are never substituted. Evidence that the category leader treats typography as infrastructure.

## 4. The gap, and the idea

Every product above shows **one** number: what the crowd thinks, as a probability and a chart. None of them shows **where reality is right now compared with the line the question draws.** For example: the naira is at ₦1,462 and the line is ₦1,450, so it is ₦12 away; or 2 of 3 shows have sold out.

The question already contains a line: a rate, a price, a count, a final whistle. So Aktiv! puts **the line** on screen:
- **Where things are now**: the live number underneath the market.
- **Where the line is**: the threshold the question sets.
- **What the crowd thinks**: the price, which is the chance.

How it looks depends on the question type, as the Human Invariant essay suggests:
- **threshold** (naira, petrol, inflation, Bitcoin above $120k): a track with the line drawn on it and a marker for where things are now.
- **count** (sold-out shows): pips filling up toward the target.
- **up or down this hour** (Bitcoin at 6 PM): a live tick against the 5 PM reference.
- **match** (Arsenal v United): the fixture and a countdown to kick-off.

**The line is drawn as the Danfo's double black stripe.** The stripe that runs along every Lagos bus becomes the most useful mark in the product, rather than decoration. The brand and the information become the same thing.
