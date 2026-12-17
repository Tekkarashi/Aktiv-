# AI-tell audit, round 3 second pass (16 Dec)

Abdul's brief: "Nothing generic, nothing that looks AI-made." I checked the product (`/app`) and the case study (`/`) against the
patterns that give generated work away (the design-taste-frontend checklist plus what I saw in the captures).
Mechanical checks were run with grep on the source.

| Tell | Where | Found | Fix |
|---|---|---|---|
| A numbered eyebrow above every section ("01 · The brief") | Case study | 12 | Removed. The headlines carry the sections, and the nav already orients. |
| Hero eyebrow strung together with middle dots | Case study | 1 | "Design engineer take-home for Busha, 16 Dec 2026" |
| Em-dashes used as bullets | Case study | 7 | First pass swapped them for short drawn rules, which still read as dashes (Abdul caught it). Now: the brief list has no marker, the fixes list uses a check, the next-steps list an arrow. |
| Middle dots as general-purpose separators | Case study | 20 | Commas or full stops. Kept only in page titles and the product footer. |
| "Step 1 … Step 6" labels | Case study, How I work | 6 | Dropped; the verbs are the labels. |
| The same layout twice in a row (three boxed cards plus a full-width image) | Rounds 2 and 3 | 2 | Round 3 now opens on a drag-to-compare wipe; its three points are ruled columns, not boxes. |
| Copy that contradicts the system ("Chalk: Type and NO", "Danfo: YES…") | Case study, palette | 3 | Rewritten to the neutral-sides rule. |
| Generic stock photos (any stadium, any concert, any city) | Product | 5 | Lagos photos, one shared grade. |
| A product page that is a stack of same-weight panels | Market page | 1 | Restructured (decision 29). |
| A glyph used as an icon (⇆) | New wipe control | 1 | Phosphor icon. |

Checked and kept, with the reason:
- **Chips on photos** (category, close time): these are functional labels in a product, as on Kalshi and Polymarket, not decoration on a marketing image.
- **The live dot:** it shows real state (an hourly market that is trading now), and only on those markets.
- **The decision log is long:** the brief asks for every decision, so it stays complete. Each row says who made the call.
