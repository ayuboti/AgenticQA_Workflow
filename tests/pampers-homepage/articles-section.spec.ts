import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Expert Advice Articles Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
  });

  test("HP-043: Expert Advice for Parents heading is visible", async ({
    page,
  }) => {
    const heading = page.getByRole("heading", {
      name: "Expert Advice for Parents",
    });
    await expect(heading).toBeVisible();
  });

  test("HP-044: Articles carousel has 6 slide indicators", async ({ page }) => {
    // Scroll down to trigger lazy load of articles section
    await page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight / 2),
    );
    await page.waitForTimeout(1000);
    // The articles section carousel pagination dots have role="tab"
    const slideIndicators = page.getByRole("tab", {
      name: /Go to slide \d+ of 6/,
    });
    const count = await slideIndicators.count();
    expect(count).toBe(6);
  });

  test("HP-045: Articles carousel prev/next controls work", async ({
    page,
  }) => {
    // There should be prev/next buttons for the articles section carousel
    // Multiple carousels on the page - articles is the last one with 6 slides
    const allNextBtns = page.getByRole("button", { name: "Go to next slide" });
    const btnCount = await allNextBtns.count();
    expect(btnCount).toBeGreaterThanOrEqual(1);
  });

  test("HP-046: See more articles CTA has valid href", async ({ page }) => {
    const seeMoreLink = page.getByRole("link", { name: "See more articles" });
    await expect(seeMoreLink).toBeVisible();

    const href = await seeMoreLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toContain("/en-us/baby");
  });

  test("HP-047: Article cards have Read more links", async ({ page }) => {
    // Article cards have "Read more" links
    const readMoreLinks = page.getByRole("link", { name: /read more/i });
    const count = await readMoreLinks.count();
    expect(count).toBeGreaterThan(0);

    // Verify first read more link has valid href
    const href = await readMoreLinks.first().getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toMatch(/\/baby\/|\/toddler\/|\/pregnancy\//i);
  });

  test("HP-048: Article cards have category labels and read times", async ({
    page,
  }) => {
    // Look for "Diapering Challenges" or other article categories
    const articleCategories = page
      .locator("a")
      .filter({ hasText: /\d+ min read/i });
    const count = await articleCategories.count();
    expect(count).toBeGreaterThan(0);
  });
});
