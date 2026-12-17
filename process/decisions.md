# Decision log

These are Abdul's calls, in order. The agent proposes options and Abdul decides.

| # | When | Decision | Why |
|---|---|---|---|
| 1 | 16 Dec, after research | Build an **original prediction-market brand**, not a Signal redesign. Use Signal's real model: YES/NO, ₦0–₦100 shares, Busha login. | It shows independent product thinking without redesigning the CEO's live product, while staying compatible with how Busha actually runs prediction markets. |
| 2 | 16 Dec | Present the **process page in the Tekkarashi portfolio brand**. The product keeps its own brand inside the frame. | The process belongs to the designer, and the product belongs to its users. |
| 3 | 16 Dec | **Pages:** Discover, Market + trade, Portfolio, Resolution moment, plus anything else that strengthens the submission. | Together they cover the full loop: find a market, form a view, hold a position, and see the truth land. |
| 4 | 16 Dec, after styleframes | The product is named **Aktiv!** | Abdul's call. |
| 5 | 16 Dec | Before choosing a direction, run a **full audit of Signal by Busha** against best practice. The design has to beat it on every measurable standard. | The direction should answer real gaps, not taste alone. |
| 6 | 16 Dec, after audit | Direction **B, Danfo scoreboard**, with the **crowd simulation only on the resolution page**. | B is the most distinctive look in a category where everything looks alike, and it fits the name Aktiv!. The scoreboard makes price and probability one number. The crowd is saved for the most emotional moment. |
| 7 | 16 Dec, build | **Discover and market pages:** YES/NO buttons show the ₦ price of a share, the score shows the chance, and promos are dropped. | Fixes audit findings 5 and 8. On a phone, the first market's buttons sit on the first screen. |
| 8 | 16 Dec, build | **The trade ticket opens on ₦1,000** with presets. Chance and payout get equal weight, every naira is accounted for, and a warning appears when price impact is above 5% or the chance is under 15%. | Fixes audit findings 1, 2, 3 and 6. |
| 9 | 16 Dec, build | **The resolution page:** the source is read, then the verdict stamps on, the losing crowd falls away, the winners spell the outcome, and the payout rolls in. | Settlement is the moment people remember. It also proves the rule was followed. |
| 10 | 16 Dec, after reviewing the first build | **Keep the Danfo colours (yellow, black, white), but make it premium.** Change the typeface after research, make every screenshot sharp, add sign-in pages, and use a scroll wheel instead of typing for date of birth. Run a visual audit first. | "UX is covered, UI not so much." The UI, the motion and the screenshots have to match the thinking. See `visual-audit.md`. |
| 11 | 16 Dec, round 2 | **The fonts in the first specimen weren't good enough. Broaden the search, research how prediction markets should be designed, and keep comparing against Polymarket, Kalshi and Signal until it's clearly better.** | Abdul doesn't want "Signal with added touches". See `research-round2.md`. |

### Calls made inside Abdul's brief (my calls, for him to accept or overturn)

| # | When | Call | Why |
|---|---|---|---|
| 12 | Round 2 | **TikTok Sans** (Grilli Type with Contrast Foundry, open licence). Its width axis gives condensed scores and normal reading text from one family. | Measured on 42 sites: the premium money brands use a foundry grotesk in more than one width; prediction markets default to Inter. Of 1,081 Google families, 272 draw a real ₦, and this is one of them, with tabular figures. |
| 13 | Round 2 | **Night Danfo.** Black surfaces, with yellow kept for four things only: YES, the live price, the main action and the line. One solid-yellow lead card per page. | A page of yellow reads as a poster. One yellow light on a black board reads as a bus at night, and as premium. |
| 14 | Round 2 | **The Line.** Every market shows where reality is now against the line its question draws, next to the crowd's chance. Each question type gets its own instrument: threshold track, count pips, hourly price against 5 PM, match score, field, season. | Polymarket, Kalshi and Signal show only the crowd. Audit finding 7: the thing being predicted is missing. |
| 15 | Round 2 | **Browse without an account; sign in to buy.** Continue with Busha carries a verified name and date of birth across. The email route uses the date wheel, with a "type it instead" escape. | The best date picker is the one you skip. KYC gates the trade, not the browsing. |
| 16 | Round 2 | **Motion:** numbers spin instead of jumping (NumberFlow), the question and score morph from card to market page (React View Transitions), the trade ticket is a draggable bottom sheet on phones, and the scrolling ticker is gone. | Every animation answers a question: what changed, where did I come from, did my action land. |

## Round 3

| # | When | Decision | Why |
|---|---|---|---|
| 17 | 16 Dec, round 3 | **Compare on visual quality, not just hierarchy.** Find references on curated sites (Dribbble, Cosmos, Awwwards) as well as known products, including the Dribbble shot Abdul sent. | Round 2 won on hierarchy, but it still looked bare and "typical", like a trading dashboard. |
| 18 | 16 Dec, round 3 | **Add imagery everywhere:** photos, logos and icons. Bitcoin markets use the Bitcoin logo. | "It's just bland, there are no images." Signal, Polymarket and Kalshi all use pictures. |
| 19 | 16 Dec, round 3 | **YES and NO are visually neutral everywhere.** | Colouring one side is a psychological nudge toward it. Signal leaves both sides neutral. |
| 20 | 16 Dec, round 3 | **A real mobile navigation bar.** | Markets and Portfolio need to be one thumb away on phones. |

### Round 3 calls made inside Abdul's brief

| # | Call | Why |
|---|---|---|
| 21 | **A photo for every market (Unsplash, free licence), and a mark beside each question.** Bitcoin uses its logo (public domain, Simple Icons). Nigerian numbers use the flag. Football uses badges in the clubs' kit colours. | Club crests are trademarks, so the badges name the clubs in their colours instead. Photos make each market a story you recognise before you read it. |
| 22 | **Discover opens on a feature that rotates through three stories, photo first.** It turns every 7 seconds, pauses while you point at it or focus it, stops for good once you pick one, and you can swipe it on a phone. It never turns under reduced motion. | It replaces the yellow card. The front page should feel like a front page, not a list of equal boxes. |
| 23 | **Neutral sides in practice:** both buttons are the same translucent white. In the ticket, your choice lights white whichever side it is. Portfolio chips are the same for both sides. The line's YES zone is hatched in white. The crowd stays white until the source has spoken, and only then do the winners turn yellow. | Yellow now means the brand, the main action, the line, and a result that is already settled. It never means "pick this". |
| 24 | **Phosphor icons, one family:** categories, navigation, back buttons, empty states. The phone tab bar is Markets, Search and Portfolio, with labels. | Icons let you scan without reading, and Search on the bar answers "where's search" on a phone. |
| 25 | **The photo carries across:** a card's photo becomes the market page's header (React View Transitions). Photos zoom gently on hover, and the feature drifts slowly while it holds. | Motion that says where you came from and where you are. |

### Round 3, second pass

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 26 | 16 Dec | Push the market page and the photos further, and audit everything for AI tells first. | Abdul | The market page was still a stack of panels, some photos weren't Lagos, and the work must not look AI-made. |
| 27 | 16 Dec | Swap generic stock for Lagos photos: a tomato stall for inflation, the Lekki-Ikoyi bridge at night for fintech, Lagos traffic full of Danfos for sign-in, a December party, a Nigerian performer. Skip the #EndSARS protest photos that come up under "Nigeria", which would be wrong on a betting app. | My call | Recognisable places make each market a local story. |
| 28 | 16 Dec | One grade for every photo (`process/photos/build_photos.py`): blacks settle into the page colour, colour pulled back 12%, warm highlights, shared grain. It runs at build time. | My call | Twelve photographers read as one shoot, and nothing out-shouts the yellow. Zero runtime cost. |
| 29 | 16 Dec | The market page: score and line move onto the photo; the stats become an icon row on the chart; settlement becomes three steps; the share is drawn (₦100 split between Yes and No, plus the ₦2 spread); latest calls (demo activity) slide in as the price moves. | My call | It tells the story in order: what's asked, what people think, what's happening, how it ends, what you're buying. |
| 30 | 16 Dec | Case study cleaned of AI tells: no numbered eyebrows, no dash bullets or dot separators, no "Step 1–6", and round three no longer copies round two's layout. | My call | Each pattern was checked across the product and the case study, then fixed. |

### Round 3, third pass

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 31 | 16 Dec | The lines look weird: explain them, or change them if they aren't needed. Then build the motion plan for the case study. | Abdul | He couldn't read the line; the case study will be posted on his socials. |
| 32 | 16 Dec | The line stays (it's the one thing competitors don't show), but now it says itself in words: named Yes and No zones in one neutral, one yellow tick, a "Now" tag, and a bracket for the distance left. Counts, nominees, rain and the hourly chart follow the same language. | My call | The hatching read as "loading" and the double stripe as a pause icon. |
| 33 | 16 Dec | Case study motion, from references opened in the browser pane (`process/motion/plan.md`): a CSS intro, word-by-word headline, a hero demo where the cursor picks No, a competitor deck that deals out, a pinned audit that circles each finding's evidence, the directions pick, auto-sweeping wipes, count-up measurements, a filterable decision log, a sticky nav with a progress line. | My call | Each moment shows something the text claims. Scroll scenes run on desktop only; reduced motion shows everything at rest. |

### Round 3, fourth pass

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 34 | 16 Dec | The case study reads in my voice: "I told my agents", never "you asked me". The log labels calls "Me", "Built to my targets" and "My agents, on my brief". | Me | It's my report, posted under my name. |
| 35 | 16 Dec | Motion with no restraints: 3D reveals that replay both ways, a hero that tips back as you scroll and has market chips floating around it, a 3D deck, directions that turn away in 3D, a 3D ring of the Lagos photos, magnetic buttons, wipes you drag anywhere, and a hero demo on springs (hover, press, ripple, then a sheet rises). | Me (built by my agents) | The first pass felt stiff and played once. |
| 36 | 16 Dec | No dash-like list markers, not even drawn rules. A marker must mean something (a check for what was fixed, an arrow for what's next) or there is none. | Me | I flagged dashes as an AI tell; drawn dashes are the same tell. |

### Round 3, fifth pass

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 37 | 16 Dec | Add "Here's the gist": short, spicy context on every market, live where possible, to jog memory and stir a decision. | Me | Prediction markets live on argument; Aktiv! read like a spreadsheet. |
| 38 | 16 Dec | The gist: a one-line hook; the case for Yes and for No in identical boxes; three live headlines (Google News RSS, English-language outlets, cached 15 min); and demo activity for this hour. The hook also appears on cards and the front page. | My agents, on my brief | Polymarket hides an AI paragraph behind a tab, Kalshi has chat at the bottom. Equal weight per side keeps the neutral-sides rule. X has no free API, so live news comes from Google News. |

### Round 4

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 39 | 17 Dec | Audit every product screen for UI errors and fix them one by one; phone tabs icons only; nothing in the gist links out; check every case-study claim; build Share your call and Pidgin mode only; make the engineering solid. | Me | Engineering role: the core matters more than more features. |
| 40 | 17 Dec | 13 audit fixes (`process/audit-ui-round4.md`). Live headlines only on event markets. | My agents, on my brief | Real headlines quoted real prices next to the demo's made-up prices. |
| 41 | 17 Dec | Share card (server-rendered, phone share sheet, link previews). Pidgin for the whole product, with rules in English. | My agents, on my brief | Group chats spread calls; Pidgin is how many people argue football and money. |
| 42 | 17 Dec | Token source plus typed mirror with a parity test; 25 tests; `npm run check`; DESIGN.md; README. | My agents, on my brief | Reviewable, trustworthy code. |

### Round 5

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 43 | 17 Dec | Fix the amount field's details from researched references; hold the hero demo until you scroll past it; mark new entries; another full UI pass. | Me | The ticket is where money moves. |
| 44 | 17 Dec | Shared `.field` style (single focus ring, root cause in `globals.css`); hint line with wallet, cap and minimum rules (`lib/ticket.ts`, 6 tests); Max; clear; select-on-focus; Enter buys; button says "Put in at least ₦59" below one share. | My agents, on my brief | `process/research-round5.md`. |
| 45 | 17 Dec | "New" pills (calls, positions, headlines under 3 h, new markets) and a Portfolio tab dot; hero demo transform starts at 8% past its top; no orphan card in the markets grid (3, 3, 2, 2); long-shot note is a neutral callout, red stays for blocked amounts. | My agents, on my brief | Polymarket's New pill; full UI pass. |


### Round 6

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 46 | 17 Dec | 30 markets, some with more than two answers; takes on every market; newest first; carousel always moving and showing the 3 newest; no line over a word; more premium. | Me | Kalshi's comment feed; a market people only enter and leave is boring. |
| 47 | 17 Dec | Multi-answer model (`Outcome`, price key `market~outcome`, ranges keep their order, the extra on Yes prices explained); takes (`lib/takes.ts`): links refused, neutral badges from real positions, track record from 5 calls, best case per side pinned at equal size, Top/Newest, holders-only filter. | My agents, on my brief | `process/research-round6.md`. |
| 48 | 17 Dec | Listing times drive the grid order and the carousel (`lib/feed.ts`, tested with a simulated CMS entry); carousel never stops by itself and has a pause button; Bitcoin hourly labels in a side gutter; dark glass under line tracks; card edge, depth and hover lift; nav centred. | My agents, on my brief | User screenshots; full screen review. |

### Round 7

| # | When | Decision | By | Why |
|---|---|---|---|---|
| 49 | 17 Dec | Yes, No or an answer on a card shows the payout in place; the rest of the card opens the market. Recheck every Signal finding. | Me | How Polymarket and Kalshi behave; I need to defend each finding on a call. |
| 50 | 17 Dec | `QuickCall` panel on cards and the carousel (carousel holds while open). Findings rewritten in plain words with an "In Aktiv!" line and their own screenshots; finding 7 corrected after a live recheck; slowness re-rated M. Lighthouse re-run: Discover 51 (was 54), market page 54. | My agents, on my brief | `process/audit.md`, "Rechecked 17 Dec 2026". |
| 51 | 17 Dec | Grade the project as a judge would, then fix what that found. | Me | Lighthouse scored accessibility 100; axe still found 63 problems on four pages. |
| 52 | 17 Dec | axe fixes (card answer labels, one main region on sign-in, audit contrast). Thinner niche long shots so the impact warning is reachable; "If you sell straight back" row and spread note; impact line in the card panel. Speed: off-screen cards use `content-visibility`, numbers are text until they change. Playwright suite (28 checks, axe on 7 pages) in `site/e2e/`. Discover 51 → 55, LCP 5.2 → 4.5 s; market page 58. | My agents, on my brief | `site/e2e/`, `process/audit/lh-r7d-*.json`. |
| 53 | 17 Dec | Cut the case study from 26 screens and 5,556 words to 16 and about 2,700: a short version up top, H findings in full and M findings on a tap, rounds 2 and 3 merged around the before/after, the repeated "Each fix answers a finding" section removed, the log opening on ten of my calls. | Me | A founder reads the top and the results; the detail stays one tap away. |
| 54 | 17 Dec | Measure both sites live on the same connection (Aktiv! on aktiv-two.vercel.app), and reword the results to lead with accessibility; speed is "what a prototype allows, not a win". Live medians: Signal 31 / 86 / 79 / 100, LCP 11.6 s; Aktiv! 57 / 100 / 100 / 100, LCP 4.0 s. | Me | About 2.7 s of Signal's blocking time is marketing and analytics tools a live business runs. `process/audit/live-17dec-*.json`. |
| 55 | 17 Dec | Case study feel: Lenis smooth scroll (lerp 0.1) on the case study and in the app, every section heading centred with a word-by-word rise, chapters in the four portfolio colours only (Qarar, Uns, Balagha, Safaa) meeting on a scrubbed slant, the three calls as an auto-advancing chapter over market photos with live product panels in frosted glass, and the hero cursor driving the card's real quick payout. | Me | The page should feel as considered as the product. The old cursor script still targeted links that became buttons in round 7, so it sat parked. |
