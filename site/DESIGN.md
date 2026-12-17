# Aktiv! design system: Night Danfo

A Lagos Danfo bus at night: a black body and one yellow light. This file covers the tokens, the rules and the reasons behind them. The full decision history is in `../process/decisions.md` and, in my voice, at the bottom of the case study.

## Principles

1. **A market must never nudge.** Yes and No look identical until you pick one. Your pick lights white, whichever side it is. No colour, size or order favours a side. The gist gives each side the same number of points; a test enforces this.
2. **Show reality next to opinion.** Every market draws its line: where the world is right now, next to what the crowd thinks.
3. **Every naira is accounted for.** The ticket shows shares × average price, what stays in your wallet, and the price impact before you buy.
4. **Keep people on the platform.** Context lives inside Aktiv!: headlines are text, never links out. The only outward action is sharing your own call, and that link brings people back.
5. **Motion explains.** Each animation answers one question: what changed, where did I come from, or did my action land.

## Tokens

Defined once in `app/globals.css` (`@theme`, which becomes Tailwind classes) and mirrored in `lib/tokens.ts` for code that can't read CSS (the share-card renderer, canvas, tests). `tests/tokens.test.ts` fails if the two drift apart.

| Token | Value | Use |
|---|---|---|
| `night` | #0A0A09 | the page |
| `card` | #141412 | every surface |
| `raised` | #1E1E1B | fields, chips, quiet buttons |
| `lift` | #282824 | hover on raised |
| `chalk` | #F4F2EA | type, and both Yes and No |
| `danfo` | #FFD21F | the brand and its accents: the main action, the line, payouts, live markers, a settled result. **Never a side.** |
| `ink` | #0A0A09 | type on yellow |
| `loss` | #FF6B5E | risk warnings and losses only |

Secondary text is chalk at 62% (`.mute`) or 56% (`.faint`). Both pass WCAG AA on `card`.

**Radii:** chips and pills are full; controls 16px; cards 24px; heroes and photo headers 28px.
**Depth:** three surface steps (night, card, raised) plus one top highlight on cards. No outlines for depth.

## Type

One family: **TikTok Sans**, using its width axis.
- **Scores** (`.score`): width 76%, weight 700, tabular figures, tight leading. The scoreboard look comes from the same family, condensed.
- **Text:** normal width, weights 400–600.
- It draws a real ₦. Of 1,081 Google Fonts families tested, 272 do; Geist, Manrope, DM Sans and Mona Sans don't.

## The line

Each question type gets an instrument that says itself in words:

| Kind | Example | Shape |
|---|---|---|
| threshold | naira, petrol, inflation, Bitcoin $120K, fintech | a track with named Yes and No zones, one yellow tick for the line, a "Now" dot, a bracket for the distance left |
| count | sold-out shows | steps: "Sold out", "Sold out", "Yes at 3" |
| hour | Bitcoin this hour | the live price against the 5 PM line, with the zone above it named Yes |
| match | Arsenal v United | the score, with the rule ("A draw is No") |
| field | Grammy nominees | one microphone per nominated act |
| season | rain on New Year's Eve | No and Yes zones, the dot in the dry side |

Every instrument has the same height at each size, so scores and buttons line up across a row of cards.

## Inputs and "New"

Every text field uses `.field` (`app/globals.css`). The frame takes one focus ring, and the input inside never draws its own. The global focus outline sits outside Tailwind's layers, so `outline-none` alone can't remove it; that's how the amount field ended up with two rings. A red ring and red hint mean the amount can't go through. Advice, such as a long shot, stays neutral.

The line under the amount always says something: what one share costs, or exactly why the amount fails. The rules live in `lib/ticket.ts` and are tested.

"New" is a small yellow pill (`components/aktiv/New.tsx`). It marks calls made just now, positions bought since your last visit, headlines under three hours old and newly listed markets. A dot on the Portfolio tab stays until you open it. Yellow never marks a side.

## Motion

- Easing: `--ease-out` (0.23, 1, 0.32, 1) for entries; springs for gestures and sheets.
- Feedback motion (presses, toggles, pills) stays under 300 ms. Presses scale to 0.97.
- Story moments run longer: the front page turning, the ticket sheet, settlement.
- Prices and balances spin (NumberFlow) instead of jumping. A card's question and score travel into the market page (View Transitions).
- Live ticks start only after the page has loaded and settled, and pause in background tabs.
- `prefers-reduced-motion`: no drift, no turning, and settlement jumps to the result.

## Language

English and Nigerian Pidgin (`lib/i18n.tsx`, `lib/pcm-content.ts`). The English string is the key, so a missing translation falls back to English instead of breaking. Market questions and the gist have Pidgin versions. Account, KYC and settlement rules stay in English on purpose: legal wording has to be exact, and the official sources publish in English. The choice is remembered per device, and `<html lang>` follows it.

## Accessibility

One `h1` per page. Labelled controls, with 44px minimum tap targets. AA contrast. Visible focus. The phone tab bar is icons only, but every icon has an accessible name. Lighthouse accessibility scores 100 on Discover, market pages and the case study.

## Images

Every market has a photo (Unsplash) and a mark: the Bitcoin logo, the Nigerian flag, or badges in each club's kit colours (crests are trademarks). Every photo goes through one grade in `../process/photos/build_photos.py`, run once offline: blacks settle into `night`, colour is pulled back 12% so nothing out-shouts the yellow, highlights are warmed, and they share one grain.
