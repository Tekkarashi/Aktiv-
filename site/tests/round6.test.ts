import { describe, expect, it } from "vitest";
import { markets, openingPrices, resolveKey, legKey, ranked, lead, leaderOf, shown, type Market } from "@/lib/markets";
import { byNewest, featured, isNew, CAROUSEL_SIZE } from "@/lib/feed";
import { hasLink, seedTakes, records, RECORD_FROM } from "@/lib/takes";
import { gists } from "@/lib/gist";
import { lines } from "@/lib/lines";

const NOW = Date.UTC(2026, 11, 17, 12);

describe("listings: newest first, and the carousel follows them", () => {
  it("has thirty markets, five of them new", () => {
    expect(markets.length).toBe(30);
    expect(markets.filter((m) => isNew(m, NOW)).map((m) => m.id).sort()).toEqual(
      ["cbn-mpc", "election-2027", "grid-jan", "naira-jan29", "album-2027"].sort(),
    );
  });
  it("sorts newest first", () => {
    const ages = byNewest(markets, NOW).map((m) => m.age);
    expect(ages).toEqual([...ages].sort((a, b) => a - b));
  });
  it("features the three newest listings, never the hourly market", () => {
    const f = featured(markets, NOW);
    expect(f.length).toBe(CAROUSEL_SIZE);
    expect(f.map((m) => m.id)).toEqual(["election-2027", "grid-jan", "cbn-mpc"]);
    expect(f.some((m) => m.live)).toBe(false);
  });
  it("puts a market published from a CMS first, and keeps the carousel at three", () => {
    const cms: Market = { ...markets.find((m) => m.id === "nye-rain")!, id: "just-listed", age: 0 };
    const f = featured([...markets, cms], NOW);
    expect(f[0].id).toBe("just-listed");
    expect(f.length).toBe(3);
    expect(f.map((m) => m.id)).not.toContain("cbn-mpc");
    expect(byNewest([...markets, cms], NOW)[0].id).toBe("just-listed");
  });
});

describe("bigger markets", () => {
  const multi = markets.filter((m) => m.outcomes);
  it("there are seven, and each one's chances add up to 100", () => {
    expect(multi.length).toBe(7);
    for (const m of multi) expect(m.outcomes!.reduce((a, o) => a + o.yes, 0), m.id).toBe(100);
  });
  it("list their leader first, and the headline matches it", () => {
    const pr = openingPrices();
    for (const m of multi) {
      expect(ranked(m, pr)[0].o.id, m.id).toBe(leaderOf(m)!.id);
      expect(lead(m, pr).p, m.id).toBe(m.yes);
      // ranges keep their order on screen; the rest go most likely first
      if (m.ordered) expect(shown(m, pr).map((r) => r.o.id)).toEqual(m.outcomes!.map((o) => o.id));
      else expect(shown(m, pr)[0].o.id).toBe(leaderOf(m)!.id);
    }
  });
  it("give every answer its own price key, and keys resolve back", () => {
    const pr = openingPrices();
    for (const m of multi) for (const o of m.outcomes!) {
      const k = legKey(m.id, o.id);
      expect(pr[k], k).toBe(o.yes);
      expect(resolveKey(k)?.o?.id).toBe(o.id);
    }
    expect(resolveKey("naira-1450")?.o).toBeUndefined();
    expect(resolveKey("election-2027~nobody")).toBeUndefined();
  });
  it("draw no line (the answers are the picture); two-answer markets all have one", () => {
    for (const m of markets) {
      if (m.outcomes) expect(lines[m.id], m.id).toBeUndefined();
      else expect(lines[m.id], m.id).toBeDefined();
    }
  });
  it("only event markets pull live headlines", () => {
    for (const id of ["naira-jan29", "eth-5k", "usdt-1500", "dangote-900", "gdp-q4", "lagos-heat", "flutterwave-ipo"]) expect(gists[id].news, id).toBeNull();
  });
});

describe("takes", () => {
  it("refuse links and handles, and nothing else", () => {
    for (const bad of ["see https://x.co", "www.scam.ng", "go to aktiv-free.com now", "dm @naira_plug", "t.me/pump", "wa.me/234800"]) expect(hasLink(bad), bad).toBe(true);
    for (const ok of ["₦1,450 by Friday. CBN is selling.", "3.9% again, households aren't spending.", "Email me? No. Just a reason.", "Arsenal 2-1, mark it"]) expect(hasLink(ok), ok).toBe(false);
  });
  it("every market has takes, from both sides, with no links", () => {
    for (const m of markets) {
      const ts = seedTakes(m.id, NOW);
      expect(ts.length, m.id).toBeGreaterThanOrEqual(3);
      for (const t of ts) {
        expect(hasLink(t.text), t.text).toBe(false);
        expect(t.text.length).toBeLessThanOrEqual(280);
        if (t.holds?.outcome) expect(m.outcomes?.some((o) => o.id === t.holds!.outcome), `${m.id} ${t.holds.outcome}`).toBe(true);
      }
      if (!m.outcomes) {
        expect(ts.some((t) => t.holds?.side === "yes"), m.id).toBe(true);
        expect(ts.some((t) => t.holds?.side === "no"), m.id).toBe(true);
      }
    }
  });
  it("show a track record only from five settled calls", () => {
    for (const [, [right, of]] of Object.entries(records)) {
      expect(of).toBeGreaterThanOrEqual(RECORD_FROM);
      expect(right).toBeLessThanOrEqual(of);
    }
  });
  it("use no em dashes", () => {
    for (const m of markets) for (const t of seedTakes(m.id, NOW)) expect(t.text).not.toMatch(/—/);
  });
});
