# Aktiv!

A prediction market for Nigeria, built as a design engineer take-home for Busha. Yes-or-no questions, shares from ₦1 to ₦99 that pay ₦100 if you're right, sign-in with Busha.

- **`/app`** is the product: Discover, a market with its ticket, Portfolio, the settlement moment, and sign-in.
- **`/`** is the case study: research, an audit of Signal, the directions, the system, and every decision.

Everything here is demo data, and no real money moves. The only live inputs are the headlines on event markets.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck + tests
npm run build && npm run start
```

Node 20+. No environment variables are needed. On Vercel, link previews pick up the production address from `VERCEL_PROJECT_PRODUCTION_URL` automatically.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4: tokens live in `app/globals.css` `@theme`, mirrored in `lib/tokens.ts` |
| Motion | Motion (`motion/react`), React View Transitions, NumberFlow for numbers that spin |
| Type | TikTok Sans (open licence) via `next/font`; TTFs in `assets/fonts` for the share-card renderer |
| Icons | Phosphor, one family |
| Tests | Vitest |

## Where things are

```
app/
  app/                 the product (layout, Discover, market/[id], portfolio, settled, signin)
  api/call-card/       share-card image (1080 × 1350), also each market's link preview
  api/gist/[id]/       live headlines for event markets (Google News RSS, cached 15 min, no links out)
  page.tsx             the case study
  globals.css          design tokens (@theme) and the few global classes
components/
  aktiv/               product components (Ticket, Line, Feature, MarketCard, Gist, Share, …)
  process/             case-study components (motion scenes, demos, wipes)
lib/
  markets.ts           market data and the pricing maths (ask, bid, quote with price impact)
  lines.ts             the line each question draws, per market
  gist.ts              "Here's the gist" content (English)
  pcm-content.ts       questions and gist in Nigerian Pidgin
  i18n.tsx             English / Pidgin strings, provider and hook
  media.ts             photos and marks per market, with credits
  store.tsx            client state: prices ticking, wallet, positions, user
  tokens.ts            tokens for TypeScript (share cards, canvas, tests)
tests/                 pricing maths, token parity, content completeness, i18n, amount-field rules, listings, answers and takes
assets/fonts/          TTFs for server-rendered images
```

Process files (research, audits, decisions, the photo pipeline) live one level up, in `../process`.

## Design system

See [DESIGN.md](./DESIGN.md): tokens, type, the neutral-sides rule, the line instrument, motion rules, accessibility, Pidgin.

## Credits

- Photos: Unsplash (Unsplash License). Pages are listed per market in `lib/media.ts`. All of them were graded by `../process/photos/build_photos.py`.
- Bitcoin logo: Simple Icons (public domain). Club badges are drawn in kit colours, not the clubs' crests.
- TikTok Sans: Grilli Type with Contrast Foundry, SIL Open Font License.
- Live headlines: Google News RSS. They are shown as text only.
