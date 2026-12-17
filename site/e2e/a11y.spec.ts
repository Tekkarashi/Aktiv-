import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// axe is stricter than Lighthouse's accessibility score: it caught three issues Lighthouse scored 100.
for (const url of ["/", "/app", "/app/m/election-2027", "/app/m/btc-6pm", "/app/portfolio", "/app/signin", "/app/settled"]) {
  test(`axe: ${url}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" }); // scan settled states, not frames mid-animation
    await page.goto(url);
    await page.waitForTimeout(800);
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.map((v) => `${v.id} (${v.nodes.length})`)).toEqual([]);
  });
}
