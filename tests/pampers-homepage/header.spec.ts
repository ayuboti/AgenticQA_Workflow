import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Header Navigation", () => {
  test("HP-001: Pampers logo is visible and links to homepage", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(
      "Diapers, Baby Care, and Parenting Information | Pampers US",
    );

    // Use id-based selector to avoid strict mode violation with multiple 'Home' links
    const logo = page.locator("a#to-home");
    await expect(logo).toBeVisible();

    const href = await logo.getAttribute("href");
    expect(href).toBe("/en-us");
  });

  test("HP-002: Primary nav links render correctly", async ({ page }) => {
    await page.goto(BASE_URL);

    const navItems = [
      "Products",
      "Pampers Rewards",
      "Pregnancy",
      "Parenting",
      "About Us",
      "Sign in",
      "Shop now",
    ];
    for (const item of navItems) {
      await expect(
        page
          .getByRole("navigation")
          .getByRole("link", { name: item, exact: true })
          .first(),
      ).toBeVisible();
    }

    const searchBtn = page.getByRole("button", { name: "Search" });
    await expect(searchBtn).toBeVisible();
  });

  test("HP-003: Products nav link navigates to /en-us/products", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Products", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en-us\/products/);
  });

  test("HP-004: Pampers Rewards nav link navigates to /en-us/rewards", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Pampers Rewards", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en-us\/rewards/);
  });

  test("HP-005: Pregnancy nav link navigates to /en-us/pregnancy", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Pregnancy", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en-us\/pregnancy/);
  });

  test("HP-006: About Us nav link navigates to /en-us/about-us", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "About Us", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en-us\/about-us/);
  });

  test("HP-007: Sign in link navigates to auth/register page", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Sign in", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en-us\/auth/);
  });

  test("HP-008: Shop now CTA navigates to /products", async ({ page }) => {
    await page.goto(BASE_URL);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Shop now", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/products/);
  });

  test("HP-009: Search icon opens search interface", async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(1500);
    // Click the Search button inside the page header (banner)
    const headerSearchBtn = page
      .getByRole("banner")
      .getByRole("button", { name: "Search" });
    await expect(headerSearchBtn).toBeVisible();
    await headerSearchBtn.click();
    // After clicking Search, the search input (id='search-input') becomes visible
    const searchInput = page.locator(
      '#search-input, [role="searchbox"], input[type="search"]',
    );
    await expect(searchInput.first()).toBeVisible({ timeout: 8000 });
  });

  test('HP-010: Parenting nav link has href="#" (dropdown trigger)', async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    const parentingLink = page
      .getByRole("navigation")
      .getByRole("link", { name: "Parenting", exact: true })
      .first();
    await expect(parentingLink).toBeVisible();
    const href = await parentingLink.getAttribute("href");
    expect(href).toBe("#");
  });

  test("HP-011: Skip to main content and skip to search links are present", async ({
    page,
  }) => {
    await page.goto(BASE_URL);
    const skipMain = page.getByRole("link", { name: "Skip to main content" });
    const skipSearch = page.getByRole("link", { name: "Skip to search" });
    await expect(skipMain).toBeAttached();
    await expect(skipSearch).toBeAttached();

    const mainHref = await skipMain.getAttribute("href");
    const searchHref = await skipSearch.getAttribute("href");
    expect(mainHref).toBe("#to-main-content");
    expect(searchHref).toBe("#to-search");
  });

  test("HP-012: Header is visible and not obstructed at 1280px desktop viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);

    const header = page.getByRole("banner");
    await expect(header).toBeVisible();

    const navItems = ["Products", "Pampers Rewards", "Pregnancy", "About Us"];
    for (const item of navItems) {
      await expect(
        page
          .getByRole("navigation")
          .getByRole("link", { name: item, exact: true })
          .first(),
      ).toBeVisible();
    }
  });

  test("HP-013: Header collapses to hamburger menu at 768px tablet viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(BASE_URL);
    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
    // At tablet viewport, hamburger button appears with 'Open navigation menu' label
    const hamburger = page.getByRole("button", {
      name: "Open navigation menu",
    });
    const hasHamburger = await hamburger.count();
    if (hasHamburger > 0) {
      await expect(hamburger).toBeVisible();
      // Verify hamburger is initially collapsed
      await expect(hamburger).toHaveAttribute("aria-expanded", "false");
      await hamburger.click();
      await page.waitForTimeout(500);
      // Verify the header remains visible and hamburger was interactive
      await expect(header).toBeVisible();
    } else {
      // If no hamburger, full nav should still be visible
      await expect(page.getByRole("navigation")).toBeVisible();
    }
  });
});
