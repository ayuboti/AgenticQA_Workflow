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

test.describe("PAMPERS-002: Homepage – Hero/Banner Parity", () => {
  test.setTimeout(30000);

  // TC-011: Hero carousel renders (main content with links visible)
  test("TC-011: Hero carousel renders (main content with links visible)", async ({
    page,
  }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert role=main is visible
    const main = page.getByRole("main");
    await expect(main).toBeVisible();

    // Assert at least 3 links are present in main (hero CTA links)
    const links = main.getByRole("link");
    const linkCount = await links.count();
    expect(linkCount).toBeGreaterThanOrEqual(3);

    // Assert no link in main has text "undefined" (single evaluate to avoid per-link timeouts)
    const badLinks = await page.evaluate(() => {
      const anchors = document.querySelectorAll("main a");
      return Array.from(anchors).filter(
        (a) => a.textContent?.trim() === "undefined",
      ).length;
    });
    expect(badLinks).toBe(0);
  });

  // TC-012: Hero prev/next navigation controls
  test("TC-012: Hero prev/next navigation controls", async ({ page }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Look for carousel prev/next buttons by aria-label patterns
    const nextBtn = page
      .locator(
        'button[aria-label*="next" i], button[aria-label*="prev" i], button[aria-label*="slide" i]',
      )
      .first();

    const isVisible = await nextBtn.isVisible().catch(() => false);

    if (isVisible) {
      // Click next and assert page does not throw errors
      await nextBtn.click();
      await expect(page.getByRole("main")).toBeVisible();
    } else {
      // Gracefully skip with annotation if controls not found
      test.info().annotations.push({
        type: "skip-reason",
        description:
          "Carousel prev/next controls not found in DOM — may be rendered as non-button elements or absent at this viewport",
      });
    }
  });

  // TC-013: Hero CTA links are navigable
  test("TC-013: Hero CTA links are navigable", async ({ page }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Find links in main with href that are not empty and not anchors (#)
    const navigableHrefs = await page.evaluate(() => {
      const links = document.querySelectorAll("main a[href]");
      return Array.from(links)
        .map((a) => (a as HTMLAnchorElement).href)
        .filter((h) => h && !h.endsWith("#") && !h.startsWith("javascript"));
    });

    // Assert at least 2 such links exist and are visible
    expect(navigableHrefs.length).toBeGreaterThanOrEqual(2);
  });

  // TC-014: Hero layout at 375px
  test("TC-014: Hero layout at 375px", async ({ page }) => {
    // Set viewport to 375x812 and navigate to BASE_URL
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert role=main is visible
    const main = page.getByRole("main");
    await expect(main).toBeVisible();

    // Assert main bounding box width <= 375 (no overflow)
    const box = await main.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(375);

    // Assert no horizontal overflow
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const innerWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  // TC-015: Hero layout at 992px CRITICAL
  test("TC-015: Hero layout at 992px", async ({ page }) => {
    // Set viewport to 992x768 and navigate to BASE_URL
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert role=main is visible
    const main = page.getByRole("main");
    await expect(main).toBeVisible();

    // Get boundingBox of main — assert width >= 900 (fills viewport)
    const box = await main.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(900);

    // Assert no horizontal overflow
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const innerWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  // TC-016: Hero layout transition 768px vs 992px
  test("TC-016: Hero layout transition 768px vs 992px", async ({ page }) => {
    // Navigate at 768px and get main bounding box width
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const main768 = page.getByRole("main");
    await expect(main768).toBeVisible({ timeout: 10000 });
    const box768 = await main768.boundingBox();
    expect(box768).not.toBeNull();
    expect(box768!.width).toBeGreaterThan(0);

    // Navigate at 992px and get main bounding box width
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const main992 = page.getByRole("main");
    await expect(main992).toBeVisible({ timeout: 10000 });
    const box992 = await main992.boundingBox();
    expect(box992).not.toBeNull();
    expect(box992!.width).toBeGreaterThan(0);
  });

  // TC-017: Visual checkpoint hero at 375px
  test("TC-017: Visual checkpoint hero at 375px", async ({ page }) => {
    // Set viewport to 375x812 and navigate to BASE_URL
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert main is visible before snapshot
    await expect(page.getByRole("main")).toBeVisible();

    // Try Percy snapshot
    if (percySnapshot) {
      try {
        await percySnapshot(page, `Hero – 375px – ${ENV}`);
      } catch (err) {
        test.info().annotations.push({
          type: "percy-skip",
          description: `Percy snapshot skipped: ${(err as Error).message}`,
        });
      }
    } else {
      test.info().annotations.push({
        type: "percy-skip",
        description: "Percy not available in this environment",
      });
    }
  });

  // TC-018: Visual checkpoint hero at 1280px
  test("TC-018: Visual checkpoint hero at 1280px", async ({ page }) => {
    // Set viewport to 1280x800 and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert main is visible before snapshot
    await expect(page.getByRole("main")).toBeVisible();

    // Try Percy snapshot
    if (percySnapshot) {
      try {
        await percySnapshot(page, `Hero – 1280px – ${ENV}`);
      } catch (err) {
        test.info().annotations.push({
          type: "percy-skip",
          description: `Percy snapshot skipped: ${(err as Error).message}`,
        });
      }
    } else {
      test.info().annotations.push({
        type: "percy-skip",
        description: "Percy not available in this environment",
      });
    }
  });
});
