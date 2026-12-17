import { describe, expect, it } from "vitest";
import { markets, settled } from "@/lib/markets";
import { gists } from "@/lib/gist";
import { media } from "@/lib/media";
import { pcmGists, pcmQuestions } from "@/lib/pcm-content";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe("every market is complete", () => {
  it("has a photo, a mark and a square thumbnail on disk", () => {
    for (const m of markets) {
      const md = media[m.id];
      expect(md, m.id).toBeDefined();
      expect(existsSync(join(__dirname, "../public", md.img)), md.img).toBe(true);
      expect(existsSync(join(__dirname, "../public", md.thumb)), md.thumb).toBe(true);
    }
  });

  it("has a gist in English and in Pidgin", () => {
    for (const m of markets) {
      expect(gists[m.id], m.id).toBeDefined();
      expect(pcmGists[m.id], m.id).toBeDefined();
      expect(pcmQuestions[m.id], m.id).toBeTruthy();
    }
    expect(pcmQuestions[settled.id]).toBeTruthy();
  });

  // The neutral-sides rule, applied to words: the gist gives Yes and No the same number of points.
  it("gives both sides of every gist equal weight", () => {
    for (const [id, g] of Object.entries(gists)) expect(g.yes.length, id).toBe(g.no.length);
    for (const [id, g] of Object.entries(pcmGists)) {
      expect(g.yes.length, id).toBe(g.no.length);
      expect(g.yes.length, `${id} pcm vs en`).toBe(gists[id].yes.length);
    }
  });

  it("only event markets pull live headlines (price markets would contradict the demo's prices)", () => {
    const priceMarkets = ["naira-1450", "btc-6pm", "btc-120k", "petrol-1100", "inflation-15", "fintech-100m"];
    for (const id of priceMarkets) expect(gists[id].news, id).toBeNull();
  });

  it("writes Yes and No in title case in product copy", () => {
    for (const m of markets) expect(m.settles.rule).not.toMatch(/\b(YES|NO)\b/);
  });
});
