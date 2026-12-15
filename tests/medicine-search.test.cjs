const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const resolve = Module._resolveFilename,
  load = Module._load;
Module._resolveFilename = function (request, ...args) {
  return resolve.call(
    this,
    request.startsWith("@/") ? path.join(root, request.slice(2)) : request,
    ...args,
  );
};
Module._load = function (request, ...args) {
  if (request === "next/navigation")
    return {
      useRouter: () => ({ push() {}, replace() {} }),
      useSearchParams: () => new URLSearchParams(),
    };
  return load.call(this, request, ...args);
};
for (const extension of [".ts", ".tsx"])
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
const {
  searchHref,
  cleanSearch,
  searchPage,
  pageNumbers,
  storeDirections,
} = require("../lib/medicine-search.ts");
const { MedicineSearchForm } = require("../components/medicine-search.tsx");
const {
  MedicineLocationProvider,
} = require("../components/medicine-location.tsx");
const { LanguageContext } = require("../components/language.tsx");
const catalogue = require("../lib/medicine-search-hi.json");

test("medicine search URLs encode input and never add precise location parameters", () => {
  const url = new URL(
    searchHref("ORS & zinc", "Pune", 2, 25),
    "https://kemisto.test",
  );
  assert.equal(url.pathname, "/search");
  assert.equal(url.searchParams.get("q"), "ORS & zinc");
  assert.equal(url.searchParams.get("city"), "Pune");
  assert.equal(url.searchParams.get("page"), "2");
  assert.equal(url.searchParams.get("radius"), "25");
  assert(!url.searchParams.has("latitude"));
  assert(!url.searchParams.has("longitude"));
  assert.equal(cleanSearch("  Para\n cetamol  "), "Para cetamol");
  assert.equal(cleanSearch("x".repeat(120)).length, 100);
});
test("numbered pagination stays within bounds and never duplicates first or last pages", () => {
  for (let total = 1; total <= 40; total++)
    for (let page = 1; page <= total; page++) {
      const middle = pageNumbers(page, total);
      const visible = [
        ...(middle[0] > 1 ? [1] : []),
        ...middle,
        ...(middle.at(-1) < total ? [total] : []),
      ];
      assert(visible.includes(page));
      assert.equal(new Set(visible).size, visible.length);
      assert(visible.every((value) => value >= 1 && value <= total));
    }
  assert.equal(searchPage("-2"), 1);
  assert.equal(searchPage("1000000"), 1000);
  assert.equal(searchPage("abc"), 1);
});
test("directions use public store coordinates, with a readable address fallback", () => {
  const store = {
    name: "LifeCare",
    address: "Market Road",
    city: "Pune",
    location: { latitude: 18.52, longitude: 73.85 },
  };
  assert.equal(
    new URL(storeDirections(store)).searchParams.get("destination"),
    "18.52,73.85",
  );
  assert.equal(
    new URL(storeDirections({ ...store, location: null })).searchParams.get(
      "query",
    ),
    "LifeCare, Market Road, Pune",
  );
});
test("search page form renders in both languages with accessible fields and no server geolocation access", () => {
  for (const hindi of [false, true]) {
    const html = renderToStaticMarkup(
      React.createElement(
        LanguageContext.Provider,
        { value: { hindi, setHindi() {} } },
        React.createElement(
          MedicineLocationProvider,
          null,
          React.createElement(MedicineSearchForm),
        ),
      ),
    );
    for (const text of [
      "Medicine name",
      "City or area (optional)",
      "Find stores",
      "Use my location",
    ])
      assert(html.includes(hindi ? catalogue[text] : text));
    assert(html.includes('name="q"'));
    assert(html.includes('name="city"'));
    assert(html.includes('type="submit"'));
  }
});

const FindMedicineLink =
  require("../components/find-medicine-link.tsx").default;
test("homepage medicine entry is a simple localized link without input fields", () => {
  for (const hindi of [false, true]) {
    const html = renderToStaticMarkup(
      React.createElement(
        LanguageContext.Provider,
        { value: { hindi, setHindi() {} } },
        React.createElement(FindMedicineLink),
      ),
    );
    assert(html.includes('href="/search"'));
    assert(!html.includes("<input"));
    assert(
      hindi
        ? /[\u0900-\u097f]/u.test(html)
        : html.includes("Find a medical store near me"),
    );
  }
});
