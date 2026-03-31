import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.pampers.com/en-us";

test.describe("Pampers Homepage - Footer", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("load");
  });

  test("HP-049: Newsletter email input and Join the club button are present", async ({
    page,
  }) => {
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeAttached();

    const joinBtn = page.getByRole("button", { name: "Join the club" });
    await expect(joinBtn).toBeAttached();
  });

  test("HP-050: Social links are present in footer", async ({ page }) => {
    const socialPlatforms = [
      "https://www.instagram.com/pampersus/",
      "https://www.tiktok.com/@pampers",
      "https://x.com/pampers",
      "https://www.facebook.com/Pampers",
      "https://www.youtube.com/user/Pampers",
      "https://www.pinterest.com/Pampers/",
    ];

    for (const href of socialPlatforms) {
      const link = page.locator(`a[href="${href}"]`);
      await expect(link).toBeAttached();
    }
  });

  test("HP-051: Footer navigation links are present", async ({ page }) => {
    // Actual footer links found in the <footer> element
    const footerLinks = [
      "Contact Us",
      "Careers",
      "Your privacy choices",
      "Cookies",
    ];
    for (const linkName of footerLinks) {
      const link = page
        .locator("footer")
        .getByRole("link", { name: linkName })
        .first();
      await expect(link).toBeAttached();
    }
  });

  test("HP-052: Privacy and legal links are present", async ({ page }) => {
    const privacyLink = page.locator('footer a[href*="privacypolicy"]').first();
    await expect(privacyLink).toBeAttached();

    const termsLink = page
      .locator('footer a[href*="terms_conditions"]')
      .first();
    await expect(termsLink).toBeAttached();
  });

  test("HP-053: Country/region link navigates to country selector", async ({
    page,
  }) => {
    const countryLink = page.getByRole("link", {
      name: "Change country/region",
    });
    await expect(countryLink).toBeAttached();

    const href = await countryLink.getAttribute("href");
    expect(href).toContain("country-selector");
  });

  test("HP-054: English/Spanish language toggles are present", async ({
    page,
  }) => {
    // Use text filter since accessible name may include URL context
    const englishLink = page
      .locator("a")
      .filter({ hasText: /^English$/ })
      .first();
    await expect(englishLink).toBeAttached();

    const spanishLink = page
      .locator("a")
      .filter({ hasText: /^Spanish$/ })
      .first();
    await expect(spanishLink).toBeAttached();

    const spanishHref = await spanishLink.getAttribute("href");
    expect(spanishHref?.trim()).toContain("pampers-es.com");
  });

  test("HP-055: Extended Menu accordion expands and collapses", async ({
    page,
  }) => {
    const extBtn = page.getByRole("button", { name: "Extended Menu" });
    await expect(extBtn).toBeAttached();

    // Scroll into view first
    await extBtn.scrollIntoViewIfNeeded();

    // Initially collapsed
    await expect(extBtn).toHaveAttribute("aria-expanded", "false");

    // Click to expand — use dispatchEvent to reliably trigger the React event handler
    await extBtn.dispatchEvent("click");
    await page.waitForTimeout(800);
    await expect(extBtn).toHaveAttribute("aria-expanded", "true");

    // Click again to collapse
    await extBtn.dispatchEvent("click");
    await page.waitForTimeout(800);
    await expect(extBtn).toHaveAttribute("aria-expanded", "false");
  });

  test("HP-056: Newsletter form click with empty email does not cause error page", async ({
    page,
  }) => {
    // Scroll to footer and try submitting with empty email
    const joinBtn = page.getByRole("button", { name: "Join the club" });
    await joinBtn.scrollIntoViewIfNeeded();
    await joinBtn.click();
    await page.waitForTimeout(500);

    // The Pampers newsletter form uses a GET submission (no browser-native required validation).
    // Clicking with an empty email field causes the URL to include query params.
    // Verify the site does not show an error or crash page.
    await expect(page).not.toHaveTitle(/404|error|unavailable/i);
    await expect(page.getByRole("banner")).toBeVisible();
  });

  test("HP-057: Site map link is present", async ({ page }) => {
    const siteMapLink = page.locator('a[href*="sitemap"]');
    await expect(siteMapLink).toBeAttached();
  });
});
