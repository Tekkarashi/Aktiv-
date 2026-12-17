# Case study motion: references and plan (for Abdul's sign-off)

Abdul, 16 Dec: make the case study's motion "very peak". He'll post it on socials, so it has to impress people who scroll fast.
Today the page has one move: sections fade up as they enter, and the scribbles draw once. That's competent, and it's what every template does.

## References (opened in the browser pane)

| Site | What makes the motion work | What Aktiv! takes from it |
|---|---|---|
| Apple, AirPods Pro | Scroll is the timeline: a section pins and the story plays as you scroll, reversibly. One idea per screen. | Pinned chapters for the audit and the directions, scrubbed by scroll rather than triggered once. |
| Linear | Restraint. Text rises in short staggered lines, the product UI is the hero, and nothing moves without a reason. | Headline lines mask up word by word; the live product does the showing off. |
| Family (Benji Taylor) | Playful, physical springs; objects float and react to the pointer; every tap feels good. | Spring physics on the product frame (pointer tilt) and on the Figma cursor. |
| Rauno, /craft | Interaction is the content: every piece is something you can touch. | The demos stay live and touchable: the ticket, the wipes, the crowd. |
| Basement | Bold full-bleed moments, a custom loading-to-hero handoff, big type that animates on entry. | One big typographic moment per chapter, and a page intro. |

## The plan: seven moments, each with a reason

1. **Intro (1.2 s, once).** The Aktiv! "!" drops in like the bus's indicator, the Safaa page wipes up, and the hero headline rises line by line. *Why: a first impression for a social click, and it sets the pace.* Skipped under reduced motion and on return visits.
2. **Hero, live product.** The product frame tilts toward the pointer on a spring. Abdul's Figma cursor glides in, clicks **No**, and the ticket opens with No lit, showing that it works and that both sides are equal. *Why: the cursor is his signature, and it proves the product is live.*
3. **The category is a trading terminal.** The four competitor screenshots start as a stacked deck and fan out into the grid as you scroll (scrubbed). *Why: it shows "they all look the same" as motion.*
4. **The audit, pinned.** The Signal ticket stays pinned while the findings scroll past. Each finding draws its Uns circle on the exact spot in the screenshot (₦5.36, the missing ₦86, the 2%). *Why: each claim points at its evidence.*
5. **Three directions, one winner.** The styleframes sit side by side. As you scroll, A and C fade and slide away, and B scales up with a hand-drawn "Picked" stamp. *Why: the decision happens on screen.*
6. **Rounds two and three.** The before/after wipe sweeps across by itself once when it enters, then hands control to the reader. The photo-grade wipe does the same. *Why: no one misses the difference.*
7. **Numbers that land.** The Lighthouse table counts up, and Signal's and Aktiv!'s values grow as thin bars side by side. The decision log gets filter pills (All / Abdul / My calls) with a sliding highlight. *Why: the proof reads in a second, and the log becomes usable.*

Throughout:
- A thin Uns progress line under the nav, and the current section's link highlights as you scroll.
- One easing family (ease-out-expo from his brand).
- Animate transforms and opacity only.
- Under reduced motion, everything appears in its final state.

## Cost and guardrails

- Built with Motion (`useScroll`, `useTransform`, springs), already in the project. No GSAP or WebGL, so no new weight.
- Pinned sections only on desktop; phones get the same moments as in-view reveals, because pinning is fragile on mobile Safari.
- Re-run Lighthouse on `/` afterwards; the target is to keep it at or above 79 (it was 69–81 last pass).
