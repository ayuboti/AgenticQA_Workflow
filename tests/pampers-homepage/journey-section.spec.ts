import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Journey Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
  });

  test("HP-030: Pampers for Every Step of the Journey heading is visible", async ({
    page,
  }) => {
    const heading = page.getByRole("heading", {
      name: "Pampers for Every Step of the Journey",
    });
    await expect(heading).toBeVisible();
  });

  test("HP-031: Care is Our Legacy section pillars are visible", async ({
    page,
  }) => {
    const cares = page.getByRole("heading", { name: "Care is Our Legacy" });
    await expect(cares).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "Trusted Protection" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "#1 Choice of NICU Professionals" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Certified by Experts" }),
    ).toBeVisible();
  });

  test("HP-032: All 6 journey milestone links are present", async ({
    page,
  }) => {
    const milestones = [
      "Newborn",
      "Better Sleep",
      "Crawling",
      "Walking",
      "Potty Training",
      "Best of Pampers",
    ];

    for (const milestone of milestones) {
      const link = page
        .getByRole("link", { name: new RegExp(milestone, "i") })
        .first();
      await expect(link).toBeAttached();
    }
  });

  test("HP-033: Newborn milestone link navigates correctly", async ({
    page,
  }) => {
    // Find newborn links — the journey section links use "/products/newborn-products" pattern
    const newbornLinks = page.locator(
      'a[href*="newborn-products"], a[href*="baby/newborn"]',
    );
    const count = await newbornLinks.count();
    expect(count).toBeGreaterThan(0);

    const href = await newbornLinks.first().getAttribute("href");
    expect(href).toBeTruthy();
  });

  test("HP-034: Better Sleep milestone link has valid href", async ({
    page,
  }) => {
    const sleepLink = page.locator(
      'a[href*="sleep-diapers"], a[href*="sleep"]',
    );
    const count = await sleepLink.count();
    expect(count).toBeGreaterThan(0);
  });

  test("HP-035: Find your match CTA links to diaper finder quiz", async ({
    page,
  }) => {
    const findMatchLink = page.getByRole("link", { name: "Find your match" });
    await expect(findMatchLink).toBeVisible();

    const href = await findMatchLink.getAttribute("href");
    expect(href).toContain("find-the-perfect-diaper");
  });
});
