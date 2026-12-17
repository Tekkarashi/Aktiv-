# Signal audit: what to say on the call

Plain notes for talking through the "Signal works…" section. Each finding was checked on 16 Dec and again on 17 Dec 2026.
H = can cost someone money or trust. M = slows people down or confuses them.

Lead with this: **Signal works and ships fast. I'm pointing at the places where a user can lose money or get confused, and showing what I'd do instead.**

---

**1. The price on the button isn't the price you pay (H). Real.**
- Signal: the button says "Up ₦3". Put in ₦1,000 and you actually pay ₦5.36 a share on average.
- Why: your own order eats through the cheap shares first, so the price climbs while you buy. That's called price impact.
- Signal does list the average price. It just never warns you that it's 79% above the button.
- Aktiv!: the ticket shows "17 shares × ₦58.00 average". If your order moves the price by more than 5%, a sentence says so before you buy.
- Try it: open a market, tap ₦10,000.

**2. ₦1,000 in, ₦913.66 cost, ₦86 unexplained (H). Real.**
- Signal: you type ₦1,000 and the "Est. cost" says ₦913.66.
- Nothing says where the other ₦86 goes: a fee, or the part of your order that couldn't fill.
- Their own profit line (+₦16,038.02) subtracts the full ₦1,000, so the sheet contradicts itself.
- Aktiv!: shares cost + "Stays in your wallet" always equals what you put in, and "If you're wrong, you get back ₦0" is spelled out.

**3. Long shots are sold harder than the odds (H). Real.**
- Signal: on a 2% chance, "Max payout ₦17,038" is the biggest, greenest number on the sheet. Cards show multipliers like 33.33x.
- The risk is small text; the reward is the headline.
- Aktiv!: chance and payout sit side by side at the same size. Under 15%, a neutral note says it usually pays nothing.

**4. The two prices add up past ₦100 (M). Real, but normal.**
- Signal: Up ₦3 + Down ₦99 = ₦102, and Yes ₦58 + No ₦48 = ₦106.
- The extra is the spread, the market maker's cut. Every exchange has one. The problem is only that Signal never explains it.
- Aktiv!: "What you're buying" on each market page says Yes + No = ₦102 and what the ₦2 is for. Bigger markets explain their total in one line.
- Don't claim Aktiv! is cheaper: its prices are demo numbers.

**5. Three ways to say one thing (M). Real, still live today.**
- Signal: cards show a % and a multiplier (1.41x, 2.86x); the trade sheet shows a ₦ price. Three units to learn.
- Aktiv!: no multipliers. The big number is the chance and the buttons show the ₦ price. They move together: 57% chance, ₦58 to buy.

**6. The payout shows ₦0 until you type (M). Real.**
- Signal's sheet opens on ₦0, so the payout reads ₦0 too.
- Aktiv!: every ticket opens on ₦1,000 with quick amounts.
- New in round 7: tapping Yes, No or an answer on any card shows the payout right on the card, the way Polymarket and Kalshi do.

**7. Hourly markets open on the chance, not the price (M). CORRECTED.**
- My first audit said Signal doesn't show the price. That was wrong.
- It's behind an unlabelled chart icon: tap it and you get "Price to beat" and the live price. The icon also covers the price's own label.
- The honest point: the thing you're betting on is hidden by default.
- Aktiv!: the price now, the line to beat, and the gap all show on the card and the market page, all the time.
- If asked: "I rechecked before the call and corrected it on the page."

**8. Promos come before markets on a phone (M). Real, still live today.**
- Signal: the "12 Days of Trading" banner fills the first phone screen, and a promo sits between the numbers and the Buy button.
- Aktiv!: no promos above markets or inside the ticket. The first phone screen shows a market with Yes and No.

**9. Slow on phones (M; was H, re-rated). Real.**
- Lighthouse, phone settings:
  - Signal: 10.1 s before the main content shows, 3.4 s frozen while scripts run, 2.7 MB downloaded.
  - Aktiv! now: 5.2 s, 2.9 s, 775 KB, performance 51 against Signal's 32.
- The caveats, said up front:
  - Aktiv! ran on my PC, so there was no real network trip.
  - It's a demo with no analytics.
  - It got slower as I added features (59, then 54, now 51).
  - The frozen-time row is close (2.9 s against 3.4 s), and that's what I'd fix next.

**10. Gaps for screen readers and thumbs (M). Real.**
- Signal: no main heading on the home page (still none today), 26 tap targets too small, 9 faint text colours, 4 links with no name.
- Aktiv!: Lighthouse accessibility 100 on every run.

---

**What Signal does well, and I kept:**
- Rules that name the exact data source.
- Logging in with the Busha account (no second KYC).
- A short trade sheet.

**Evidence:**
- `process/audit.md` (plus "Rechecked 17 Dec 2026")
- Screenshots in `process/audit/` and `site/public/process/`
- Lighthouse reports: `process/audit/*.json` (round 7: `lh-r7-*.json`)
