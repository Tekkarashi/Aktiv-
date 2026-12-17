import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { tokens } from "@/lib/tokens";

// lib/tokens.ts (for TypeScript) and app/globals.css @theme (for Tailwind) must describe the same system.
const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8");
const cssVar = (name: string) => css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim();
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

describe("design tokens", () => {
  it("product colours match the CSS theme", () => {
    for (const [k, v] of Object.entries(tokens.color)) expect(cssVar(`color-${kebab(k)}`)?.toUpperCase(), k).toBe(v.toUpperCase());
  });
  it("frame colours match the CSS theme", () => {
    for (const [k, v] of Object.entries(tokens.frame)) expect(cssVar(`color-${kebab(k)}`)?.toUpperCase(), k).toBe(v.toUpperCase());
  });
  it("easing curves match the CSS theme", () => {
    for (const [k, v] of Object.entries(tokens.ease)) expect(cssVar(`ease-${kebab(k)}`), k).toBe(v);
  });
  it("feedback motion stays under 300 ms", () => {
    expect(tokens.duration.press).toBeLessThan(300);
    expect(tokens.duration.feedback).toBeLessThan(300);
  });
});
