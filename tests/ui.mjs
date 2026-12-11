import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const browser = process.env.CDP_URL
  ? await chromium.connectOverCDP(process.env.CDP_URL)
  : await chromium.launch({ headless: true });
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const missing = [];
page.on("response", (r) => {
  if (r.status() >= 400) missing.push(`${r.status()} ${r.url()}`);
});
const base = process.env.BASE_URL || "http://localhost:3000";
const results = [];
await mkdir("test-results", { recursive: true });
try {
  for (const width of [1440, 1920, 768, 375, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => ({
      viewport: innerWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    assert.ok(
      overflow.scroll <= width + 1,
      `Horizontal overflow at ${width}: ${JSON.stringify(overflow)}`,
    );
    assert.equal(await page.locator("h1").count(), 1);
    await page.screenshot({
      path: `test-results/kemisto-${width}.png`,
      fullPage: true,
    });
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    const axe = await page.evaluate(async () =>
      window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      }),
    );
    const issues = axe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    }));
    results.push({ width, overflow, accessibility: issues });
    console.log(
      `Viewport ${width}: no horizontal overflow; ${issues.length} accessibility rule violations`,
    );
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base, { waitUntil: "networkidle" });
  assert.match(await page.title(), /Kemisto/);
  assert.equal(await page.locator('meta[property="og:title"]').count(), 1);
  JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  const brokenAnchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .map((l) => l.getAttribute("href"))
        .filter((href) => !document.getElementById(href.slice(1))),
    );
  assert.deepEqual(brokenAnchors, []);
  await page.getByRole("button", { name: "Monthly", exact: true }).click();
  assert.match(await page.locator(".price-card").first().innerText(), /₹99/);
  await page.getByRole("button", { name: /Yearly/ }).click();
  assert.match(await page.locator(".price-card").first().innerText(), /₹999/);
  const faq = page.getByRole("button", {
    name: "Can I use my own domain name?",
  });
  await faq.click();
  assert.equal(await faq.getAttribute("aria-expanded"), "true");
  await faq.click();
  assert.equal(await faq.getAttribute("aria-expanded"), "false");
  const choices = page
    .getByRole("group", { name: "Choose a pharmacy website template" })
    .getByRole("button");
  assert.equal(await choices.count(), 6);
  await choices.nth(4).click();
  assert.equal(await choices.nth(4).getAttribute("aria-pressed"), "true");
  assert.equal(
    await page.locator("#studio-template-name").innerText(),
    "Minimal Navy",
  );
  assert.ok(
    await page.locator(".studio-browser .pharmacy-preview.navy").count(),
  );
  await page
    .getByRole("button", { name: "Preview Minimal Navy", exact: true })
    .click();
  assert.equal(await page.locator("dialog").evaluate((d) => d.open), true);
  assert.equal(
    await page.locator("dialog #modal-title").innerText(),
    "Minimal Navy",
  );
  await page.keyboard.press("Escape");
  await choices.first().click();
  await page
    .getByRole("button", { name: "Preview Emerald Healthcare", exact: true })
    .click();
  assert.equal(await page.locator("dialog").evaluate((d) => d.open), true);
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    assert.ok(
      await page.evaluate(() => !!document.activeElement.closest("dialog")),
      "Dialog must contain keyboard focus",
    );
  }
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("dialog").evaluate((d) => d.open), false);
  assert.equal(
    await page
      .getByRole("button", { name: "Preview Emerald Healthcare", exact: true })
      .evaluate((e) => e === document.activeElement),
    true,
  );
  await page
    .getByLabel("Your medical store name")
    .fill("Health & Care Pharmacy");
  assert.equal(
    await page.locator(".url-preview").innerText(),
    "health-care.kemisto.com",
  );
  await page
    .getByRole("button", { name: "Check availability", exact: true })
    .click();
  assert.match(
    await page.locator(".address-hint").innerText(),
    /cannot be verified/,
  );
  await page
    .getByRole("button", { name: "Create Website", exact: true })
    .click();
  const form = page.locator(".setup-form");
  await form.getByRole("button", { name: "Continue to preview" }).click();
  assert.equal(await form.evaluate((f) => f.checkValidity()), false);
  await page
    .getByLabel("Medical store name", { exact: true })
    .fill("LifeCare Pharmacy");
  await page.getByLabel("Work email").fill("demo@example.com");
  await page.getByRole("checkbox", { name: /I understand/ }).check();
  await form.getByRole("button", { name: "Continue to preview" }).click();
  assert.ok(await page.locator(".form-success").isVisible());
  await page.keyboard.press("Escape");
  const disclosure = page.getByRole("checkbox", {
    name: /Drug licence details/,
  });
  await disclosure.uncheck();
  assert.equal(await disclosure.isChecked(), false);
  await disclosure.check();
  await page.getByLabel("Language", { exact: true }).selectOption("hi");
  assert.match(await page.locator("h1").innerText(), /अब ऑनलाइन/);
  await page.getByLabel("Language", { exact: true }).selectOption("en");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  assert.equal(
    await page
      .getByRole("button", { name: "Close menu", exact: true })
      .getAttribute("aria-expanded"),
    "true",
  );
  await page
    .locator("#main-navigation")
    .getByRole("link", { name: "Features", exact: true })
    .click();
  assert.equal(
    await page
      .getByRole("button", { name: "Open menu", exact: true })
      .getAttribute("aria-expanded"),
    "false",
  );
  await page.setViewportSize({ width: 667, height: 375 });
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  );
  await page.screenshot({
    path: "test-results/kemisto-landscape.png",
    fullPage: true,
  });
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
    "auto",
  );
  const downloadButton = page.getByRole("button", {
    name: "Download QR preview",
    exact: true,
  });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    downloadButton.click(),
  ]);
  assert.equal(download.suggestedFilename(), "kemisto-qr-demonstration.svg");
  await page.keyboard.press("Escape");
  assert.deepEqual(errors, [], "No browser runtime errors");
  assert.deepEqual(missing, [], "No missing assets or HTTP errors");
  console.log(
    "Passed: pricing, FAQ, template selection and modal, focus containment and restoration, URL generation, honest availability status, form validation, disclosure configuration, Hindi intro, mobile menu, landscape, reduced motion, QR preview download, SEO and anchor navigation.",
  );
  await writeFile(
    "test-results/ui-audit.json",
    JSON.stringify(
      { results, errors, missing, interactions: "passed" },
      null,
      2,
    ),
  );
  assert.equal(
    results.reduce((sum, r) => sum + r.accessibility.length, 0),
    0,
    "Accessibility violations must be resolved. See test-results/ui-audit.json.",
  );
} finally {
  await writeFile(
    "test-results/ui-audit.json",
    JSON.stringify({ results, errors, missing }, null, 2),
  );
  await context.close();
  await browser.close();
}
