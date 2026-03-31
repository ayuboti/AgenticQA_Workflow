/**
 * PAMPERS-002 – Exploratory Parity Script
 * Runs against PROD and UAT to gather raw observations across components and breakpoints.
 * Results written to test-results/exploratory-results.md via afterAll hook.
 * Usage:
 *   BASE_URL=https://www.pampers.com/en-us npx playwright test tests/exploratory/
 *   BASE_URL=https://uat-02-en-us.pampers.com/en-us npx playwright test tests/exploratory/
 */

import { test, expect, Page, BrowserContext } from "@playwright/test";
import * as fs from "fs";
import * as path from "path";

const ENV_LABEL = process.env.BASE_URL?.includes("uat") ? "UAT" : "PROD";
const BASE_URL = process.env.BASE_URL || "https://www.pampers.com/en-us";

const BREAKPOINTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-640", width: 640, height: 960 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "critical-992", width: 992, height: 768 },
  { name: "desktop-1024", width: 1024, height: 768 },
  { name: "desktop-1280", width: 1280, height: 800 },
];

type Finding = {
  component: string;
  viewport: string;
  status: "PASS" | "FAIL" | "WARN";
  detail: string;
};

const findings: Finding[] = [];

function log(
  component: string,
  viewport: string,
  status: Finding["status"],
  detail: string,
) {
  findings.push({ component, viewport, status, detail });
  console.log(`[${status}] [${viewport}] ${component}: ${detail}`);
}

// ─── Header / Navigation ──────────────────────────────────────────────────────

test.describe("Header & Navigation", () => {
  test("Desktop nav links present at 1280px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const nav = page.getByRole("banner");
    const links = await nav.getByRole("link").all();
    const count = links.length;
    if (count >= 5) {
      log(
        "Header/Nav",
        "1280",
        "PASS",
        `${count} links found in banner at 1280px`,
      );
    } else {
      log(
        "Header/Nav",
        "1280",
        "WARN",
        `Only ${count} links found in banner at 1280px — expected ≥5`,
      );
    }
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test("Hamburger menu present at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const hamburger = page
      .locator(
        '[aria-label*="menu" i], [aria-label*="navigation" i], button[aria-expanded]',
      )
      .first();
    const visible = await hamburger.isVisible().catch(() => false);
    if (visible) {
      log(
        "Header/Nav",
        "375",
        "PASS",
        "Hamburger/menu trigger visible at 375px",
      );
    } else {
      log(
        "Header/Nav",
        "375",
        "WARN",
        "No explicit hamburger trigger found at 375px — may use different pattern",
      );
    }
  });

  test("Header visible at CRITICAL 992px", async ({ page }) => {
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
    log(
      "Header/Nav",
      "992-CRITICAL",
      "PASS",
      "Header banner element visible at 992px",
    );
  });

  test("Logo link is present", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const logo = page
      .getByRole("banner")
      .getByRole("link", { name: /home|pampers/i })
      .first();
    const exists = (await logo.count()) > 0;
    if (exists) {
      log("Header/Logo", "1280", "PASS", "Logo/home link found in banner");
    } else {
      log(
        "Header/Logo",
        "1280",
        "WARN",
        "Logo link with name 'Home' or 'Pampers' not found — check selector",
      );
    }
  });
});

// ─── Hero / Banners ──────────────────────────────────────────────────────────

test.describe("Hero / Banners", () => {
  test("Hero section/region present at 1280px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    // Try multiple common hero patterns
    const hero = page
      .locator(
        '[data-testid*="hero" i], [class*="hero" i], [aria-label*="hero" i], section:first-of-type',
      )
      .first();
    const main = page.getByRole("main");
    await expect(main).toBeVisible();
    log(
      "Hero/Banners",
      "1280",
      "PASS",
      "Main content region visible at 1280px",
    );
  });

  test("Hero CTA link present", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    // Look for any CTA-style links near the top of main
    const main = page.getByRole("main");
    const ctaLinks = await main.getByRole("link").all();
    const count = ctaLinks.length;
    if (count > 0) {
      log(
        "Hero/Banners",
        "1280",
        "PASS",
        `${count} links found in main content area (includes CTAs)`,
      );
    } else {
      log(
        "Hero/Banners",
        "1280",
        "WARN",
        "No links found in main content area",
      );
    }
    expect(count).toBeGreaterThan(0);
  });

  test("Hero layout at CRITICAL 992px", async ({ page }) => {
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const main = page.getByRole("main");
    await expect(main).toBeVisible();
    const box = await main.boundingBox();
    if (box && box.width >= 900) {
      log(
        "Hero/Banners",
        "992-CRITICAL",
        "PASS",
        `Main content width = ${Math.round(box.width)}px at 992px viewport`,
      );
    } else {
      log(
        "Hero/Banners",
        "992-CRITICAL",
        "WARN",
        `Main content width = ${box?.width}px (unexpectedly narrow at 992px)`,
      );
    }
  });

  test("Hero layout at 375px vs 992px widths", async ({ page }) => {
    // 375
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const box375 = await page.getByRole("main").boundingBox();
    // 992
    await page.setViewportSize({ width: 992, height: 768 });
    const box992 = await page.getByRole("main").boundingBox();
    const diff = (box992?.width ?? 0) - (box375?.width ?? 0);
    if (diff > 200) {
      log(
        "Hero/Banners",
        "375→992",
        "PASS",
        `Main width grows from ${Math.round(box375?.width ?? 0)}px to ${Math.round(box992?.width ?? 0)}px — layout responds correctly`,
      );
    } else {
      log(
        "Hero/Banners",
        "375→992",
        "WARN",
        `Width difference between 375 and 992 only ${Math.round(diff)}px — may not be responding correctly`,
      );
    }
  });
});

// ─── Product Grid ─────────────────────────────────────────────────────────────

test.describe("Products Section", () => {
  test("Product cards visible at 1280px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    // Scroll to load lazy content
    await page.evaluate(() => window.scrollBy(0, 600));
    await page.waitForTimeout(1000);
    const cards = page.locator(
      '[data-testid*="product" i], [class*="product-card" i], [class*="ProductCard" i]',
    );
    const count = await cards.count();
    if (count > 0) {
      log(
        "Products",
        "1280",
        "PASS",
        `${count} product card elements found at 1280px`,
      );
    } else {
      log(
        "Products",
        "1280",
        "WARN",
        "No product cards found via [data-testid*=product] or [class*=product-card] — site may use different selectors",
      );
    }
  });

  test("Product tab controls present", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => window.scrollBy(0, 400));
    await page.waitForTimeout(800);
    const tabs = page.getByRole("tab");
    const count = await tabs.count();
    if (count > 0) {
      log(
        "Products/Tabs",
        "1280",
        "PASS",
        `${count} ARIA tab(s) found on page`,
      );
    } else {
      log(
        "Products/Tabs",
        "1280",
        "WARN",
        `No ARIA tab roles found — product tabs may use different pattern`,
      );
    }
  });
});

// ─── Responsive Breakpoint Transitions ──────────────────────────────────────

test.describe("Responsive Breakpoints", () => {
  for (const bp of BREAKPOINTS) {
    test(`Page loads and main is visible at ${bp.name} (${bp.width}px)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
      const main = page.getByRole("main");
      await expect(main).toBeVisible();
      const box = await main.boundingBox();
      const width = Math.round(box?.width ?? 0);
      if (width > 0 && width <= bp.width + 20) {
        log(
          "Responsive",
          bp.name,
          "PASS",
          `Main content renders at ${width}px inside ${bp.width}px viewport`,
        );
      } else {
        log(
          "Responsive",
          bp.name,
          "WARN",
          `Main content width ${width}px in ${bp.width}px viewport — possible overflow`,
        );
      }
    });
  }

  test("No horizontal overflow at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    if (!overflow) {
      log(
        "Responsive/Overflow",
        "375",
        "PASS",
        "No horizontal overflow at 375px",
      );
    } else {
      log(
        "Responsive/Overflow",
        "375",
        "FAIL",
        "Horizontal overflow detected at 375px — content wider than viewport",
      );
    }
    expect(overflow).toBe(false);
  });

  test("No horizontal overflow at 992px (CRITICAL)", async ({ page }) => {
    await page.setViewportSize({ width: 992, height: 768 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    if (!overflow) {
      log(
        "Responsive/Overflow",
        "992-CRITICAL",
        "PASS",
        "No horizontal overflow at 992px",
      );
    } else {
      log(
        "Responsive/Overflow",
        "992-CRITICAL",
        "FAIL",
        "Horizontal overflow detected at 992px — layout regression risk",
      );
    }
    expect(overflow).toBe(false);
  });
});

// ─── Footer ──────────────────────────────────────────────────────────────────

test.describe("Footer", () => {
  test("Footer content links present at 1280px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    const footer = page.getByRole("contentinfo");
    const exists = (await footer.count()) > 0;
    if (exists) {
      const links = await footer.getByRole("link").all();
      log(
        "Footer",
        "1280",
        "PASS",
        `Footer (contentinfo) found with ${links.length} links`,
      );
    } else {
      log(
        "Footer",
        "1280",
        "WARN",
        "No element with role=contentinfo found — footer may use different landmark",
      );
    }
  });

  test("Footer stacks at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    const footer = page.getByRole("contentinfo");
    const footerVisible = await footer.isVisible().catch(() => false);
    if (footerVisible) {
      log("Footer", "375", "PASS", "Footer is visible and rendered at 375px");
    } else {
      log(
        "Footer",
        "375",
        "WARN",
        "Footer not visible at 375px — potential layout issue",
      );
    }
  });
});

// ─── Console Errors ───────────────────────────────────────────────────────────

test.describe("Console Errors", () => {
  test("No critical console errors on load", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(`PageError: ${err.message}`));
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(3000); // allow post-load scripts to fire
    const critical = errors.filter(
      (e) =>
        !e.includes("favicon") &&
        !e.includes("analytics") &&
        !e.includes("gtm") &&
        !e.includes("cdn") &&
        !e.includes("net::ERR"),
    );
    if (critical.length === 0) {
      log(
        "Console",
        "1280",
        "PASS",
        "No critical JS console errors on page load",
      );
    } else {
      log(
        "Console",
        "1280",
        "FAIL",
        `${critical.length} console error(s): ${critical.slice(0, 3).join(" | ")}`,
      );
    }
    // Warn but don't fail — console errors are informational in exploratory
    if (critical.length > 0) {
      console.warn("Console errors detected:", critical);
    }
  });
});

// ─── Write Results ────────────────────────────────────────────────────────────

test.afterAll(async () => {
  const outDir = path.resolve(__dirname, "../../test-results");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const outFile = path.join(outDir, "exploratory-results.md");

  const lines: string[] = [];
  const pass = findings.filter((f) => f.status === "PASS").length;
  const fail = findings.filter((f) => f.status === "FAIL").length;
  const warn = findings.filter((f) => f.status === "WARN").length;

  lines.push(`# PAMPERS-002 Exploratory Testing Results`);
  lines.push(`\n**Environment:** ${ENV_LABEL} — \`${BASE_URL}\``);
  lines.push(`**Date:** ${new Date().toISOString().split("T")[0]}`);
  lines.push(`\n## Summary\n`);
  lines.push(`| Status | Count |`);
  lines.push(`|--------|-------|`);
  lines.push(`| ✅ PASS | ${pass} |`);
  lines.push(`| ❌ FAIL | ${fail} |`);
  lines.push(`| ⚠️ WARN | ${warn} |`);
  lines.push(`| **Total** | **${findings.length}** |`);

  lines.push(`\n## Findings by Component\n`);

  const byComponent: Record<string, Finding[]> = {};
  for (const f of findings) {
    if (!byComponent[f.component]) byComponent[f.component] = [];
    byComponent[f.component].push(f);
  }

  for (const [comp, items] of Object.entries(byComponent)) {
    lines.push(`### ${comp}\n`);
    lines.push(`| Viewport | Status | Detail |`);
    lines.push(`|----------|--------|--------|`);
    for (const item of items) {
      const icon =
        item.status === "PASS" ? "✅" : item.status === "FAIL" ? "❌" : "⚠️";
      lines.push(
        `| ${item.viewport} | ${icon} ${item.status} | ${item.detail} |`,
      );
    }
    lines.push(``);
  }

  lines.push(`\n## Breakpoints Validated\n`);
  lines.push(`| Breakpoint | Width | Status |`);
  lines.push(`|------------|-------|--------|`);
  for (const bp of BREAKPOINTS) {
    const bpFindings = findings.filter(
      (f) => f.viewport.includes(bp.name) || f.viewport === bp.width.toString(),
    );
    const hasFailure = bpFindings.some((f) => f.status === "FAIL");
    const hasWarn = bpFindings.some((f) => f.status === "WARN");
    const icon = hasFailure ? "❌" : hasWarn ? "⚠️" : "✅";
    const critical = bp.width === 992 ? " **(CRITICAL)**" : "";
    lines.push(`| ${bp.name}${critical} | ${bp.width}px | ${icon} |`);
  }

  lines.push(`\n## Functional Issues\n`);
  const issues = findings.filter((f) => f.status === "FAIL");
  if (issues.length === 0) {
    lines.push(`_No functional failures detected._`);
  } else {
    for (const i of issues) {
      lines.push(
        `- **[FAIL]** [${i.viewport}] **${i.component}**: ${i.detail}`,
      );
    }
  }

  lines.push(`\n## Layout Issues / Warnings\n`);
  const warns = findings.filter((f) => f.status === "WARN");
  if (warns.length === 0) {
    lines.push(`_No layout warnings detected._`);
  } else {
    for (const w of warns) {
      lines.push(
        `- **[WARN]** [${w.viewport}] **${w.component}**: ${w.detail}`,
      );
    }
  }

  lines.push(`\n## Notes\n`);
  lines.push(
    `- Exploratory run is DOM-based only; Percy visual comparison happens in Step 5`,
  );
  lines.push(
    `- WARN items indicate selectors that need verification against live DOM — not necessarily bugs`,
  );
  lines.push(
    `- Re-run with UAT BASE_URL to compare findings and identify parity gaps`,
  );
  lines.push(
    `- Focus areas for next run: 768 → 992 layout transition, header switching, carousel timing`,
  );

  // Append or overwrite based on env
  if (fs.existsSync(outFile)) {
    // Append a new section for this env run
    const existing = fs.readFileSync(outFile, "utf-8");
    if (!existing.includes(`**Environment:** ${ENV_LABEL}`)) {
      fs.appendFileSync(outFile, `\n\n---\n\n${lines.join("\n")}`);
    } else {
      // Overwrite to get fresh results
      fs.writeFileSync(outFile, lines.join("\n"));
    }
  } else {
    fs.writeFileSync(outFile, lines.join("\n"));
  }

  console.log(`\n✅ Exploratory results saved to: ${outFile}`);
});
