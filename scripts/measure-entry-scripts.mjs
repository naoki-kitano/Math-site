// Compare cold lesson entries in a Pages preview. Count JS once per URL.
// gzip is a same-settings estimate, not a measurement of the hosting service.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";

const env = process.env;
const { chromium } = createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)("playwright");
const base = (env.MATHCANVAS_CHECK_URL ?? "http://localhost:3000").replace(/\/$/, "");
const ext = env.MATHCANVAS_STATIC === "1" ? ".html" : "";
const slugs = env.MATHCANVAS_SLUGS?.split(",").map(s => s.trim()) ??
  ["jr-signed-add", "logarithm-base-change", "m3-trigonometric-limits", "ma-posterior-probability"];
assert.ok(slugs.length && slugs.every(s => /^[a-z0-9-]+$/.test(s)));
const browser = await chromium.launch({ executablePath: env.MATHCANVAS_CHROMIUM ?? env.MATHCANVAS_BROWSER });

async function measure(route) {
  // Use a separate context so neither progress nor HTTP cache crosses routes.
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, locale: "ja-JP", reducedMotion: "reduce" });
  try {
    const scripts = new Map();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => errors.push(request.url()));
    page.on("response", response => {
      const url = response.url();
      if (response.status() >= 400) errors.push(url);
      if (response.ok() && new URL(url).pathname.endsWith(".js")) scripts.set(url, response);
    });
    page.setDefaultTimeout(90000);
    await page.goto(base + route, { waitUntil: "load" });
    if (route !== "/") {
      await page.waitForFunction(() =>
        [...document.querySelectorAll(".task-pane:not([hidden]) .step-next")]
          .some(el => el.getClientRects().length && Object.keys(el).some(k => k.startsWith("__reactProps$"))));
    }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState("networkidle");
    assert.ok(scripts.size > 0, route);
    assert.ok(!Array.from(scripts.keys()).some(url=>new URL(url).pathname.endsWith(".retry.js")),
      "No recovery module on a normal visit to "+route);
    const files = [];
    for (const [url, response] of scripts) {
      const bytes = await response.body();
      assert.ok(bytes.length, url);
      files.push({ file: new URL(url).pathname, bytes: bytes.length, gzip: gzipSync(bytes).length });
    }
    assert.deepEqual(errors, [], route);
    const sum = key => files.reduce((total, f) => total + f[key], 0);
    return { route, bytes: sum("bytes"), gzip: sum("gzip"), files: files.sort((a, b) => b.bytes - a.bytes) };
  } finally {
    await page.close();
  }
}

try {
  const entries = [];
  for (const route of ["/", ...slugs.map(slug => "/learn/" + slug + ext)]) entries.push(await measure(route));
  console.log(JSON.stringify(entries, null, 2));
} finally {
  await browser.close();
}
