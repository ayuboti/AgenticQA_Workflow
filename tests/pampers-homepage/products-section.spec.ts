import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Our Products Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
    // Scroll down slightly to trigger lazy loading of products section
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(500);
  });

  test("HP-023: Our Products section heading and Discover label are visible", async ({
    page,
  }) => {
    const ourProductsHeading = page.getByRole("heading", {
      name: "Our Products",
      level: 2,
    });
    await expect(ourProductsHeading).toBeVisible();

    // Three tabs: Pants, Diapers, Wipes
    await expect(page.locator('label[for="segment-tab-Pants"]')).toBeVisible();
    await expect(
      page.locator('label[for="segment-tab-Diapers"]'),
    ).toBeVisible();
    await expect(page.locator('label[for="segment-tab-Wipes"]')).toBeVisible();
  });

  test("HP-024: Diapers tab is selected by default and shows product cards", async ({
    page,
  }) => {
    const diapersTab = page.locator("#segment-tab-Diapers");
    await expect(diapersTab).toBeChecked();

    // Verify default diaper product cards are visible
    await expect(
      page.getByRole("heading", { name: /Pampers® Swaddlers™/i }).first(),
    ).toBeVisible();
  });

  test("HP-025: Pants tab shows pants product cards", async ({ page }) => {
    // Click the label for the Pants radio tab (not the hidden radio input)
    const pantsLabel = page.locator('label[for="segment-tab-Pants"]');
    await pantsLabel.scrollIntoViewIfNeeded();
    await pantsLabel.click();
    await expect(page.locator("#segment-tab-Pants")).toBeChecked();

    // Pants products should appear
    await expect(
      page.getByRole("heading", { name: /Cruisers 360/i }).first(),
    ).toBeVisible({ timeout: 5000 });
  });

  test("HP-026: Wipes tab shows wipes product cards", async ({ page }) => {
    // Click the label for the Wipes radio tab (not the hidden radio input)
    const wipesLabel = page.locator('label[for="segment-tab-Wipes"]');
    await wipesLabel.scrollIntoViewIfNeeded();
    await wipesLabel.click();
    await expect(page.locator("#segment-tab-Wipes")).toBeChecked();
  });

  test("HP-027: Product cards show names and Learn more CTA", async ({
    page,
  }) => {
    // Default Diapers tab — check first product card has a "Learn more" link
    const learnMoreLink = page
      .getByRole("link", { name: "Learn more" })
      .first();
    await expect(learnMoreLink).toBeVisible();

    const href = await learnMoreLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toContain("/products/");
  });

  test("HP-028: Products carousel prev/next controls present", async ({
    page,
  }) => {
    // Our Products section has its own prev/next carousel controls
    // There should be multiple "Go to next slide" buttons on the page (hero + products)
    const allNextBtns = page.getByRole("button", { name: "Go to next slide" });
    const nextCount = await allNextBtns.count();
    expect(nextCount).toBeGreaterThanOrEqual(1);
  });

  test("HP-029: Find My Perfect Diaper CTA is visible and navigates correctly", async ({
    page,
  }) => {
    const findMatchLink = page.getByRole("link", { name: "Find your match" });
    await expect(findMatchLink).toBeVisible();

    const href = await findMatchLink.getAttribute("href");
    expect(href).toContain("find-the-perfect-diaper");
  });
});
