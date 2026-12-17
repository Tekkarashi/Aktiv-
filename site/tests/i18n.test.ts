import { describe, expect, it } from "vitest";
import { fill, pcm, translate } from "@/lib/i18n";

const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("Pidgin strings", () => {
  it("keep every placeholder of their English key", () => {
    for (const [en, pg] of Object.entries(pcm)) expect(holes(pg), en).toEqual(holes(en));
  });
  it("are never empty", () => {
    for (const [en, pg] of Object.entries(pcm)) expect(pg.trim().length, en).toBeGreaterThan(0);
  });
  it("fall back to English for anything not translated", () => {
    expect(translate("pcm", "A brand new sentence")).toBe("A brand new sentence");
  });
  it("fill placeholders", () => {
    expect(fill("Buy {n} {side} shares", { n: 3, side: "Yes" })).toBe("Buy 3 Yes shares");
    expect(translate("pcm", "Call it")).toBe("Call am");
  });
});
