import { test, expect, type Page } from "@playwright/test";

/** Sign in through the Busha demo path and land on `next`. */
async function signIn(page: Page, next = "/app") {
  await page.goto(`/app/signin?next=${encodeURIComponent(next)}`);
  await page.getByRole("button", { name: "Continue with Busha" }).click();
  await page.getByRole("button", { name: "Allow and continue" }).click();
  await page.waitForURL((u) => u.pathname + u.search === next || u.pathname === next.split("?")[0]);
}

const amount = (page: Page) => page.locator("input[inputmode=numeric]").first();
async function setAmount(page: Page, v: string) {
  await amount(page).fill(v);
}

test.describe("Discover", () => {
  test("lists 30 markets, newest first, with 5 New tags and one h1", async ({ page }) => {
    await page.goto("/app");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("article")).toHaveCount(30);
    await expect(page.locator("article h2").first()).toContainText("2027 presidential");
    await expect(page.locator("article").filter({ has: page.locator("span", { hasText: /^New$/ }) })).toHaveCount(5);
  });

  test("search narrows, finds answers, and has an empty state", async ({ page }) => {
    await page.goto("/app");
    const box = page.locator("input[type=search]");
    await box.fill("naira");
    await expect(page.locator("article")).not.toHaveCount(30);
    await box.fill("Labour Party");
    await expect(page.locator("article h2").first()).toContainText("presidential");
    await box.fill("zzqqxx");
    await expect(page.locator("article")).toHaveCount(0);
    await page.getByRole("button", { name: "Show all markets" }).click();
    await expect(page.locator("article")).toHaveCount(30);
  });

  test("category filter shows only that category", async ({ page }) => {
    await page.goto("/app");
    await page.getByRole("tab", { name: "Football" }).click();
    const cards = page.locator("article");
    await expect(cards.first()).toContainText("Football");
    for (const c of await cards.all()) await expect(c).toContainText("Football");
  });

  test("carousel turns on its own", async ({ page }) => {
    await page.goto("/app");
    const h = page.locator("[aria-roledescription=carousel] h2");
    const first = await h.textContent();
    await expect(h).not.toHaveText(first ?? "", { timeout: 12_000 });
  });

  test("Yes on a card opens the payout in place; the body opens the market", async ({ page }) => {
    await page.goto("/app");
    const card = page.locator("article", { hasText: "rain in Lagos" });
    await card.getByRole("button", { name: /^Yes/ }).click();
    const panel = card.locator("[data-quick]");
    await expect(panel).toBeVisible();
    await expect(page).toHaveURL(/\/app$/);
    await expect(panel.getByRole("link", { name: /Sign in to buy/ })).toHaveAttribute("href", /next=%2Fapp%2Fm%2Fnye-rain/);
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
    await card.locator("h2 a").click();
    await expect(page).toHaveURL(/\/app\/m\/nye-rain/);
  });

  test("an answer on a multi-outcome card opens its payout", async ({ page }) => {
    await signIn(page);
    const card = page.locator("article", { hasText: "2027 presidential" });
    await card.getByRole("button", { name: /^ADC/ }).click();
    const panel = card.locator("[data-quick]");
    await expect(panel).toContainText("ADC");
    await panel.getByRole("button", { name: /^Buy \d+ Yes shares/ }).click();
    await expect(panel).toContainText("You called it");
  });
});

test.describe("Trading", () => {
  test("sign in with Busha returns to the market, ticket adds up, buy shows a receipt", async ({ page }) => {
    await signIn(page, "/app/m/naira-1450?side=yes");
    await expect(amount(page)).toHaveValue("1,000");
    const rows = await page.locator("dl div").allInnerTexts();
    const num = (s: string) => parseFloat(s.match(/₦([\d,.]+)\s*$/)![1].replace(/,/g, ""));
    expect(Math.abs(num(rows[0]) + num(rows[1]) - 1000)).toBeLessThan(0.011);
    await page.getByRole("button", { name: /^Buy \d+ Yes shares/ }).click();
    await expect(page.getByText("You called it")).toBeVisible();
  });

  test("ticket explains limits in words", async ({ page }) => {
    await signIn(page, "/app/m/naira-1450");
    await setAmount(page, "10");
    await expect(page.getByText(/Put in at least/).first()).toBeVisible();
    await setAmount(page, "30000");
    await expect(page.getByText(/more than your wallet|Not enough in your wallet/).first()).toBeVisible();
    await setAmount(page, "5000000");
    await expect(page.getByText(/tops out|more than your wallet/).first()).toBeVisible();
  });

  test("a big order on a thin market warns about price impact", async ({ page }) => {
    await signIn(page, "/app/m/inflation-15");
    await setAmount(page, "5000");
    await expect(page.getByText(/This order is big for this market/)).toBeVisible();
  });

  test("a long shot says what selling straight back returns", async ({ page }) => {
    await signIn(page, "/app/m/inflation-15");
    await expect(page.getByText("If you sell straight back")).toBeVisible();
    await expect(page.getByText(/Selling straight back returns ₦/)).toBeVisible();
  });

  test("?o= picks the answer; buy No on it; portfolio shows it and sells it", async ({ page }) => {
    await signIn(page, "/app/m/election-2027?o=adc");
    await expect(page.getByText(/Your answer\s*ADC/)).toBeVisible();
    await page.getByRole("radio", { name: /^No/ }).first().click();
    await page.getByRole("button", { name: /^Buy \d+ No shares/ }).click();
    await expect(page.getByText("You called it")).toBeVisible();
    await page.goto("/app/portfolio");
    const row = page.locator("li", { hasText: /No on ADC/ });
    await expect(row).toBeVisible();
    await row.getByRole("button", { name: /^Sell for/ }).click();
    await expect(page.getByRole("status").filter({ hasText: /Sold \d+ No shares/ })).toBeVisible();
  });
});

test.describe("Takes", () => {
  test("links are refused, a real take posts with a holder badge, likes toggle", async ({ page }) => {
    await signIn(page, "/app/m/election-2027?o=adc");
    await page.getByRole("radio", { name: /^No/ }).first().click();
    await page.getByRole("button", { name: /^Buy \d+ No shares/ }).click();
    await page.reload();
    const takes = page.locator("#takes");
    const box = takes.locator("textarea");
    await box.fill("check www.example.com for proof");
    await expect(takes.getByRole("button", { name: "Post", exact: true })).toBeDisabled();
    await box.fill("ADC needs the coalition to hold. It won't.");
    await takes.getByRole("button", { name: "Post", exact: true }).click();
    await expect(takes).toContainText("It won't.");
    await expect(takes).toContainText(/Holds No on ADC/);
    const like = takes.locator("button[aria-label^='Like']").first();
    await like.click();
    await expect(takes.locator("button[aria-label^='Unlike']").first()).toBeVisible();
  });
});

test.describe("Other pages", () => {
  test("settled shows the result", async ({ page }) => {
    await page.goto("/app/settled");
    await expect(page.getByText("It's a Yes")).toBeVisible({ timeout: 15_000 });
  });

  test("unknown market is a 404", async ({ page }) => {
    const r = await page.goto("/app/m/not-a-market");
    expect(r?.status()).toBe(404);
  });

  test("share card is a PNG", async ({ request }) => {
    const r = await request.get("/api/call-card?id=naira-1450&side=yes");
    expect(r.status()).toBe(200);
    expect(r.headers()["content-type"]).toContain("image/png");
  });

  test("Pidgin persists across reloads", async ({ page }) => {
    await page.goto("/app");
    await page.getByRole("radio", { name: "Pidgin" }).click();
    await page.reload();
    expect(await page.evaluate(() => localStorage.getItem("aktiv-lang"))).toBe("pcm");
  });

  test("case study loads with one h1 and no sideways scroll", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
  });

  test("no console errors on the main pages", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    for (const u of ["/", "/app", "/app/m/election-2027", "/app/m/btc-6pm", "/app/portfolio", "/app/signin", "/app/settled"]) await page.goto(u);
    expect(errors).toEqual([]);
  });
});
