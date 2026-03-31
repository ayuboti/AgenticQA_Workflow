import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Responsive Behavior", () => {
  test("HP-058: Page loads correctly at 1280px desktop viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(
      "Diapers, Baby Care, and Parenting Information | Pampers US",
    );

    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
  });

  test("HP-059: Page loads correctly at 820px tablet viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 820, height: 1024 });
    await page.goto(BASE_URL);

    await expect(page).toHaveTitle(
      "Diapers, Baby Care, and Parenting Information | Pampers US",
    );
    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
  });

  test("HP-060: Page loads correctly at 375px mobile viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL);

    await expect(page).toHaveTitle(
      "Diapers, Baby Care, and Parenting Information | Pampers US",
    );
    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
  });

  test("HP-061: No horizontal scroll overflow at 1280px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const clientWidth = await page.evaluate(
      () => document.documentElement.clientWidth,
    );
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1); // Allow 1px rounding
  });
});
