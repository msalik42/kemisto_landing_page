const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
// Compile the actual TS/TSX components for React rendering, without a browser or application server.
const resolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  return resolveFilename.call(
    this,
    request.startsWith("@/") ? path.join(root, request.slice(2)) : request,
    ...args,
  );
};
for (const extension of [".ts", ".tsx"]) {
  Module._extensions[extension] = (module, filename) => {
    const result = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.ReactJSX,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    });
    module._compile(result.outputText, filename);
  };
}
const { translate } = require("../lib/i18n.ts");
const catalogue = require("../lib/hi.json");
const { LanguageContext, Localized } = require("../components/language.tsx");
const sections = require("../components/sections.tsx");
const { faqs, pharmacyPlan, templates } = require("../lib/content.ts");
function render(children, hindi) {
  return renderToStaticMarkup(
    React.createElement(
      LanguageContext.Provider,
      { value: { hindi, setHindi() {} } },
      React.createElement(Localized, null, children),
    ),
  );
}
test("footer links have unique sibling keys even when destinations repeat", () => {
  function verify(node) {
    if (Array.isArray(node)) {
      const keys = new Set();
      for (const child of node) {
        if (React.isValidElement(child) && child.key !== null) {
          assert(!keys.has(child.key), `Duplicate sibling key: ${child.key}`);
          keys.add(child.key);
        }
        verify(child);
      }
    } else if (React.isValidElement(node)) verify(node.props.children);
  }
  verify(sections.Footer());
  for (const hindi of [false, true]) {
    const html = render(sections.Footer(), hindi);
    assert.equal((html.match(/href="#features"/g) || []).length, 2);
    assert(html.includes('href="#store-qr"'));
  }
});
test("Hindi catalogue covers every FAQ, plan feature and template description", () => {
  for (const source of [
    ...faqs.flat(),
    pharmacyPlan.name,
    pharmacyPlan.description,
    ...pharmacyPlan.features,
    ...templates.map((t) => t.description),
  ]) {
    assert.notEqual(translate(source, "hi"), source, source);
    assert.match(translate(source, "hi"), /[\u0900-\u097f]/u, source);
  }
});
test("all page sections render with Hindi copy and return to English", () => {
  const children = [
    "Hero",
    "ProblemSolution",
    "Features",
    "HowItWorks",
    "Integrations",
    "Templates",
    "Dashboard",
    "StoreQR",
    "Transparency",
    "PricingSection",
    "AddressSection",
    "Testimonials",
    "FAQSection",
    "FinalCTA",
    "Footer",
  ].map((name) => React.cloneElement(sections[name](), { key: name }));
  const hindi = render(children, true);
  const english = render(children, false);
  for (const source of [
    "From the counter to the web.",
    "Manage Everything From One Dashboard",
    "Generate a QR code for your store.",
    "Choose your pharmacy’s website address.",
    "Sample stories illustrating how Kemisto can help pharmacies. These are not customer testimonials.",
    "Questions from pharmacy owners.",
    "Privacy Policy",
    "Create Website",
  ]) {
    assert(hindi.includes(translate(source, "hi")), source);
    assert(
      english.includes(source.replaceAll("’", "&#x27;")) ||
        english.includes(source),
      source,
    );
  }
  assert(!hindi.includes("Customer stories will appear here"));
});
test("labels and descriptions translate while identifiers, URLs and entered names remain intact", () => {
  const node = React.createElement(
    "label",
    { htmlFor: "store-name" },
    "Your medical store name",
    React.createElement("input", {
      id: "store-name",
      placeholder: "e.g. LifeCare Pharmacy",
      "aria-label": "Your medical store name",
      defaultValue: "LifeCare Pharmacy",
    }),
    React.createElement(
      "a",
      { href: "https://lifecare.kemisto.com/" },
      "Create Website",
    ),
  );
  const html = render(node, true);
  assert(html.includes('id="store-name"'));
  assert(html.includes('value="LifeCare Pharmacy"'));
  assert(html.includes('href="https://lifecare.kemisto.com/"'));
  assert(html.includes(translate("Your medical store name", "hi")));
  assert(html.includes(translate("e.g. LifeCare Pharmacy", "hi")));
});
test("translated dialog copy can switch back and dynamic titles retain their parameters", () => {
  const source = "Make this pharmacy website yours.";
  assert.equal(translate(translate(source, "hi"), "en"), source);
  assert.match(translate("Explore the Business plan.", "hi"), /बिज़नेस/);
  assert(
    translate("Create lifecare.kemisto.com", "hi").includes(
      "lifecare.kemisto.com",
    ),
  );
  for (const [source, hindi] of Object.entries(catalogue)) {
    assert(source.trim() && hindi.trim());
    assert.match(hindi, /[\u0900-\u097f]/u, source);
  }
});

test("partner application renders labelled contact controls in English and Hindi, with city selection pending real data", () => {
  const Partner = require("../components/partner-application.tsx").default;
  const dictionary = require("../lib/partner-hi.json");
  const english = render(React.createElement(Partner), false),
    hindi = render(React.createElement(Partner), true);
  assert(english.includes("Help your city&#x27;s pharmacies get online."));
  assert(hindi.includes(dictionary["Help your city's pharmacies get online."]));
  assert(english.includes("Full name"));
  assert(hindi.includes(dictionary["Full name"]));
  assert(english.includes('autoComplete="tel-national"'));
  assert(english.includes('value="Uttar Pradesh"'));
  assert(english.includes("Loading cities..."));
  assert(!english.includes("Application received"));
  const footer = render(sections.Footer({ homePage: false }), true);
  assert(footer.includes('href="/become-a-partner"'));
  assert(footer.includes(catalogue["Become a Partner"]));
});

test("single pricing plan shows six free months and per-branch fees from month seven", () => {
  const html = render(sections.PricingSection(), false);
  assert.equal((html.match(/class="complete-plan"/g) || []).length, 1);
  assert(html.includes("Kemisto Complete"));
  assert(!html.includes("Currently active"));
  assert(!html.includes("promotion-status"));
  assert.equal(pharmacyPlan.introductoryMonths, 6);
  assert(html.includes("First 6 months"));
  assert(html.includes("Total for the first 6 months per branch"));
  assert(!/first.year|year two|12 months/i.test(html));
  for (const text of Object.values(pharmacyPlan.promotion))
    assert(html.includes(text));
  assert(html.includes("\u20b90"));
  assert(html.includes("One-time registration per branch"));
  assert(html.includes("\u20b9500"));
  assert(html.includes("From month 7"));
  assert(html.includes("\u20b9299"));
  assert(html.includes("/month per branch"));
  assert(!html.includes("2,999"));
  assert(!html.includes("/year"));
  assert(!html.includes("Choose Professional"));
  for (const feature of pharmacyPlan.features) assert(html.includes(feature));
  const hi = render(sections.PricingSection(), true);
  for (const text of [
    "First 6 months",
    "Total for the first 6 months per branch",
    "No monthly subscription fee for the first 6 months.",
    "One-time registration per branch",
    "From month 7",
    "/month per branch",
    ...Object.values(pharmacyPlan.promotion),
  ])
    assert(hi.includes(translate(text, "hi")));
});
