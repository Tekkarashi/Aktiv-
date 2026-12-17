import { test, expect, type Page } from "@playwright/test";

/**
 * Phone checks. Every scroll here is a real finger swipe (raw touch events through the Chrome
 * DevTools protocol), not a mouse wheel: a wheel scrolls things a finger can't, which is how the
 * ticket sheet once shipped unscrollable on phones while every check still passed.
 */
async function finger(page: Page, x: number, y: number, dx: number, dy: number) {
  const cdp = await page.context().newCDPSession(page);
  const at = (i: number) => [{ x: Math.round(x + (dx * i) / 14), y: Math.round(y + (dy * i) / 14), id: 1 }];
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
  for (let i = 1; i <= 14; i++) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(i) });
    await page.waitForTimeout(16);
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(700);
  await cdp.detach();
}

async function signIn(page: Page, next = "/app") {
  await page.goto(`/app/signin?next=${encodeURIComponent(next)}`);
  await page.getByRole("button", { name: "Continue with Busha" }).click();
  await page.getByRole("button", { name: "Allow and continue" }).click();
  await page.waitForURL((u) => u.pathname === next.split("?")[0]);
}

/** Open the ticket sheet from the bar pinned to the bottom of a market page. */
async function openSheet(page: Page, id: string, side: "Yes" | "No" = "Yes") {
  await page.goto(`/app/m/${id}`);
  await page.locator("button:visible", { hasText: new RegExp(`^${side}`) }).last().click();
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  await page.waitForTimeout(700); // the rise
  return sheet;
}

async function onScreen(page: Page, sel: ReturnType<Page["locator"]>) {
  const b = await sel.boundingBox();
  const vh = page.viewportSize()!.height;
  return !!b && b.y >= 0 && b.y + b.height <= vh + 1;
}

test("no sideways scroll on any page", async ({ page }) => {
  for (const u of ["/", "/app", "/app/m/election-2027", "/app/m/btc-6pm", "/app/portfolio", "/app/settled", "/app/signin"]) {
    await page.goto(u);
    const [sw, vw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(sw, u).toBe(vw);
  }
});

test("market Yes opens the ticket sheet; Escape closes it", async ({ page }) => {
  await openSheet(page, "naira-1450");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("tab bar targets are at least 44px", async ({ page }) => {
  await page.goto("/app");
  const sizes = await page.evaluate(() =>
    [...document.querySelectorAll("nav a, nav button")].filter((x) => (x as HTMLElement).offsetParent).map((x) => { const b = x.getBoundingClientRect(); return Math.min(b.width, b.height); }));
  for (const s of sizes) expect(s).toBeGreaterThanOrEqual(44);
});

test.describe("small phone (360 × 640)", () => {
  test.use({ viewport: { width: 360, height: 640 } });

  for (const id of ["naira-jan29", "election-2027", "btc-6pm", "arsenal-mufc"]) {
    test(`sheet on ${id}: buy button on screen, a swipe scrolls the ticket, the handle drags it shut`, async ({ page }) => {
      const sheet = await openSheet(page, id, "No");
      const buy = sheet.getByRole("link", { name: /Sign in to buy/ });
      expect(await onScreen(page, buy)).toBe(true);

      const last = sheet.locator("dt").last();
      const before = (await last.boundingBox())!.y;
      await finger(page, 180, 380, 0, -260);
      expect((await last.boundingBox())!.y).toBeLessThan(before);
      expect(await onScreen(page, buy)).toBe(true);

      const handle = (await sheet.locator(".touch-none").boundingBox())!;
      await finger(page, handle.x + 40, handle.y + handle.height / 2, 0, 320);
      await expect(page.getByRole("dialog")).toHaveCount(0);
    });
  }

  test("the close button and the backdrop both close the sheet", async ({ page }) => {
    const sheet = await openSheet(page, "naira-1450");
    await sheet.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await openSheet(page, "naira-1450");
    await page.mouse.click(180, 40);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Change in the sheet closes it and lands on the answers", async ({ page }) => {
    const sheet = await openSheet(page, "election-2027");
    await sheet.getByRole("link", { name: "Change" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect.poll(() => onScreen(page, page.locator("#answers-h"))).toBe(true);
  });

  test("How this settles in the sheet closes it and lands on the rules", async ({ page }) => {
    const sheet = await openSheet(page, "naira-1450");
    await sheet.getByRole("link", { name: "How this settles" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect.poll(() => onScreen(page, page.locator("#settles-h"))).toBe(true);
  });

  test("signed in: buy from the sheet and the receipt is on screen", async ({ page }) => {
    await signIn(page, "/app/m/naira-1450");
    const sheet = await openSheet(page, "naira-1450");
    const buy = sheet.getByRole("button", { name: /^Buy \d+ Yes shares/ });
    expect(await onScreen(page, buy)).toBe(true);
    await buy.click();
    await expect(sheet.getByText("You called it")).toBeVisible();
    expect(await onScreen(page, sheet.getByText("You called it"))).toBe(true);
    expect(await onScreen(page, sheet.getByRole("link", { name: "See portfolio" }))).toBe(true);
  });

  test("a finger scrolls the market page, discover and the case study", async ({ page }) => {
    for (const u of ["/app/m/naira-1450", "/app", "/"]) {
      await page.goto(u);
      await page.waitForTimeout(400);
      await finger(page, 180, 480, 0, -320);
      expect(await page.evaluate(() => scrollY), u).toBeGreaterThan(150);
    }
  });

  test("the bottom bar never covers the end of a market page", async ({ page }) => {
    await page.goto("/app/m/naira-1450");
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(400);
    const [lastBottom, barTop] = await page.evaluate(() => {
      const note = [...document.querySelectorAll("p")].filter((p) => p.offsetParent).pop()!.getBoundingClientRect();
      const bar = [...document.querySelectorAll("div.fixed")].find((d) => d.querySelector("button"))!.getBoundingClientRect();
      return [note.bottom, bar.top];
    });
    expect(lastBottom).toBeLessThanOrEqual(barTop);
  });

  test("category tabs and the takes rail scroll sideways under a finger", async ({ page }) => {
    await page.goto("/app");
    const tabs = page.getByRole("tablist", { name: "Categories" });
    await tabs.scrollIntoViewIfNeeded();
    const t = (await tabs.boundingBox())!;
    await finger(page, t.x + t.width - 30, t.y + t.height / 2, -200, 0);
    expect(await tabs.evaluate((e) => e.scrollLeft)).toBeGreaterThan(40);

    const rail = page.locator("ul.snap-x").first();
    await rail.scrollIntoViewIfNeeded();
    const r = (await rail.boundingBox())!;
    await finger(page, r.x + r.width - 40, r.y + r.height / 2, -220, 0);
    expect(await rail.evaluate((e) => e.scrollLeft)).toBeGreaterThan(40);
  });

  test("Yes on a card shows the payout inside the screen", async ({ page }) => {
    await page.goto("/app");
    const card = page.locator("article", { hasText: "rain in Lagos" });
    await card.scrollIntoViewIfNeeded();
    await card.getByRole("button", { name: /^Yes/ }).click();
    const panel = card.locator("[data-quick]");
    await expect(panel).toBeVisible();
    const b = (await panel.boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width).toBeLessThanOrEqual(360);
  });

  test("sign up by email: the date wheel turns under a finger and the button is reachable", async ({ page }) => {
    await page.goto("/app/signin");
    await page.getByRole("button", { name: "Use email or phone" }).click();
    await page.locator("#contact").fill("tolu@example.com");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.locator("#name").fill("Tolu");
    const wheel = page.getByRole("spinbutton").first();
    await expect(wheel).toBeVisible();
    const before = await wheel.getAttribute("aria-valuenow");
    const w = (await wheel.boundingBox())!;
    await finger(page, w.x + w.width / 2, w.y + w.height / 2, 0, -90);
    await expect.poll(() => wheel.getAttribute("aria-valuenow")).not.toBe(before);
    const submit = page.getByRole("button", { name: "Create account" });
    await submit.scrollIntoViewIfNeeded();
    expect(await onScreen(page, submit)).toBe(true);
  });
});
