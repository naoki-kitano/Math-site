// Compare cold lesson entries in a Pages preview. Count JS once per URL.
// Include the HTML separately so moving lesson content into the document
// cannot masquerade as a reduction in the combined payload.
// gzip is a same-settings estimate, not a measurement of the hosting service.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";
import { entryAssets, waitForEntry } from "./entry-assets.mjs";

const env = process.env;
const { chromium } = createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)("playwright");
const base = (env.MATHCANVAS_CHECK_URL ?? "http://localhost:3000").replace(/\/$/, "");
const ext = env.MATHCANVAS_STATIC === "1" ? ".html" : "";
const slugs = env.MATHCANVAS_SLUGS?.split(",").map(s => s.trim()) ??
  ["jr-signed-add", "logarithm-base-change", "m3-trigonometric-limits", "ma-posterior-probability"];
assert.ok(slugs.length && slugs.every(s => /^[a-z0-9-]+$/.test(s)));
const expected = ext ? await entryAssets(env.MATHCANVAS_CLIENT ?? "dist/client", slugs) : new Map();
const browser = await chromium.launch({ executablePath: env.MATHCANVAS_CHROMIUM ?? env.MATHCANVAS_BROWSER });
const sizes = bytes => ({ bytes: bytes.length, gzip: gzipSync(bytes).length });
// Static assets are immutable within one build. Only reuse the offline
// compression result. Each browser context still requests its own scripts.
const compressed = new Map();

async function measure(route, required = []) {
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
    const documentResponse = await page.goto(base + route, { waitUntil: "load" });
    assert.ok(documentResponse?.ok(), route);
    if (route !== "/") {
      await page.waitForFunction(() =>
        [...document.querySelectorAll(".task-pane:not([hidden]) .step-next")]
          .some(el => !el.disabled && el.getClientRects().length && Object.keys(el).some(k => k.startsWith("__reactProps$"))));
    }
    await waitForEntry(page, required);
    assert.ok(scripts.size > 0, route);
    assert.ok(!Array.from(scripts.keys()).some(url=>new URL(url).pathname.endsWith(".retry.js")),
      "No recovery module on a normal visit to "+route);
    const files = [];
    for (const [url, response] of scripts) {
      let size = compressed.get(url);
      if (!size) {
        size = sizes(await response.body());
        assert.ok(size.bytes, url);
        if (ext) compressed.set(url, size);
      }
      files.push({ file: new URL(url).pathname, ...size });
    }
    assert.deepEqual(errors, [], route);
    const fetched = new Set(files.map(f => f.file));
    for (const file of required) assert.ok(fetched.has(file), route + " missing response " + file);
    const sum = key => files.reduce((total, f) => total + f[key], 0);
    const html = sizes(await documentResponse.body());
    const bytes = sum("bytes"), gzip = sum("gzip");
    const htmlAndScripts = { bytes: bytes + html.bytes, gzip: gzip + html.gzip };
    return { route, bytes, gzip, html, htmlAndScripts, files: files.sort((a, b) => b.bytes - a.bytes) };
  } finally {
    await page.close();
  }
}

try {
  const entries = [await measure("/")];
  for (const slug of slugs) entries.push(await measure("/learn/" + slug + ext, expected.get(slug)));
  console.log(JSON.stringify(entries, null, 2));
} finally {
  await browser.close();
}
