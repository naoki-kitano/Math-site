// Check both directions after resizing. A question that fits at 390 × 844
// can still lose the bottom half of a control when the browser chrome opens.
import {createRequire} from "node:module";
import assert from "node:assert/strict";

const env = process.env;
const engine = env.MATHCANVAS_ENGINE ?? "webkit";
const {devices, [engine]: driver} = createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)("playwright");
const base = (env.MATHCANVAS_CHECK_URL ?? "http://localhost:3000").replace(/\/$/, "");
const ext = env.MATHCANVAS_STATIC === "1" ? ".html" : "";
const sizes = [
  [320, 568, 602, 632, 651, 700, 761],
  [360, 640, 668, 720, 780],
  [375, 625, 667, 730, 775, 812],
  [390, 625, 650, 651, 664, 684, 710, 735, 741, 763, 780, 812, 844],
  [393, 852], [412, 915], [414, 650, 704, 736, 812, 896], [430, 740, 932],
].flatMap(([width, ...heights]) => heights.map(height => ({width, height})));

async function inspect(resized) {
  const root = document.querySelector("#basics .mathi-paced-visual");
  const find = selector => root.querySelector(selector);
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
  const results = [];
  let graphOffset;
  async function read(expected) {
    await document.fonts.ready;
    // The step is laid out on a frame. WebKit can scroll to a fragment on the next one.
    await frame();
    await frame();
    await frame();
    const bar = find(".learning-step-controls").getBoundingClientRect().top;
    const header = document.querySelector(".topbar").getBoundingClientRect().bottom;
    const body = find("[data-step-content]").getBoundingClientRect();
    const title = find("h3").getBoundingClientRect();
    const controls = root.querySelectorAll(":scope > .unit-reduced, :scope > .mathi-visual-options > summary");
    const problems = [];
    if (root.dataset.stage !== String(expected)) problems.push("wrong step");
    const graph = find(".parabola-diagram");
    if (graph) {
      const offset = graph.getBoundingClientRect().top - root.getBoundingClientRect().top;
      graphOffset ??= offset;
      if (Math.abs(offset - graphOffset) > 1) problems.push({graphOffset, offset});
      const captions = [...root.querySelectorAll(".operation-captions > p")];
      const readable = captions.filter(p => getComputedStyle(p).visibility === "visible");
      if (readable.length !== 1 || readable[0] !== captions[expected] ||
          readable[0].getAttribute("aria-hidden") !== "false") problems.push("incorrect caption");
    }
    if (!controls.length) problems.push("missing control");
    if (title.top < header - 1 && title.bottom > header + 1) problems.push("partial heading");
    if (body.top < header - 2 || body.bottom > bar + 2) problems.push("graph or current explanation");
    if (document.documentElement.scrollWidth > innerWidth + 2) problems.push("horizontal overflow");
    for (const toggle of controls) {
      const range = document.createRange();
      range.selectNodeContents(toggle);
      const {top, bottom} = range.getBoundingClientRect();
      // Optional variations may be entirely below the fold.
      if (!range.getClientRects().length || (top < bar - 1 && bottom > bar + 1))
        problems.push({control:toggle.textContent, top, bottom, bar});
    }
    results.push({step:expected, problems});
  }
  document.getElementById("basics").scrollIntoView({block:"start", behavior:"instant"});
  await frame();
  if (resized) {
    find(".step-next").click();
    await read(1);
    find(".step-previous").click();
  }
  await read(0);
  for (const stage of [1, 2, 1, 0]) {
    find(Number(root.dataset.stage) < stage ? ".step-next" : ".step-previous").click();
    await read(stage);
  }
  return results;
}

const browser = await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
try {
  const page = await browser.newPage({...devices["iPhone 13"], deviceScaleFactor:1, locale:"ja-JP", reducedMotion:"reduce"});
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  let displays = 0;
  for (const slug of ["m1-parabola-translation", "m1-interval-extrema"]) {
    await page.goto(base + "/learn/" + slug + ext + "#basics", {waitUntil:"domcontentloaded"});
    await page.waitForFunction(() => {
      // The loading panel has the same proportions and a disabled button.
      // Take a reference only after the interactive graph replaces it.
      const next = document.querySelector('#basics:not([hidden]) .mathi-paced-visual[data-stage="0"] .step-next:enabled');
      return next && Object.keys(next).some(key => key.startsWith("__reactProps$") && next[key].onClick);
    });
    for (const [i, viewport] of sizes.entries()) {
      await page.setViewportSize(viewport);
      const rows = await page.evaluate(inspect, i > 0);
      displays += rows.length;
      for (const row of rows)
        if (row.problems.length) errors.push({slug, ...viewport, ...row});
    }
  }
  console.log({engine, viewports:sizes.length, displays, failures:errors.length});
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
