/**
 * Night Danfo design tokens, for code that can't read CSS variables
 * (the share-card renderer, the crowd canvas, tests).
 *
 * The CSS side lives in `app/globals.css` (`@theme`) and is what Tailwind turns into classes
 * (`bg-night`, `text-danfo`, `ease-[var(--ease-out)]` …). `tests/tokens.test.ts` checks that the two
 * agree, so a colour can't drift in one place and not the other. See DESIGN.md for when to use what.
 */
export const tokens = {
  color: {
    night: "#0A0A09",     // the page
    card: "#141412",      // every surface
    raised: "#1E1E1B",    // fields, chips, quiet buttons
    lift: "#282824",      // hover on raised
    chalk: "#F4F2EA",     // type, and both Yes and No
    danfo: "#FFD21F",     // the brand and its accents; never a side
    danfoDeep: "#EDBF00", // pressed yellow
    ink: "#0A0A09",       // type on yellow
    loss: "#FF6B5E",      // risk and losses only
  },
  /** The case-study frame (Tekkarashi's portfolio brand), not the product. */
  frame: {
    safaa: "#F5F0E8",
    qarar: "#141210",
    uns: "#C07B58",
    unsDeep: "#9A5A3B",
    balagha: "#8B6F4E",
  },
  radius: { chip: 9999, control: 16, card: 24, hero: 28 },
  ease: {
    out: "cubic-bezier(0.23, 1, 0.32, 1)",
    inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
    drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  },
  /** Feedback motion stays under 300 ms; story moments (sheets, the feature, settlement) may run longer. */
  duration: { press: 160, feedback: 250, sheet: 500, story: 700 },
  /** Opacity steps of chalk used for secondary text. */
  text: { mute: 0.62, faint: 0.56 },
} as const;

export type Tokens = typeof tokens;
