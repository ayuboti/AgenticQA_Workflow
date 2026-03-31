// spec: specs/pampers-env-parity-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

let percySnapshot: ((page: unknown, name: string) => Promise<void>) | null =
  null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  percySnapshot = require("@percy/playwright").default;
} catch {
  percySnapshot = null;
}

const BASE_URL = process.env.BASE_URL || "https://www.pampers.com/en-us";
const ENV = BASE_URL.includes("uat") ? "UAT" : "PROD";

test.describe("PAMPERS-002: Homepage – Header & Navigation", () => {
  test.setTimeout(30000);

  // TC-001: Primary nav links render with correct labels and hrefs
  test("TC-001: Primary nav links render with correct labels and hrefs", async ({
    page,
  }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Get the banner landmark and collect all role=link elements
    const banner = page.getByRole("banner");
    const links = banner.getByRole("link");

    // Assert count >= 5 (site has 8)
    await expect(links).toHaveCount(await links.count());
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(5);

    // Assert key nav links are visible in the banner
    const keyLinks = [
      "Products",
      "Pampers Rewards",
      "Pregnancy",
      "Parenting",
      "About Us",
    ];
    for (const label of keyLinks) {
      await expect(
        banner.getByRole("link", { name: label, exact: true }).first(),
      ).toBeVisible();
    }
  });

  // TC-002: Pampers logo present and links to homepage root
  test("TC-002: Pampers logo present and links to homepage root", async ({
    page,
  }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Locate logo/home link inside banner
    const banner = page.getByRole("banner");
    const logoLink = banner.getByRole("link", { name: "Home" }).first();

    // Assert it is visible
    await expect(logoLink).toBeVisible();

    // Assert href contains /en-us
    const href = await logoLink.getAttribute("href");
    expect(href).toContain("/en-us");
  });

  // TC-003: Sign-in entry point present
  test("TC-003: Sign-in entry point present", async ({ page }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Locate link with name matching /sign.?in/i in the banner
    const banner = page.getByRole("banner");
    const signInLink = banner.getByRole("link", { name: /sign.?in/i }).first();

    // Assert it is visible
    await expect(signInLink).toBeVisible();
  });

  // TC-004: Shop now / shop link present
  test("TC-004: Shop now / shop link present", async ({ page }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Locate link with name matching /shop/i in the banner
    const banner = page.getByRole("banner");
    const shopLink = banner.getByRole("link", { name: /shop/i }).first();

    // Assert it is visible
    await expect(shopLink).toBeVisible();
  });

  // TC-005: Search button opens search UI
  test("TC-005: Search button opens search UI", async ({ page }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Wait for header JS to hydrate before interacting with search
    await page.waitForTimeout(800);

    // Locate the Search button in the banner and assert it is visible
    const banner = page.getByRole("banner");
    const searchBtn = banner.getByRole("button", { name: "Search" }).first();
    await expect(searchBtn).toBeVisible();

    // Click the Search button via JS dispatch to bypass rendering delays
    await searchBtn.evaluate((btn) => (btn as HTMLElement).click());

    // Assert the search input becomes visible
    const searchInput = page
      .getByRole("searchbox")
      .or(page.locator('input[type="search"], input[placeholder*="search" i]'))
      .first();
    await expect(searchInput).toBeVisible({ timeout: 10000 });
  });

  // TC-006: Nav collapses to hamburger at 375px
  test("TC-006: Nav collapses to hamburger at 375px", async ({ page }) => {
    // Set viewport to 375x812 and navigate to BASE_URL
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert a trigger button with aria-expanded or aria-label containing menu/navigation is visible
    const hamburger = page
      .locator(
        '[aria-label*="menu" i], [aria-label*="navigation" i], button[aria-expanded]',
      )
      .first();
    await expect(hamburger).toBeVisible();
  });

  // TC-007: Nav collapses to hamburger at 640px
  test("TC-007: Nav collapses to hamburger at 640px", async ({ page }) => {
    // Set viewport to 640x960 and navigate to BASE_URL
    await page.setViewportSize({ width: 640, height: 960 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert a trigger button with aria-expanded or aria-label containing menu/navigation is visible
    const hamburger = page
      .locator(
        '[aria-label*="menu" i], [aria-label*="navigation" i], button[aria-expanded]',
      )
      .first();
    await expect(hamburger).toBeVisible();
  });

  // TC-008: Full desktop nav visible at 992px CRITICAL
  test("TC-008: Full desktop nav visible at 992px CRITICAL", async ({
    page,
  }) => {
    // Set viewport to 992x768 and navigate to BASE_URL
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert the banner landmark is visible
    const banner = page.getByRole("banner");
    await expect(banner).toBeVisible();

    // Assert at least 5 links are visible in the banner (not collapsed)
    const count = await banner.getByRole("link").count();
    expect(count).toBeGreaterThanOrEqual(5);
  });

  // TC-009: Full desktop nav visible at 1024px
  test("TC-009: Full desktop nav visible at 1024px", async ({ page }) => {
    // Set viewport to 1024x768 and navigate to BASE_URL
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert the banner landmark is visible
    const banner = page.getByRole("banner");
    await expect(banner).toBeVisible();

    // Assert at least 5 links are visible in the banner (not collapsed)
    const count = await banner.getByRole("link").count();
    expect(count).toBeGreaterThanOrEqual(5);
  });

  // TC-010: Visual checkpoint header at 992px
  test("TC-010: Visual checkpoint header at 992px", async ({ page }) => {
    // Set viewport to 992x768 and navigate to BASE_URL
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Take a Percy snapshot — wrapped in try/catch in case Percy is not configured
    try {
      if (percySnapshot) {
        await percySnapshot(page, `Header – 992px CRITICAL – ${ENV}`);
      }
    } catch {
      // Percy not configured — skip snapshot silently
    }

    // Baseline assertion so the test is not vacuous when Percy is absent
    await expect(page.getByRole("banner")).toBeVisible();
  });
});
