import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Testimonials Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
    // Scroll to mid-page to trigger lazy loading of below-fold sections
    await page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight / 2),
    );
    await page.waitForTimeout(1000);
  });

  test("HP-040: #1 Pediatrician Recommended Brand heading is visible", async ({
    page,
  }) => {
    const heading = page.getByRole("heading", {
      name: "#1 Pediatrician Recommended Brand",
    });
    await expect(heading).toBeVisible();
  });

  test("HP-041: Four testimonial professional names are present", async ({
    page,
  }) => {
    const names = [
      "Dr. Charlotte Wool",
      "Dr. Stephen DeMeo",
      "Kati Knudsen",
      "Dr. Christopher B. Peltier",
    ];

    for (const name of names) {
      await expect(
        page.locator(`p:has-text("${name}")`).first(),
      ).toBeAttached();
    }
  });

  test("HP-042: Behind Every Baby section has Learn more CTA", async ({
    page,
  }) => {
    const heading = page.getByRole("heading", {
      name: "Behind Every Baby As They Size Up",
    });
    await expect(heading).toBeVisible();

    // The "Learn more" link in this section links to diaper size chart
    const learnMoreLink = page.locator('a[href*="diaper-size"]');
    await expect(learnMoreLink).toBeAttached();
  });
});
