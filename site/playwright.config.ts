import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end checks for every flow in the product, plus an axe accessibility scan.
 * Runs against the production build: `npm run build`, then `npm run e2e`.
 * Uses the Chrome already installed on the machine (channel: "chrome"), so no browser download.
 * To check a deployment instead: E2E_BASE_URL=https://aktiv-two.vercel.app npm run e2e
 */
const remote = process.env.E2E_BASE_URL;
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: 3,
  reporter: [["list"]],
  use: { baseURL: remote ?? "http://localhost:3401", channel: "chrome", trace: "retain-on-failure" },
  webServer: remote ? undefined : { command: "npx next start -p 3401", url: "http://localhost:3401/app", reuseExistingServer: true, timeout: 60_000 },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } }, testIgnore: /phone/ },
    { name: "phone", use: { ...devices["Pixel 7"], channel: "chrome" }, testMatch: /phone/ },
  ],
});
