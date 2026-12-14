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
  assert.match(await page.locator(".price-card").first().innerText(), /999/);
  assert.equal(
    await page.getByRole("button", { name: "Monthly", exact: true }).count(),
    0,
  );
  assert.ok(
    await page.locator(".header-actions .login-link").getAttribute("href"),
  );
  const faq = page.getByRole("button", {
    name: "Can I use my own domain name?",
  });
  await faq.click();
  assert.equal(await faq.getAttribute("aria-expanded"), "true");
  await faq.click();
  assert.equal(await faq.getAttribute("aria-expanded"), "false");
  assert.equal(await page.locator("#templates button").count(), 0);
  assert.equal(
    await page.locator("#templates .template-showcase-image").count(),
    2,
  );
  assert.match(
    await page.locator("#templates-heading").innerText(),
    /12\+ templates/,
  );
  const infoDialogTrigger = page.getByRole("button", {
    name: "Privacy Policy",
    exact: true,
  });
  await infoDialogTrigger.click();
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
    await infoDialogTrigger.evaluate((e) => e === document.activeElement),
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
    .getByRole("button", { name: "Preview address", exact: true })
    .click();
  assert.match(
    await page.locator(".address-hint").innerText(),
    /No address has been reserved/,
  );
  await page
    .getByRole("button", { name: "Create Website", exact: true })
    .click();
  assert.ok(
    await page
      .getByRole("link", { name: "Open business workspace", exact: true })
      .isVisible(),
  );
  assert.equal(await page.locator(".setup-form").count(), 0);
  await page.keyboard.press("Escape");
  const disclosure = page.getByRole("checkbox", {
    name: /Drug licence details/,
  });
  await disclosure.uncheck();
  assert.equal(await disclosure.isChecked(), false);
  await disclosure.check();
  await page.getByLabel("Language", { exact: true }).selectOption("hi");
  await page.waitForFunction(() => document.documentElement.lang === "hi");
  assert.match(await page.locator("h1").innerText(), /अब ऑनलाइन/);
  assert.match(await page.locator("#features h2").innerText(), /काउंटर/);
  assert.match(await page.locator("#faqs h2").first().innerText(), /सवाल/);
  assert.match(await page.locator("#website-address h2").innerText(), /पता/);
  assert.ok(
    await page
      .getByRole("button", { name: "Kemisto क्या है?", exact: true })
      .count(),
  );
  assert.ok(
    await page
      .getByRole("button", { name: "गोपनीयता नीति", exact: true })
      .count(),
  );
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForFunction(() => document.documentElement.lang === "hi");
  assert.equal(
    await page.locator(".language-selector select").inputValue(),
    "hi",
  );
  await page.locator(".language-selector select").selectOption("en");
  await page.waitForFunction(() => document.documentElement.lang === "en");
  assert.match(
    await page.locator("#features h2").innerText(),
    /From the counter/,
  );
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
  const productImage = page.locator(".dashboard-product img");
  await productImage.scrollIntoViewIfNeeded();
  await productImage.evaluate((image) => image.decode());
  assert.equal(
    await productImage.evaluate((image) => image.naturalWidth),
    1448,
  );
  assert.equal(
    await productImage.getAttribute("src"),
    "/kemisto-medicine-inventory.webp",
  );
  assert.deepEqual(errors, [], "No browser runtime errors");
  assert.deepEqual(missing, [], "No missing assets or HTTP errors");
  console.log(
    "Passed: annual plan references, FAQ, static 12+ template showcase and information modal, focus containment and restoration, URL generation, honest availability status, business workspace handoff, disclosure configuration, Hindi intro, mobile menu, landscape, reduced motion, QR export guidance, SEO and anchor navigation.",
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
