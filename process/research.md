# Research log

Take-home for Michael Adeyeri, co-founder and CEO of Busha, given on 16 Dec 2026 after the design engineer call.

**The brief:** design a typical prediction market with a few pages, and show the whole process. The link should include:
- the design
- the decisions
- the process
- the working pages

It should not be "just pictures and text," and it should not look generic or AI-made.

## 1. Busha (the company)

Screenshot: `refs/busha-home.jpg`.

- **Site build:** busha.io is built in Webflow with GSAP 3, Lenis smooth scroll, Lottie and Swiper. Motion is part of how the brand presents itself.
- **Type:** TT Travels Text for display (wide grotesk, uppercase headlines), with Inter for body text.
- **Colour:** brand green `#16CB3E` on near-black, plus warm off-white `#F4F4F2` cards.
- **Trust signals up front:** "SEC licensed", a 4.6 App Store rating, 1M+ users, and a live BTC→NGN converter.

## 2. Signal by Busha (their prediction market, launched 3 Aug 2026)

Live at signal.markets. Screenshots: `refs/signal-home.jpg`, `refs/signal-market.jpg`, `refs/signal-trade-sheet.jpg`.

**Facts from Busha's own explainer** (busha.io/blog/how-do-prediction-markets-work, 11 Aug 2026):
- Licensed by the Lagos State Lottery and Gaming Authority.
- It's a web app. You sign in with your Busha account, and KYC is handled by Busha.
- **Every market is YES/NO. Shares trade between ₦0 and ₦100, and the price is the implied probability.** You can sell before the market resolves.
- Minimum deposit is ₦500. Funds arrive in under 30 seconds and can come from Naira, stablecoins or crypto.
- Categories: Trending, Sports, Crypto, Culture, Economics, Politics. The live site adds Football, Basketball, Boxing, Tech and Mentions.
- Every market publishes its resolution date, its conditions and its source before you trade.
- Tagline: "Before the headline, there's a Signal." Busha frames prediction markets as news that arrives early, not as betting.

**What the live product does:**
- Dark UI with a pink/magenta brand.
- Home is a promo carousel ("12 Days of Trading", a ₦2,000 credit offer) above a two-column card grid.
- Each card shows outcome buttons as "Up · 39%", with the payout multiplier (2.44x) in a separate column.
- The market page has a probability line chart, an hourly window picker, and tabs for Rules, Discussion, Holders and Activity.
- The trade sheet has Buy/Sell, a Yes ₦58 / No ₦48 toggle, an amount field (minimum ₦100), and Chance, Avg. price and Max payout rows.

**What I noticed**, as observations rather than complaints:
1. Yes ₦58 and No ₦48 add up to ₦106. The spread is real, but the UI never explains it.
2. "Max payout" shows ₦0 until you type an amount, so the most motivating number arrives last.
3. The same outcome appears as a percentage on the card, a multiplier on the card, and a ₦ price in the sheet: three units for one thing.
4. The layout is the category default: dark, a card grid and a line chart. It's close to Polymarket and Kalshi.
5. Rules and resolution sit below the fold, even though Busha's own guide says "read the rules first."

## 3. The category

Screenshots: `refs/polymarket-home.jpg`, `refs/kalshi-home.jpg`, `refs/robinhood-predictions.jpg`.

- **Polymarket and Kalshi** are both near-black, use card grids with thumbnails, show multi-line probability charts, and use green/blue accents. They look like trading terminals.
- **Robinhood Prediction Markets** is the one interesting outlier. Its featured market is a giant typographic scoreboard ("GSW 40 – 62 IND") where the number is the whole design. The odds read like a sports score.
- A pattern from design write-ups (avark.agency, May 2026): an outcome-first hierarchy works better than the order book: event, then probability, then your stake.

**Takeaway:** the whole category looks like a dark trading terminal. "Typical" means that look, and Michael asked for something that isn't typical.
