/**
 * The line under the amount field: what the amount buys, or exactly why it can't (round 5).
 * Pure, so the rules are tested on their own (tests/ticket.test.ts). Returns an English key and its
 * values, which the ticket passes through t() for Pidgin. It is never empty, so the layout never jumps.
 */
export const MAX_ORDER = 1_000_000;

export type AmountHint = { key: string; vars: Record<string, string | number>; bad: boolean };

export function amountHint(o: {
  amount: number;      // what was typed, after the cap
  typed: number;       // what was typed, before the cap
  shares: number;      // whole shares the amount buys
  cost: number;        // what those shares cost
  wallet: number;
  signedIn: boolean;
  oneShare: string;    // the price of one share, formatted
  max: string;         // MAX_ORDER, formatted
}): AmountHint {
  if (o.signedIn && o.cost > o.wallet) return { key: "That's more than your wallet holds. Lower it, or tap Max.", vars: {}, bad: true };
  if (o.typed > MAX_ORDER) return { key: "One order tops out at {max}.", vars: { max: o.max }, bad: true };
  if (o.amount > 0 && !o.shares) return { key: "One share costs {p}. Put in at least that.", vars: { p: o.oneShare }, bad: true };
  return { key: "One share costs {p}. You get whole shares only.", vars: { p: o.oneShare }, bad: false };
}
