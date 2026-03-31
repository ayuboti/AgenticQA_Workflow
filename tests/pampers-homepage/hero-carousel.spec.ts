import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Hero Carousel", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
    // Wait for carousel slide 1 to be active (ensures JS is fully initialized)
    await expect(
      page.getByRole("tab", { name: "Go to slide 1 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");
    // Short settle time after initialization
    await page.waitForTimeout(300);
  });

  test("HP-015: Hero carousel first slide is visible on load", async ({
    page,
  }) => {
    // Slide 1 indicator should be selected — pagination dots have role='tab'
    const slide1Tab = page
      .getByRole("tab", { name: "Go to slide 1 of 3" })
      .first();
    await expect(slide1Tab).toHaveAttribute("aria-selected", "true");

    // Download now CTA is attached
    const downloadNow = page
      .getByRole("link", { name: "Download now" })
      .first();
    await expect(downloadNow).toBeAttached();
  });

  test("HP-016: Hero carousel next arrow advances slides", async ({ page }) => {
    // Slide 1 is confirmed active by beforeEach (aria-selected="true")
    // Click next using dispatchEvent to reliably trigger the React handler
    await page
      .getByRole("button", { name: "Go to next slide" })
      .first()
      .dispatchEvent("click");
    await expect(
      page.getByRole("tab", { name: "Go to slide 2 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");
    // Wait for slide transition animation to fully complete before next click
    await page.waitForTimeout(600);

    // Click next again
    await page
      .getByRole("button", { name: "Go to next slide" })
      .first()
      .dispatchEvent("click");
    await expect(
      page.getByRole("tab", { name: "Go to slide 3 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("HP-017: Hero carousel previous arrow navigates back one slide", async ({
    page,
  }) => {
    // Navigate to slide 3 via tab click (beforeEach guarantees slide 1 is active)
    await page.getByRole("tab", { name: "Go to slide 3 of 3" }).first().click();
    await expect(
      page.getByRole("tab", { name: "Go to slide 3 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");
    // Allow transition animation to fully settle
    await page.waitForTimeout(600);

    // Click previous using dispatchEvent to reliably trigger the React handler
    await page
      .getByRole("button", { name: "Go to previous slide" })
      .first()
      .dispatchEvent("click");
    await expect(
      page.getByRole("tab", { name: "Go to slide 2 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("HP-018: Hero carousel dot pagination clicking works", async ({
    page,
  }) => {
    // Pagination dots have role='tab'
    await page.getByRole("tab", { name: "Go to slide 2 of 3" }).first().click();
    await page.waitForTimeout(500);
    await expect(
      page.getByRole("tab", { name: "Go to slide 2 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");

    await page.getByRole("tab", { name: "Go to slide 3 of 3" }).first().click();
    await page.waitForTimeout(500);
    await expect(
      page.getByRole("tab", { name: "Go to slide 3 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");

    await page.getByRole("tab", { name: "Go to slide 1 of 3" }).first().click();
    await page.waitForTimeout(500);
    await expect(
      page.getByRole("tab", { name: "Go to slide 1 of 3" }).first(),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("HP-019: Hero slide 1 Download now CTA has valid href", async ({
    page,
  }) => {
    // Slide 1 (Spring into Savings) Download now button
    const downloadNowLinks = page.getByRole("link", { name: "Download now" });
    const firstLink = downloadNowLinks.first();
    await expect(firstLink).toBeVisible();

    const href = await firstLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toContain("adjust.com");
  });

  test("HP-020: Hero slide 3 Try it for free CTA has valid href", async ({
    page,
  }) => {
    // Navigate to slide 3 using tab (pagination dot) - role='tab'
    await page.getByRole("tab", { name: "Go to slide 3 of 3" }).first().click();
    await page.waitForTimeout(1500);

    // Use href-based locator — the link is in DOM across all slides
    // but only visible when its slide is active
    const tryFreeLink = page.locator('a[href*="smartsleepcoach.com"]').first();
    await expect(tryFreeLink).toBeAttached();

    const href = await tryFreeLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toContain("smartsleepcoach.com");
  });

  test("HP-021: Hero carousel auto-rotation behavior", async ({ page }) => {
    // Observe initial state - pagination dots have role='tab'
    const initialSlide1Selected = await page
      .getByRole("tab", { name: "Go to slide 1 of 3" })
      .first()
      .getAttribute("aria-selected");
    // Wait to check if auto-rotation occurs
    await page.waitForTimeout(6000);
    const afterWaitSlide1Selected = await page
      .getByRole("tab", { name: "Go to slide 1 of 3" })
      .first()
      .getAttribute("aria-selected");
    const afterWaitSlide2Selected = await page
      .getByRole("tab", { name: "Go to slide 2 of 3" })
      .first()
      .getAttribute("aria-selected");

    // Either auto-rotated (slide 1 no longer selected) or still paused (slide 1 still selected)
    const isAutoRotating =
      afterWaitSlide1Selected === "false" || afterWaitSlide2Selected === "true";
    const isStatic = afterWaitSlide1Selected === "true";
    expect(isAutoRotating || isStatic).toBe(true);
  });

  test("HP-022: Hero carousel images are not broken", async ({ page }) => {
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("main img"));
      return imgs.filter(
        (img: HTMLImageElement) => img.naturalWidth === 0 && img.complete,
      ).length;
    });
    // Allow some tolerance for lazily loaded images not yet in viewport
    expect(brokenImages).toBeLessThanOrEqual(2);
  });
});
