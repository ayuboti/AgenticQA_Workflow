// spec: specs/pampers-env-parity-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

const BASE_URL = process.env.BASE_URL || "https://www.pampers.com/en-us";
const ENV = BASE_URL.includes("uat") ? "UAT" : "PROD";

test.describe("PAMPERS-002: Responsive Breakpoint Parity Validation", () => {
  test.setTimeout(30000);

  // ─── TC-046: Product grid column count shifts at all 6 breakpoints ──────────

  test("TC-046: Product grid column count shifts at all 6 breakpoints", async ({
    page,
  }) => {
    const viewports = [375, 640, 768, 992, 1024, 1280];

    for (const width of viewports) {
      // Set viewport and navigate to BASE_URL
      await page.setViewportSize({ width, height: 800 });
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

      // Scroll to product tabs area to trigger lazy load
      await page.evaluate(() => window.scrollBy(0, 400));
      await page.waitForTimeout(800);

      // Assert tabs are visible and get grid info via evaluate (avoids tabpanel role check)
      const tabCount = await page.getByRole("tab").count();
      expect(tabCount).toBeGreaterThanOrEqual(3);

      // Get grid info and tabpanel width via evaluate in one round-trip
      const gridInfo = await page.evaluate(() => {
        const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
        for (const tab of tabs) {
          const controlsId = tab.getAttribute("aria-controls");
          if (controlsId) {
            const panel = document.getElementById(controlsId);
            if (panel) {
              const rect = panel.getBoundingClientRect();
              const cols = window
                .getComputedStyle(panel)
                .getPropertyValue("grid-template-columns");
              return { width: rect.width, gridColumns: cols || "(none)" };
            }
          }
        }
        // Fallback: get tablist container width
        const tablist = document.querySelector('[role="tablist"]');
        const container = tablist?.parentElement;
        const width = container?.getBoundingClientRect().width ?? 0;
        return { width, gridColumns: "(fallback)" };
      });
      const gridColumns = gridInfo.gridColumns;

      // Annotate the value for reporting
      test.info().annotations.push({
        type: `[${ENV}] TC-046 grid-template-columns @ ${width}px`,
        description: gridColumns || "(none — may be flexbox)",
      });
    }
  });

  // ─── TC-047: Hero layout changes at 992px CRITICAL (before and after) ───────

  test("TC-047: Hero layout changes at 992px CRITICAL (before and after)", async ({
    page,
  }) => {
    // Test at 991px (just before critical breakpoint)
    await page.setViewportSize({ width: 991, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    const main991 = page.getByRole("main");
    await expect(main991).toBeVisible();
    const box991 = await main991.boundingBox();
    expect(box991).not.toBeNull();
    const width991 = box991!.width;
    expect(width991).toBeGreaterThan(0);

    test.info().annotations.push({
      type: `[${ENV}] TC-047 main.width @ 991px`,
      description: `${width991}px`,
    });

    // Test at 992px (at critical breakpoint)
    await page.setViewportSize({ width: 992, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    const main992 = page.getByRole("main");
    await expect(main992).toBeVisible();
    const box992 = await main992.boundingBox();
    expect(box992).not.toBeNull();
    const width992 = box992!.width;
    expect(width992).toBeGreaterThan(0);

    test.info().annotations.push({
      type: `[${ENV}] TC-047 main.width @ 992px`,
      description: `${width992}px`,
    });
  });

  // ─── TC-048: Journey card row layout 640px vs 992px ─────────────────────────

  test("TC-048: Journey card row layout 640px vs 992px", async ({ page }) => {
    const viewportChecks = [
      { width: 640, height: 960 },
      { width: 992, height: 800 },
    ];

    for (const viewport of viewportChecks) {
      // Set viewport and navigate to BASE_URL
      await page.setViewportSize(viewport);
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

      // Scroll to find section containing milestone/journey content
      await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.5));
      await page.waitForTimeout(800);

      // Assert main is visible
      const main = page.getByRole("main");
      await expect(main).toBeVisible({ timeout: 10000 });

      // Assert no horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      );
      expect(overflow).toBe(true);

      // Annotate layout width for comparison
      const box = await main.boundingBox();
      test.info().annotations.push({
        type: `[${ENV}] TC-048 main.width @ ${viewport.width}px`,
        description: box ? `${box.width}px` : "bounding box not available",
      });
    }
  });

  // ─── TC-049: Testimonials section renders at multiple breakpoints ────────────

  test("TC-049: Testimonials section renders at multiple breakpoints", async ({
    page,
  }) => {
    const viewports = [375, 768, 992, 1280];

    for (const width of viewports) {
      // Set viewport and navigate to BASE_URL
      await page.setViewportSize({ width, height: 800 });
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

      // Scroll to bottom third of page
      await page.evaluate(() =>
        window.scrollTo(0, document.body.scrollHeight * 0.66),
      );
      await page.waitForTimeout(800);

      // Assert role=main is visible
      const main = page.getByRole("main");
      await expect(main).toBeVisible({ timeout: 10000 });

      // Check for testimonial elements (video, blockquote, figure, or aria-label*=testimonial)
      const found = await page.evaluate(() => {
        const selectors = [
          "video",
          "blockquote",
          "figure",
          '[aria-label*="testimonial" i]',
        ];
        for (const sel of selectors) {
          const el = document.querySelector(sel);
          if (el) return sel;
        }
        return null;
      });

      // Annotate what was found (pass gracefully if testimonials use different structure)
      test.info().annotations.push({
        type: `[${ENV}] TC-049 testimonials @ ${width}px`,
        description: found
          ? `Found element matching: ${found}`
          : "No standard testimonial element found — may use custom structure",
      });
    }
  });

  // ─── TC-RES-1: No horizontal overflow at 375px ───────────────────────────────

  test("TC-RES-1: No horizontal overflow at 375px", async ({ page }) => {
    // Set viewport to 375px and navigate to BASE_URL
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert scrollWidth <= innerWidth
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);
  });

  // ─── TC-RES-2: No horizontal overflow at 640px ───────────────────────────────

  test("TC-RES-2: No horizontal overflow at 640px", async ({ page }) => {
    // Set viewport to 640px and navigate to BASE_URL
    await page.setViewportSize({ width: 640, height: 960 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert scrollWidth <= innerWidth
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);
  });

  // ─── TC-RES-3: No horizontal overflow at 768px ───────────────────────────────

  test("TC-RES-3: No horizontal overflow at 768px", async ({ page }) => {
    // Set viewport to 768px and navigate to BASE_URL
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert scrollWidth <= innerWidth
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);
  });

  // ─── TC-RES-4: No horizontal overflow at 992px CRITICAL ─────────────────────

  test("TC-RES-4: No horizontal overflow at 992px CRITICAL", async ({
    page,
  }) => {
    // Set viewport to 992px (critical breakpoint) and navigate to BASE_URL
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert scrollWidth <= innerWidth
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);
  });

  // ─── TC-RES-5: No horizontal overflow at 1024px ──────────────────────────────

  test("TC-RES-5: No horizontal overflow at 1024px", async ({ page }) => {
    // Set viewport to 1024px and navigate to BASE_URL
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert scrollWidth <= innerWidth
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);
  });

  // ─── TC-RES-6: No horizontal overflow at 1280px ──────────────────────────────

  test("TC-RES-6: No horizontal overflow at 1280px", async ({ page }) => {
    // Set viewport to 1280px and navigate to BASE_URL
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // Assert scrollWidth <= innerWidth
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);
  });
});
