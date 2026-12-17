import { describe, expect, it } from "vitest";
import { ask, bid, history, markets, quote, SPREAD } from "@/lib/markets";
import { gap, lines } from "@/lib/lines";

// The money maths behind the ticket. These are the promises the case study makes about "every naira".
describe("prices", () => {
  it("Yes + No always costs ₦100 plus the spread", () => {
    for (let mid = 2; mid <= 98; mid++) expect(ask(mid, "yes") + ask(mid, "no")).toBe(100 + SPREAD);
  });

  it("you can always sell for less than you can buy", () => {
    for (let mid = 2; mid <= 98; mid++) {
      expect(bid(mid, "yes")).toBeLessThan(ask(mid, "yes"));
      expect(bid(mid, "no")).toBeLessThan(ask(mid, "no"));
    }
  });

  it("prices stay between ₦1 and ₦99", () => {
    for (const mid of [0, 1, 50, 99, 100]) {
      expect(ask(mid, "yes")).toBeLessThanOrEqual(99);
      expect(bid(mid, "no")).toBeGreaterThanOrEqual(1);
    }
  });
});

describe("the ticket's quote", () => {
  const m = markets[0];

  it("accounts for every naira: cost plus change equals what you put in", () => {
    for (const amount of [500, 1000, 5000, 10000, 123456]) {
      const q = quote(m, m.yes, "yes", amount);
      expect(q.cost + q.change).toBeCloseTo(amount, 2);
      expect(q.change).toBeGreaterThanOrEqual(0);
    }
  });

  it("pays ₦100 per whole share", () => {
    const q = quote(m, m.yes, "no", 1000);
    expect(Number.isInteger(q.shares)).toBe(true);
    expect(q.payout).toBe(q.shares * 100);
  });

  it("a bigger order moves the price against you (price impact)", () => {
    const small = quote(m, m.yes, "yes", 1000);
    const big = quote(m, m.yes, "yes", 500000);
    expect(big.avg).toBeGreaterThan(small.avg);
  });

  it("a big order in a thin market crosses the 5% warning; a normal one doesn't", () => {
    const thin = markets.find((x) => x.id === "inflation-15")!; // ₦12,000 moves it ₦1
    expect(quote(thin, thin.yes, "yes", 50000).impact).toBeGreaterThan(0.05);
    expect(quote(m, m.yes, "yes", 1000).impact).toBeLessThan(0.05);
  });

  it("an empty order buys nothing", () => {
    expect(quote(m, m.yes, "yes", 0).shares).toBe(0);
  });
});

describe("price history", () => {
  it("is deterministic, so the server and the browser draw the same chart", () => {
    for (const m of markets) expect(history(m)).toEqual(history(m));
  });
  it("ends at the current price and never leaves 2–98%", () => {
    for (const m of markets) {
      const h = history(m);
      expect(h.at(-1)).toBe(m.yes);
      for (const v of h) { expect(v).toBeGreaterThanOrEqual(2); expect(v).toBeLessThanOrEqual(98); }
    }
  });
});

describe("the line", () => {
  it("every market has one", () => {
    for (const m of markets) if (!m.outcomes) expect(lines[m.id], m.id).toBeDefined();
  });
  it("says which side of the line reality is on", () => {
    const naira = lines["naira-1450"];
    if (naira.kind !== "threshold") throw new Error("naira-1450 should be a threshold line");
    expect(gap(naira)).toMatchObject({ onYes: false, text: "₦12 to go" });
  });
});
