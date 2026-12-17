# Audit: Signal by Busha (signal.markets)

Audited 16 Dec 2026 while logged out, on desktop (1440×900) and mobile (375×812).
Screenshots are in `audit/`. Lighthouse reports are in `audit/*.json`.
This audit lists what to beat. It is not a takedown: Signal is live, licensed and shipping fast.

## What Signal does well (keep these)

- **The rules are thorough.** Each market states the condition, the exact source feed and the timeline ("Sources from Kraken, Coinbase and Binance SOL/USD prices"). An insider-trading notice is visible.
- **Login reuses Busha.** There is no second KYC.
- **The trade sheet is fast.** It has a Buy/Sell toggle, Market orders and a short form.
- **The amount field formats numbers as you type** (₦1,000).

## Findings

Severity: **H** = can cost a user money or trust, **M** = slows people down or confuses them, **L** = polish.

### Money and trust

| # | Sev | Finding | Evidence |
|---|---|---|---|
| 1 | H | **The price you see is not the price you pay.** The button says "Up ₦3", but a ₦1,000 order fills at an average of ₦5.36 (range ₦3–₦7), 79% above the shown price. There is no warning about price impact. | `audit/m-trade-1000.jpg` |
| 2 | H | **The estimated cost doesn't match the amount.** You enter ₦1,000 and "Est. cost" says ₦913.66, with no explanation of where the other ₦86 goes (a partial fill? fees?). | `audit/m-trade-1000.jpg` |
| 3 | H | **Long shots are sold harder than the odds.** The card shows "33.33x" in the same weight as "2%". In the sheet, "Max payout ₦17,038" is the biggest green number, while "2% chance" is small grey text. For a regulated product, risk should be at least as visible as reward. | `audit/m-trade-1000.jpg`, home cards |
| 4 | M | **Prices don't add up and nobody explains why.** Yes ₦58 + No ₦48 = ₦106, because of the spread, but the UI never says so. | `refs/signal-trade-sheet.jpg` |
| 5 | M | **There are three units for one idea.** A percentage on the card, a multiplier on the card and a ₦ price in the sheet. A new user has to learn all three. | home + sheet |
| 6 | M | **Payout stays at ₦0 until you type.** The most motivating number appears last. A sensible default amount, or presets (₦500 / ₦1,000 / ₦5,000), would show the outcome immediately. | `refs/signal-trade-sheet.jpg` |
| 7 | M | **"Up or Down" markets hide the thing being predicted.** The hourly SOL market charts the probability, not the SOL price now vs. the start price, which is the one fact you need. | `audit/m-market.jpg` |

### Hierarchy and flow

| # | Sev | Finding | Evidence |
|---|---|---|---|
| 8 | M | **Promotions come first.** On mobile, the promo banner fills the first screen, and the first market's Yes/No buttons are below the fold. The trade sheet also puts a promo card between the numbers and the CTA. | `audit/m-home.jpg` |
| 9 | M | **There's about one market per phone screen.** Long titles wrap to 5 lines at 375px. During scroll, cards render empty before their content loads. | `audit/m-home-scroll.jpg` |
| 10 | M | **The mobile market page has a single "Trade" CTA** that opens a sheet where you then choose a side. That's two decisions where one would do. | `audit/m-market.jpg` |
| 11 | L | **Rules sit below the chart and order book,** even though Busha's own guide says "read the rules first." | `audit/m-rules.jpg` |
| 12 | L | **The look is the category default:** dark UI, card grid, line chart. Only the pink tells you it's Signal and not Polymarket or Kalshi. | `refs/` |

### Accessibility and code (measured)

| # | Sev | Finding | How measured |
|---|---|---|---|
| 13 | M | **No `<h1>` on the home page.** The heading tree is H3, H3, H2, H3… | DOM query |
| 14 | M | **6 images without alt text and 4 controls without an accessible name.** | DOM query |
| 15 | H | **Slow on phones.** Mobile home: LCP 10.1 s, total blocking time 3.4 s, 2.7 MB transferred. Mobile market page: LCP 11.9 s, TBT 4.7 s. | Lighthouse 12, mobile preset |
| 16 | M | **26 touch targets are too small or too close together**, 9 text elements fail contrast, and 4 links have no name. | Lighthouse a11y |
| 17 | L | **Uses third-party cookies (18)** and logs issues in DevTools. | Lighthouse best practices |

### Lighthouse scores (one lab run each, 16 Dec 2026)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home, mobile | 32 | 86 | 79 | 100 |
| Home, desktop | 47 | 93 | 78 | 100 |
| Market, mobile | 29 | 96 | 79 | 100 |

These are single lab runs on a home connection, so treat them as indicative, not exact.

## Targets for Aktiv!

Every finding becomes a measurable target:

1. **What you see is what you pay.** The ticket shows the average fill price and warns once price impact is above 5%.
2. **Cost is exactly what you entered,** with every naira accounted for (shares × price, plus a spread line).
3. **Risk gets equal weight.** The chance appears in the same size and place as the payout, every time.
4. **One unit everywhere: ₦ per share,** with the probability next to it. There are no multipliers.
5. **The payout is visible before you type,** using presets and a default amount.
6. **Show the underlying number** (rate, price or score) next to the probability.
7. **A market's Yes/No buttons are visible on the first phone screen.** Promos never sit above markets.
8. **"How this settles" sits above the fold,** next to the price.
9. **One `<h1>` per page, everything labelled,** AA contrast, 44px tap targets, and reduced motion respected.
10. **Lighthouse on mobile:** Aktiv! should beat Signal in every category.

## Aktiv! measured the same way (16 Dec 2026)

Lighthouse 12, mobile preset, same machine as the Signal runs. Production build (`next build && next start`). Median of three runs per page; reports are `aktiv-*-mobile-run{1,2,3}.json` in this folder.

| Page | Perf | A11y | BP | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Discover (vs Signal home: 32 / 86 / 79 / 100, LCP 10.1 s, TBT 3,410 ms, 2.7 MB) | 80 | 100 | 100 | 100 | 3.7 s | 393 ms | 0 | 438 KB |
| Market (vs Signal market: 29 / 96 / 79 / 100, LCP 11.9 s, TBT 4.7 s) | 76 | 100 | 100 | 100 | 4.2 s | 398 ms | 0 | 495 KB |
| Process page | 67 | 100 | 100 | 100 | 4.7 s | 620 ms | 0 | 546 KB |

Performance runs varied (Discover 79–92, Market 53–85) on this PC. What remains is mostly framework JavaScript (React DOM, the Next.js router) running before first paint under the 4× CPU throttle.

Fixed along the way: the market page was rendering client-side only behind a Suspense boundary, which caused a 0.25 layout shift, so it is now fully prerendered. The crowd canvas now animates only while it is on screen. Card headings now follow the page outline. The NO label contrast was raised. The stretched card link was replaced with a click handler so it no longer overlaps the Yes/No tap targets. The wordmark link is now 44 px.


## Round 2, measured again (16 Dec 2026, evening)

Lighthouse 12, mobile preset, production build, five runs per page, median kept (JSON in this folder; `-run1` to `-run5` are the individual runs).
The machine's own benchmark index swung from 286 to 2,155 between runs, so the performance score varies a lot. Accessibility, best practices and SEO were 100 on every run.

| Page | Performance, median (range) | A11y | Best practices | SEO | Weight |
|---|---|---|---|---|---|
| Discover `/app` | 59 (57–79) | 100 | 100 | 100 | 426 KB |
| Market `/app/m/naira-1450` | 74 (70–92) | 100 | 100 | 100 | 403 KB |
| Case study `/` | 80 (72–86) | 100 | 100 | 100 | 529 KB |
| Signal home, for comparison | 32 (one run) | 86 | 79 | 100 | 2.7 MB |

What changed to get here: the case-study fonts load only on the case study, TikTok Sans ships one axis instead of two, live price ticks start after the page settles and pause in hidden tabs, market cards redraw only when their own price moves, off-screen cards skip rendering, and the case-study demos mount when scrolled to.

## Rechecked 17 Dec 2026

I went back to signal.markets, logged out, at 375 px wide, to check every finding before talking about it.

| # | Still true? | What I saw |
|---|---|---|
| 1, 2, 3, 6 | Yes | From the saved trade sheets. Finding 2 has a second detail: "+₦16,038.02 if it wins" is ₦17,038 minus the full ₦1,000, while the estimated cost is ₦913.66, so the sheet contradicts itself. |
| 4 | Yes | Up ₦3 + Down ₦99 = ₦102 on the circled sheet; Yes ₦58 + No ₦48 = ₦106 on the football sheet. |
| 5 | Yes | Cards still show multipliers (1.41x, 2.86x) next to percentages. |
| 7 | **Corrected** | The price isn't missing. The chart opens on the chance; an unlabelled icon switches it to "Price to beat" and the live price (`signal-hourly-chance-17dec.png`, `signal-hourly-price-17dec.png`). The icon also covers the "Now" label. The finding now says the price is hidden behind an icon, not missing. |
| 8 | Yes | "12 DAYS OF TRADING" is still the first thing on the home page. |
| 9 | Yes, re-rated M | Numbers are from the saved Lighthouse report. Slowness wastes time rather than money, so it's M by this audit's own scale, not H. |
| 10 | Yes | Still no `<h1>` on the home page; the first headings are H3 "12 DAYS OF TRADING" and H3 "Unlock ₦2,000 in trading credit". The counts come from the saved Lighthouse report. |
