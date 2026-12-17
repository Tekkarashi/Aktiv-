# Round 3 audit: Aktiv! after round 2

Abdul's review of round 2: the hierarchy is right, but the page is visually bare. It has no images and no icons, it reads like a trading dashboard, YES is coloured so it pulls people towards it, and it still doesn't look better than Signal.

References checked for this round:
- Dribbble: the shot Abdul sent ("Prediction Market Dashboard Design" by Mostafijur Rahman), plus 20 more prediction-market shots (`refs/round3/dribbble-*.png`).
- Cosmos: searches for "sports betting app", "prediction market" and "halftone app ui".
- Awwwards: search for "betting".
- Unsplash, for photography.

## What the references do that Aktiv! doesn't

| Pattern | Who does it | Aktiv! round 2 |
|---|---|---|
| Every market has a picture: a flag, a logo, a face or a crest | The Dribbble shot Abdul sent, Signal, Polymarket, Kalshi | No images anywhere |
| Photography sets the mood of a category (stadium, stage, street) | Kalshi, HypeSwipe, the sports-betting shots on Cosmos | None |
| Icons on categories, navigation and meta | All of them | Text only |
| One big editorial moment (a huge question, a countdown, a photo) instead of a grid of equal boxes | Ahead.io, Kalshi | One yellow card, then a uniform grid: it reads as a dashboard |
| YES and NO look the same until you choose | Signal (grey pills), Polymarket (both tinted), Kalshi | YES yellow, NO grey. A colour that nudges people is wrong in a market |

## Findings

1. **YES is coloured and NO isn't, which nudges people to buy YES** (Abdul). This happens on:
   - the card buttons and the yellow card's ink YES button;
   - the ticket's YES pill (yellow) against its NO pill (white);
   - the portfolio chips and the phone bottom bar;
   - the crowd, which shows YES dots yellow before anything is settled.

   **Fix:** YES and NO share one neutral style everywhere. The choice you make lights up white either way. Yellow stays for the brand, the main action (Buy) and the line. The crowd stays neutral until the result is in; only then do the winners turn yellow.
2. **No imagery.** That's six screens and none of the ten markets has a picture. **Fix:** a photo for every market (Unsplash licence, credited), the real Bitcoin logo (public domain), and kit badges in club colours for football. The badges are drawn by me rather than using the clubs' trademarked crests.
3. **No icons.** Categories, navigation, meta, search and the empty states are all text. **Fix:** one icon family (Phosphor) at one weight.
4. **It reads like a dashboard.** Ten boxes of identical density. **Fix:**
   - Discover opens on a photo-led feature that rotates through three stories.
   - "Closing soon" becomes a row of picture cards.
   - Each market card leads with its photo.
5. **The phone navigation has no icons**, and you can't search from the bar. **Fix:** a bottom bar with Markets, Search and Portfolio, each with an icon.
6. **The market page has no sense of place.** **Fix:** the market's photo as the page header, with the question set over it.
7. **The settled and sign-in pages are flat colour.** **Fix:** the source photo on the settled page; Danfo buses on the sign-in panel.
