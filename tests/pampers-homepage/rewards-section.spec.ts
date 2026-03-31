import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Rewards Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
    // Scroll to mid-page to trigger lazy loading of rewards section
    await page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight / 2),
    );
    await page.waitForTimeout(1000);
  });

  test("HP-036: Discover Our Rewards Program heading is visible", async ({
    page,
  }) => {
    const heading = page.getByRole("heading", {
      name: "Discover Our Rewards Program",
    });
    await expect(heading).toBeVisible();
  });

  test("HP-037: Rewards section promo text is visible", async ({ page }) => {
    const promoText = page.locator("text=Start saving now with Pampers");
    await expect(promoText).toBeVisible();
  });

  test("HP-038: Download app CTA has valid href", async ({ page }) => {
    // The CTA button has aria-label='Download the Pampers Rewards App'
    const downloadAppLink = page.getByRole("link", {
      name: "Download the Pampers Rewards App",
    });
    await expect(downloadAppLink).toBeAttached();

    const href = await downloadAppLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href!.toLowerCase()).toMatch(/adjust\.com|app-qr-code|pampers/);
  });

  test("HP-039: Rewards navlink in header navigates to rewards page", async ({
    page,
  }) => {
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Pampers Rewards", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en-us\/rewards/);
    await expect(page).not.toHaveTitle(/404|not found/i);
  });
});
