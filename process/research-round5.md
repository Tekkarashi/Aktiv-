# Round 5 research: the amount field, new-entry markers, small UI touches

Abdul flagged the amount field ("You put in"): two yellow rings that don't line up. I looked at how money apps build this field and how live products mark new things, then fixed the root cause and added the details those products share.

## What I looked at (browser pane, 17 Dec 2026)

| Reference | What it does well |
|---|---|
| Revolut, "Animated amount input" (Dribbble, Revolut's own team) | The amount is the field: big digits, currency symbol in a quieter tone, no box drawn round it, one caret. A short line under it says what the amount means ("No fees"). The source account and its balance sit right under the amount, and quick amounts sit above the keypad. |
| Polymarket, market page and nav | "New" is a small pill next to the thing that's new (the Compute category). Live state is a red dot and nothing else. Prices sit inside the buttons you press. |
| Polymarket trade panel (from earlier rounds; the sheet needs a log-in now) | Amount on the right, label on the left, quick-add chips, "To win" given the same weight as the amount. |
| Dribbble, "trade amount input mobile" | Most shots repeat Revolut's pattern. None draws two focus rings. |

## What was wrong in ours

1. **Two rings.** The global keyboard-focus outline in `globals.css` isn't in a CSS layer, so it beat Tailwind's `outline-none`. The input drew its own outline (3px out) inside the wrapper's ring. The same bug affected the market search and every sign-in field.
2. **The field said nothing back.** If you typed more than your wallet holds, only the buy button changed. Below one share's price, the button just said "Enter an amount".
3. **No way to see or use your balance** from the ticket.
4. **Typing over the amount** meant deleting "1,000" first.

## What I changed, and which reference it comes from

| Change | Source |
|---|---|
| One shared `.field` style: the frame takes the focus ring, the input inside never draws one. Used by the amount, the search and every sign-in field. | Root-cause fix |
| ₦ in a quieter tone than the digits; yellow caret. | Revolut |
| A line under the field that always says what the amount buys ("One share costs ₦59. Whole shares only.") and turns red with the reason when it can't ("That's more than your wallet holds"). | Revolut's "No fees" line |
| Wallet balance with a Max button above the field. | Revolut's account chip |
| Clear button inside the field; tapping the field selects the amount so you can type over it; Enter buys. | Common to all three |
| "New" pills on new calls in the activity list, new positions, fresh headlines and newly listed markets; a dot on the Portfolio tab until you open it. | Polymarket's "New" pill |
| The buy button names the fix when it can't buy ("Put in at least ₦59", "Not enough in your wallet"). | Polymarket trade panel |
| Long-shot advice in a neutral callout with an info icon; red only for amounts that can't go through. | Full UI pass |
| Markets grid with no orphan: 10 cards read 3, 3, 2, 2 on desktop. | Full UI pass |

