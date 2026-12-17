import { describe, expect, it } from "vitest";
import { amountHint, MAX_ORDER } from "@/lib/ticket";
import { pcm } from "@/lib/i18n";

const base = { amount: 1000, typed: 1000, shares: 16, cost: 992, wallet: 24_600, signedIn: true, oneShare: "₦59", max: "₦1,000,000" };

describe("amount field hint", () => {
  it("says what one share costs when the amount is fine", () => {
    const h = amountHint(base);
    expect(h.bad).toBe(false);
    expect(h.vars.p).toBe("₦59");
  });
  it("flags more than the wallet holds, only when signed in", () => {
    expect(amountHint({ ...base, cost: 30_000 }).bad).toBe(true);
    expect(amountHint({ ...base, cost: 30_000, signedIn: false }).bad).toBe(false);
  });
  it("flags an amount below one share", () => {
    const h = amountHint({ ...base, amount: 20, typed: 20, shares: 0, cost: 0 });
    expect(h.bad).toBe(true);
    expect(h.key).toMatch(/at least/);
  });
  it("says when an order hits the cap", () => {
    expect(amountHint({ ...base, typed: MAX_ORDER + 1, amount: MAX_ORDER, wallet: 2e6, cost: 999_000 }).key).toMatch(/tops out/);
  });
  it("an empty field is calm, not an error", () => {
    expect(amountHint({ ...base, amount: 0, typed: 0, shares: 0, cost: 0 }).bad).toBe(false);
  });
  it("every hint has a Pidgin line", () => {
    const cases = [base, { ...base, cost: 30_000 }, { ...base, amount: 20, typed: 20, shares: 0, cost: 0 }, { ...base, typed: MAX_ORDER + 1 }];
    for (const c of cases) expect(pcm[amountHint(c).key], amountHint(c).key).toBeTruthy();
  });
});
