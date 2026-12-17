import { test, expect } from "@playwright/test";

test("no sideways scroll on any page", async ({ page }) => {
  for (const u of ["/", "/app", "/app/m/election-2027", "/app/m/btc-6pm", "/app/portfolio"]) {
    await page.goto(u);
    const [sw, vw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(sw, u).toBe(vw);
  }
});

test("market Yes opens the ticket sheet; Escape closes it", async ({ page }) => {
  await page.goto("/app/m/naira-1450");
  await page.locator("button:visible", { hasText: /^Yes/ }).last().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("tab bar targets are at least 44px", async ({ page }) => {
  await page.goto("/app");
  const sizes = await page.evaluate(() =>
    [...document.querySelectorAll("nav a, nav button")].filter((x) => (x as HTMLElement).offsetParent).map((x) => { const b = x.getBoundingClientRect(); return Math.min(b.width, b.height); }));
  for (const s of sizes) expect(s).toBeGreaterThanOrEqual(44);
});
