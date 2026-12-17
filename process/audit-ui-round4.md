# Product UI audit, round 4 (16 Dec)

Every product screen was captured at 1440 desktop and 390 phone (all ten markets, Discover, portfolio, result, sign-in) and read item by item.
Severity: **H** looks broken or misleads, **M** inconsistency someone will notice, **L** polish.

| # | Sev | Where | Problem | Fix |
|---|---|---|---|---|
| 1 | H | Rain market line (card, page, phone) | The "Now" dot sits on top of "No: stays dry", so the label reads "No: st●dry". | Move the dot clear of the label and shorten the label. |
| 2 | H | Gist, price markets | Live headlines contradict the demo's own prices: "Bitcoin slides toward $42K" next to our $112,905; real naira rates next to our ₦1,462. | Live headlines only on event markets (football, concerts, Grammys, weather), where they can't clash with a demo price. |
| 3 | H | Gist | Headlines link out to other sites, which pulls people off the platform. | Headlines stay as text inside Aktiv!: no links, no outbound arrows. |
| 4 | H | Market header | The price-move arrow ("▼ 1") sits after "No: 49%", so it reads as No moving when it is Yes. | Put the move next to the score it belongs to. |
| 5 | M | Phone, line headers | "Official rate now ₦1…" and "4 Nigerian acts nomina…" are cut off with an ellipsis. | Let the header wrap onto two lines instead of truncating. |
| 6 | M | Cards, Discover grid | Scores in the same row sit at different heights, because each line type is a different height. | Give every line instrument the same height, so scores and buttons align across a row. |
| 7 | M | Count line (Detty December) | Boxes read "Show 1", "Show 2", "Yes here": "Show" reads as a button. | "Sold out", "Sold out", "Yes at 3". |
| 8 | M | Nominee line (Grammys) | "Nominee 1 … Nominee 4" boxes say nothing a reader can use. | One microphone per nominated act, with the rule in words. |
| 9 | M | Copy, everywhere | "YES"/"NO" in capitals in some places (rules, "A draw is NO", "so YES") and "Yes"/"No" in others. | "Yes" and "No" everywhere, matching the buttons. |
| 10 | M | Chart | The chart always spans 0–100%, so a 12% market is a flat line hugging the floor with an empty box above it. | Scale the chart to the data, with gridlines that follow. |
| 11 | M | Phone tab bar | Icons with labels. Abdul's call: icons only, like Instagram. | Icons only, with accessible names. |
| 12 | L | Result page | "It's a yes" in lower case, while the rest of the product writes "Yes". | "It's a Yes". |
| 13 | L | Discover grid | Cards far down the page skip rendering until scrolled to (`content-visibility`), which risks a blank flash and fooled full-page captures. | Remove it; the grid is ten cards. |
EOF
echo ok
**Status, 17 Dec:** all 13 fixed and checked by recapture.
- On phone and desktop, the scores in each card row now sit at the same height (469 px and 1123 px).
- The rain line's dot sits clear of its label.
- The gist has no links.
- Lighthouse accessibility, best practices and SEO score 100 on Discover, a market, Portfolio and the case study.

## 14. Missed in the first pass, caught by Abdul

**"What you're buying" bar merged "Yes" and its price.** The Yes and No segments were drawn to scale with their labels inside, so on a long-shot market (Yes at ₦7 to ₦9) the Yes segment was too narrow for its own label and price, and they ran together as "Yes₦7".
Fixed: the labels now sit above the bar, pinned to its two ends, and the bar stays to scale underneath.

Why the first pass missed it: I reviewed screenshots by eye, and the bug only shows on the few markets priced under about 12%.
After this I ran an automated sweep on all 14 product screens, desktop and phone, English and Pidgin. It flags text from two elements touching on one line, and text clipped by its box. The only flags left are false positives: fixed bottom bars over scrolled text, line-clamped headlines, and screen-reader-only labels.
