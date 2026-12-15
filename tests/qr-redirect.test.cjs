const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const ts = require("typescript");
const filename = path.resolve(__dirname, "../app/q/[code]/route.ts");
const route = new Module(filename, module);
route.filename = filename;
route.paths = module.paths;
route._compile(
  ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText,
  filename,
);
const GET = route.exports.GET;
function setup(t, body, status = 200) {
  const previous = process.env.STOREFRONT_BASE_DOMAIN;
  process.env.STOREFRONT_BASE_DOMAIN = "localhost";
  t.after(() => {
    if (previous === undefined) delete process.env.STOREFRONT_BASE_DOMAIN;
    else process.env.STOREFRONT_BASE_DOMAIN = previous;
  });
  t.mock.method(globalThis, "fetch", async (_url, options) => {
    assert.equal(options.cache, "no-store");
    return Response.json(body, { status });
  });
}
const scan = (code = "ABCD234567") =>
  GET(new Request("http://localhost:3000/q/" + code), {
    params: Promise.resolve({ code }),
  });
test("assigned QR uses an uncached temporary redirect to the current branch", async (t) => {
  setup(t, { state: "ready", url: "http://lifecare.localhost:3002/" });
  const response = await scan();
  assert.equal(response.status, 302);
  assert.equal(
    response.headers.get("location"),
    "http://lifecare.localhost:3002/",
  );
  assert.match(response.headers.get("cache-control"), /no-store/);
  assert.match(response.headers.get("x-robots-tag"), /noindex/);
});
test("missing, unassigned, disabled and unpublished codes do not redirect", async (t) => {
  for (const [state, status, text] of [
    ["unknown", 404, "not found"],
    ["unassigned", 200, "Not activated yet"],
    ["disabled", 410, "unavailable"],
    ["unavailable", 503, "unavailable"],
  ]) {
    await t.test(state, async (sub) => {
      setup(sub, { state });
      const response = await scan();
      assert.equal(response.status, status);
      assert.equal(response.headers.get("location"), null);
      assert((await response.text()).includes(text));
    });
  }
});
test("QR redirect blocks untrusted URLs and handles resolver failure", async (t) => {
  for (const url of [
    "https://evil.test",
    "https://lifecare.localhost.evil.test",
    "javascript:alert(1)",
    "https://user:pass@lifecare.localhost",
  ])
    await t.test(url, async (sub) => {
      setup(sub, { state: "ready", url });
      const response = await scan();
      assert.equal(response.status, 503);
      assert.equal(response.headers.get("location"), null);
    });
  await t.test("upstream failure", async (sub) => {
    setup(sub, {}, 503);
    assert.equal((await scan()).status, 503);
  });
  assert.equal((await scan("1")).status, 404);
});
