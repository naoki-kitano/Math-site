// Exercise both routes to the same solution. A locator click can scroll an
// obscured link into view, so check and tap the actual viewport coordinates.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { installPictureWait } from "./picture-ready.mjs";

const env = process.env;
const pw = createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)("playwright");
const engine = env.MATHCANVAS_ENGINE ?? "webkit";
const base = (env.MATHCANVAS_CHECK_URL ?? "http://localhost:3000").replace(/\/$/, "");
const suffix = env.MATHCANVAS_STATIC === "1" ? ".html" : "";
const cases = [
  ["ma-space-angle-distance", "ma-space-angle-distance-space-projection-1-v1", 1],
  ["m1-scatterplot", "m1-scatterplot-paired-points-2-v1", 2],
  ["ma-construction-division", "ma-construction-division-construct-equal-parts-1-v1", 2],
];

async function point(locator) {
  const target = await locator.evaluate(el => {
    const box = el.getBoundingClientRect();
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    return { label: el.textContent, x, y, height: box.height, top: box.top, bottom: box.bottom,
      hit: el.contains(document.elementFromPoint(x, y)) };
  });
  assert(target.hit && target.height >= 44, JSON.stringify(target));
  return target;
}

async function check(browser, [lesson, id, steps], hint, reducedMotion, {
  height = 548, width = 375, save = false, fullHeightDiagram = false, checkCircleLabels = false,
  checkCaption = false, checkSavedPosition = false,
} = {}) {
  const example = id.startsWith("#");
  const entry = example ? id : `?exercise=${id}#return-question`;
  const page = await browser.newPage({
    ...pw.devices["iPhone 13"], viewport: { width, height },
    deviceScaleFactor: 2, locale: "ja-JP", reducedMotion,
  });
  await page.addInitScript(installPictureWait);
  const errors = [];
  page.setDefaultTimeout(60000);
  page.on("pageerror", e => errors.push(e.message));
  try {
    const root = example
      ? page.locator(id === "#first-example" ? id : id + " > article.example")
      : page.locator("#return-question .question:visible");
    const next = root.locator(".step-next:visible");
    const settle = () => page.evaluate(async () => {
      await new Promise(requestAnimationFrame);
      await window.waitForVisiblePictures();
      await document.fonts.ready;
      for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame);
    });
    const tap = async locator => {
      const { x, y } = await point(locator);
      await page.touchscreen.tap(x, y);
      await settle();
    };
    await page.goto(`${base}/learn/${lesson}${suffix}${entry}`, { waitUntil: "networkidle" });
    await root.waitFor();
    await settle();
    if (!example) assert.equal(await root.getAttribute("data-question-id"), id);
    const initial = await point(next);
    if (hint) await tap(root.getByRole("button", { name: "ヒント", exact: true }));
    for (let i = 0; i < steps; i++) await tap(next);
    const current = await point(next);
    assert(Math.hypot(initial.x - current.x, initial.y - current.y) <= 2, id);
    const savedLayout = () => root.evaluate(el => {
      const box = selector => el.querySelector(selector).getBoundingClientRect();
      const prompt = box(".question-body > h3");
      const title = box(".walkthrough-current .step strong");
      const graph = box(".walkthrough-visuals svg");
      const status = el.querySelector(".feedback > h4")?.getBoundingClientRect();
      const header = document.querySelector(".topbar").getBoundingClientRect();
      return {
        prompt: prompt.top, header: header.bottom, title: title.top, graph: graph.top,
        gap: status ? status.left - title.right : null,
        separate: status && status.bottom <= title.top,
      };
    });
    const initialView = checkSavedPosition && await savedLayout();
    if (save) {
      await tap(root.getByRole("button", { name: "復習に残す", exact: true }));
      await root.locator(".feedback > h4").waitFor();
      await settle();
    }
    if (checkSavedPosition) {
      const saved = await savedLayout();
      assert(saved.prompt >= saved.header - 1 && saved.gap >= 8, JSON.stringify(saved));
      for (const key of ["prompt", "title", "graph"]) {
        assert(Math.abs(saved[key] - initialView[key]) <= 1, id + " moved " + key);
      }
      // The router can scroll to a fragment after the layout effect has
      // aligned the answer. A second scroll must not obscure its controls.
      await page.locator("#return-question").evaluate(el => el.scrollIntoView({ behavior: "auto" }));
      await settle();
      assert(Math.abs((await savedLayout()).graph - saved.graph) <= 1, id + " moved on fragment navigation");
      // The same title and confirmation cannot share a line at 320px.
      // On restoring the original size, no line of the prompt may be lost.
      await page.setViewportSize({ width: 320, height: 568 });
      await settle();
      assert((await savedLayout()).separate, id + " overlaps on a narrow screen");
      await page.setViewportSize({ width, height });
      await settle();
      const restored = await savedLayout();
      assert(restored.prompt >= restored.header - 1 && restored.gap >= 8, JSON.stringify(restored));
    }
    const edge = await next.evaluate(el => el.parentElement.getBoundingClientRect().top);
    const reading = root.locator(".example-walkthrough > details.supplement:visible");
    const summary = reading.locator(":scope > summary");
    const review = root.locator(".feedback .question-help > .text-link:visible");
    const top = await page.locator(".topbar").evaluate(el => el.getBoundingClientRect().bottom);
    const visible = async link => {
      const target = await point(link);
      assert(target.top >= top - 1 && target.bottom <= edge + 1, JSON.stringify(target));
    };
    if (save) {
      const toggle = root.locator(".feedback .formula-reduced:visible");
      for (const [pass, checked] of [false, true, false].entries()) {
        if (pass > 0) await tap(toggle);
        await visible(toggle);
        assert.equal(await toggle.locator("input").isChecked(), checked);
        const status = await root.locator(".feedback > h4").evaluate(el => {
          const range = document.createRange();
          range.selectNodeContents(el);
          const { top, bottom } = range.getBoundingClientRect();
          return { text: el.innerText, top, bottom };
        });
        assert.equal(status.text, "復習に残しました");
        assert(status.top >= top - 1 && status.bottom <= edge + 1, JSON.stringify(status));
      }
    }
    const checkActions = async () => {
      await visible(summary);
      if (example) {
        if (fullHeightDiagram) {
          const diagram = await root.locator(".walkthrough-current").boundingBox();
          assert(diagram && diagram.y >= top + 3 && diagram.y + diagram.height <= edge + 1,
            `${lesson}${id}: hidden diagram`);
        } else {
          const prompt = await root.locator(":scope > p").boundingBox();
          assert(prompt && prompt.y >= top - 1, `${lesson}${id}: hidden question`);
        }
        const toggle = root.locator(".walkthrough-current > .moving-figure > .formula-reduced:visible");
        if (await toggle.count()) await visible(toggle);
      } else {
        await visible(review);
        if (checkCaption) {
          const figure = root.locator(".walkthrough-visuals > .moving-figure");
          const prompt = await root.locator(".question-body > h3").boundingBox();
          const drawing = await figure.locator(":scope > svg").boundingBox();
          const relation = await figure.locator(":scope > figcaption").boundingBox();
          assert(prompt && prompt.y >= top - 1, id + " hidden question");
          assert(drawing && relation && relation.height > 0 && relation.y >= drawing.y + drawing.height - 1,
            id + " relation must follow the diagram");
          await visible(figure.locator(":scope > .formula-reduced"));
        }
      }
    };
    await checkActions();
    await tap(summary);
    await root.locator(".example-walkthrough > details.supplement[open]:visible").waitFor();
    await settle();
    await visible(summary);
    if (checkCircleLabels) {
      // Measure the labels after the SVG viewBox is scaled to the phone.
      const sizes = await reading.locator("svg.coordinate-diagram").evaluate(svg => {
        const matrix = svg.getScreenCTM();
        const scale = Math.hypot(matrix.a, matrix.b);
        return Array.from(svg.querySelectorAll("foreignObject > div"),
          label => parseFloat(getComputedStyle(label).fontSize) * scale);
      });
      assert(sizes.length >= 3 && sizes.every(size => size >= 13.95), JSON.stringify(sizes));
    }
    await tap(summary);
    assert.equal(await reading.evaluate(el => el.open), false);
    await checkActions();
    if (!example) {
      await tap(review);
      await root.locator(".diagnostic-sequence:visible,.local-repair:visible,.warmup-repair:visible").first().waitFor();
    }
    assert.deepEqual(errors, []);
    console.log(engine, example ? lesson + id : id, hint ? "after hint" : "direct", reducedMotion, height, "OK");
  } finally {
    await page.close();
  }
}

const browser = await pw[engine].launch({ executablePath: env.MATHCANVAS_BROWSER });
try {
  for (const mode of ["reduce", "no-preference"]) {
    for (const item of cases) {
      for (const hint of [false, true]) await check(browser, item, hint, mode);
    }
  }
  // At these heights the label can fit while the bottom of its tap
  // target is still behind the dock.
  if (engine === "webkit") {
    await check(browser, cases[1], false, "reduce", { height: 543 });
    await check(browser, cases[2], false, "reduce", { height: 581 });
  }
  const small = { width: 320, height: 568, save: true };
  const wave = ["trig-graphs", "trig-graphs-review-wave-v1", 2];
  await check(browser, wave, false, "no-preference", { save: true });
  await check(browser, wave, false, "no-preference", small);
  await check(browser, ["trig-graphs", "trig-graphs-practice-frequency-v1", 2], false, "no-preference", small);
  // A standalone integral, a drawing and a formula diagram occupy
  // different parts of the step. Check the disclosure on the affected step.
  for (const mode of ["reduce", "no-preference"]) {
    await check(browser, ["definite-integrals", "#example-2", 2], false, mode);
  }
  await check(browser, ["m1-trig-coordinates", "#first-example", 0], false, "reduce");
  await check(browser, ["m3-trig-substitution", "#example-2", 2], false, "reduce");
  await check(browser, ["m3-integral-properties", "#first-example", 1], false, "reduce");
  // At the last step the circle, its tangent and the key replace the
  // calculation. Check the disclosure again after restoring that step.
  const tangent = ["m3-implicit-derivative", "#first-example", 3];
  await check(browser, tangent, false, "reduce");
  await check(browser, tangent, false, "reduce", { width: 320, height: 568 });
  await check(browser, ["m3-displacement-distance", "#example-2", 2], false, "reduce");
  await check(browser, ["chapter-four-check", "trig-synthesis-check-check-review-double-equation-v1", 4],
    true, "no-preference", { width: 390, height: 664, save: true });
  // The normal curve is a step on its own. The wave shares the step
  // with the range calculation. Both links must work before saving.
  await check(browser, ["mb-binomial-normal", "mb-binomial-normal-probability-2-v1", 2], true, "no-preference");
  await check(browser, wave, true, "no-preference");
  // A taller viewport also uses larger controls and graph margins.
  const phone = { width: 390, height: 844 };
  await check(browser, ["ma-ceva", "ma-ceva-ceva-ratio-1-v1", 1], true, "no-preference", phone);
  await check(browser, ["mc-discrete-graph", "mc-discrete-graph-two-step-2-v1", 2],
    false, "no-preference", { ...phone, save: true });
  // Returning from the full worked example must leave both the switch
  // and the disclosure above the fixed controls on the normal curve.
  const curve = ["mb-binomial-normal", "#first-example", 1];
  await check(browser, curve, false, "no-preference");
  await check(browser, curve, false, "no-preference", { width: 320, height: 568 });
  // A long prompt can also put the disclosure under the dock at 664px.
  const medium = { width: 390, height: 664 };
  await check(browser, ["ma-plane-geometry-check", "ma-plane-geometry-check-ma-geometry-converses-converse-ceva-1-v1", 2],
    false, "no-preference", { ...medium, save: true, checkSavedPosition: true });
  await check(browser, ["antiderivatives", "#example-2", 1], false, "reduce", medium);
  await check(browser, ["point-line-distance", "#first-example", 3], false, "reduce", medium);
  await check(browser, ["m3-integral-bounds", "#first-example", 2],
    false, "reduce", { width: 320, height: 568, fullHeightDiagram: true });
  // The square root at the start of the expanded solution must not
  // intercept the tap that closes the full explanation.
  await check(browser, ["m3-trig-substitution", "#first-example", 0],
    false, "reduce", { width: 320, height: 568, checkCircleLabels: true });
  // A formula below a drawing must stay there when the controls share a row.
  await check(browser, ["mb-balance-recurrence", "mb-balance-recurrence-loan-2-v1", 3],
    false, "no-preference", { ...medium, checkCaption: true });
} finally {
  await browser.close();
}
