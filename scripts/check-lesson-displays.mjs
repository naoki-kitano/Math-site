import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadContent } from './content-module.mjs';
import { checkExampleReading } from './example-reading.mjs';
import { installFillCheck } from './implicit-svg-fill.mjs';
import { expectedIntroduction, observedIntroduction, checkIntroductionStep } from './lesson-introduction.mjs';

const runnerPackage =
  process.env.RUNNER_TEMP &&
  path.join(process.env.RUNNER_TEMP, 'mathcanvas-browser/node_modules/playwright/package.json');
const require = createRequire(
  process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE ??
    (runnerPackage && existsSync(runnerPackage) ? runnerPackage : import.meta.url),
);
const playwright = require('playwright');
const { devices } = playwright;
const engine = process.env.MATHCANVAS_ENGINE ?? 'webkit';
const base = (process.env.MATHCANVAS_CHECK_URL ?? 'http://localhost:3000').replace(/\/$/, '');
const ext = process.env.MATHCANVAS_STATIC === '1' ? '.html' : '';
const output = process.env.MATHCANVAS_SCREENSHOTS ?? 'outputs/lesson-displays';
const catalog = process.env.MATHCANVAS_LESSON_INVENTORY
  ? JSON.parse(await readFile(process.env.MATHCANVAS_LESSON_INVENTORY, 'utf8'))
  : null;
const { lessons } = catalog ?? (await loadContent('lessons'));
const { preparationChecks } = await loadContent('prerequisite-checks');
const { lessonPath, firstPracticeGroup, practiceForGroup } = await loadContent('../lib/lesson-layout');
const fullWalk = process.env.MATHCANVAS_FULL_WALK === '1';
const rateAfterHint = fullWalk && process.env.MATHCANVAS_RATE_AFTER_HINT === '1';
const bank = await loadContent('lessons');
const bankLessons = new Map(bank.lessons.map(lesson=>[lesson.slug,lesson]));
const questions = Map.groupBy(bank.exercises, q=>q.lesson);
const { subjectForChapter } = await loadContent('chapters');
const subjectOf = (lesson) => lesson.subject ?? subjectForChapter(lesson.chapter);
const subject = process.env.MATHCANVAS_SUBJECT;
const slugs = new Set(process.env.MATHCANVAS_SLUGS?.split(',').filter(Boolean));
const inventory = lessons.filter(
  (lesson) => (!subject || subjectOf(lesson) === subject) && (!slugs.size || slugs.has(lesson.slug)),
);
if (!inventory.length || (slugs.size && inventory.length !== slugs.size)) {
  throw Error(
    'Lesson selection is empty or contains unknown lesson slugs: ' + [subject, ...slugs].filter(Boolean).join(', '),
  );
}
const expectedExamples = inventory.reduce((total, lesson) => total + lesson.examples.length, 0);
const desktop = engine==='chromium';
const contextOptions = { ...(desktop ? {viewport:{width:1200,height:850}} : devices['iPhone 13']), locale: 'ja-JP', reducedMotion: 'reduce' };
if (process.env.MATHCANVAS_VIEWPORT) {
  const [width,height] = process.env.MATHCANVAS_VIEWPORT.split('x').map(Number);
  if (!(width>0&&height>0)) throw Error('Use a viewport like 320x568');
  Object.assign(contextOptions,{viewport:{width,height},deviceScaleFactor:1});
}
const captures = new Map(),
  results = [],
  errors = [];
const browser = await playwright[engine].launch({ headless: true, executablePath:process.env.MATHCANVAS_BROWSER });
const activeSelector = '.task-pane:not([hidden])';
const outputPath = (name) => path.join(output, name);
const ledger = outputPath('lesson-states.jsonl');
const resume = process.env.MATHCANVAS_RESUME === '1';
const completed = new Set();
const retried = new Set();
await mkdir(outputPath('captures'), { recursive: true });
if (resume) {
  const lines = await readFile(ledger, 'utf8').catch(() => '');
  for (const line of lines.trim().split('\n').filter(Boolean)) {
    const r = JSON.parse(line),
      lesson = inventory.find((l) => l.slug === r.slug);
    if (rateAfterHint===Array.isArray(r.ratings) && !completed.has(r.slug) && r.entry && lesson && lesson.examples.length === r.exampleCount && (!fullWalk || r.finish==='help')) {
      results.push(r);
      completed.add(r.slug);
    }
  }
  const prior = await readFile(outputPath('captures.json'), 'utf8').catch(() => '{}');
  for (const [key, value] of Object.entries(JSON.parse(prior))) captures.set(key, value);
} else {
  await writeFile(ledger, '');
  await writeFile(outputPath('path-errors.jsonl'), '');
  await writeFile(outputPath('captures.json'), '{}');
}
const subjects = Map.groupBy(
  inventory.filter((l) => !completed.has(l.slug)),
  subjectOf,
);
const queue = [];
for (let row = 0; [...subjects.values()].some((items) => row < items.length); row++) {
  for (const list of subjects.values()) if (list[row]) queue.push(list[row]);
}

// Inspect the real typeset elements; an empty alert count alone cannot detect a clipped result.
function inspectDisplay({ kind, diagram }) {
  const pane = document.querySelector('.task-pane:not([hidden])');
  if (!pane) throw Error('No current task');
  const visible = (e) =>
    !!e.getClientRects().length &&
    !e.closest('[hidden],.sr-only,.katex-mathml,.formula-flight,.formula-transfer-overlay') &&
    getComputedStyle(e).visibility !== 'hidden' &&
    (!e.closest('details:not([open])') || !!e.closest('details:not([open])>summary'));
  const labels = [];
  const failures = [],
    add = (type, detail) => {
      if (failures.length < 14) failures.push({ type, detail });
    };
  for(const path of window.implicitDiagramFills(pane)) add('implicit-svg-fill',path);
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > width + 2 || innerWidth > width + 2)
    add('viewport', { viewport: width, document: document.documentElement.scrollWidth, innerWidth });
  const raw = [],
    walker = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode,
      e = n.parentElement;
    if (
      e &&
      !e.closest('.katex,script,style,svg title,svg desc') &&
      /\$|\\[A-Za-z]{2,}/.test(n.textContent) &&
      visible(e)
    )
      raw.push(n.textContent.slice(0, 100));
  }
  if (raw.length) add('untypeset', raw.slice(0, 3));
  for (const el of pane.querySelectorAll('.math-error,.katex-error'))
    if (visible(el)) add('math-error', el.textContent.slice(0, 100));
  for (const el of pane.querySelectorAll(
    '.formula.display,.math-table-scroll,.structure-diagram,.panel,.transfer-source,.transfer-target,.walkthrough-current,.walkthrough-visuals',
  )) {
    if (!(el instanceof HTMLElement) || !visible(el) || !el.clientWidth || !el.clientHeight) continue;
    const css = getComputedStyle(el);
    for (const [direction, overflow, delta] of [
      ['horizontal', css.overflowX, el.scrollWidth - el.clientWidth],
      ['vertical', css.overflowY, el.scrollHeight - el.clientHeight],
    ]) {
      if (/scroll|auto/.test(overflow) && delta > 2)
        add('internal-scroll', { direction, delta, group: el.className, tex: el.dataset.tex });
    }
  }
  const equations = [...pane.querySelectorAll('.katex-html')].filter(visible);
  for (const el of equations) {
    if (el.closest('foreignObject,.transfer-template,[aria-hidden="true"]:not(.katex-html)')) continue;
    const bounds = el.getBoundingClientRect();
    if (bounds.width < 1) continue;
    const tex = el.closest('[data-tex]')?.getAttribute('data-tex')?.slice(0, 140);
    const content = el.closest(
      '.step,.question h3,.example>p,.basic-passage,.formula-correspondence-lines,.formula-transfer,.note,.lesson-start',
    );
    const candidates = [...el.children].filter((e) => e.classList.contains('base'));
    // KaTeX can split even a short a+b at the right edge of a line.
    // Keep it intact if it would fit on a fresh line. A genuinely long
    // expression may still wrap at legitimate operator boundaries.
    const inline=el.closest(':is(p,h2,h3,h4,li,td,th,.option,.option > span) > .formula:not(.display)');
    if(inline&&candidates.length>1&&inline.getClientRects().length>1){
      const pieces=candidates.map(c=>c.getBoundingClientRect());
      const span=pieces.reduce((sum,r)=>sum+r.width,0);
      if(span+2<inline.parentElement.clientWidth&&Math.max(...pieces.map(r=>r.top))>=Math.min(...pieces.map(r=>r.bottom)))
        add('split-short-expression',{tex,width:Math.round(span)});
    }
    const box = content?.getBoundingClientRect();
    for (const part of candidates) {
      const r = part.getBoundingClientRect();
      if (r.left < -2 || r.right > width + 2)
        add('equation-outside-screen', { tex, left: Math.round(r.left), right: Math.round(r.right) });
      else if (box && (r.left < box.left - 3 || r.right > box.right + 3))
        add('equation-outside-card', {
          tex,
          container: content.className,
          excess: Math.ceil(Math.max(box.left - r.left, r.right - box.right)),
        });
    }
  }
  const mainButtons = [...pane.querySelectorAll('.step-next')].filter(visible);
  if (mainButtons.length !== 1) add('primary-count',mainButtons.length);
  const next = mainButtons[0];
  const nav = next?.getBoundingClientRect();
  if (nav && (nav.top < 0 || nav.bottom > innerHeight + 2 || nav.right > width + 2 || nav.left < -2))
    add('navigation-outside-screen', { left: nav.left, top: nav.top, bottom: nav.bottom });
  if (nav && !next.contains(document.elementFromPoint(nav.x+nav.width/2,nav.y+nav.height/2)))
    add('navigation-obscured',{label:next.textContent});
  const footer = document.querySelector('main ~ footer');
  if (nav && pane.dataset.taskPane !== 'help' && footer && getComputedStyle(footer).visibility === 'visible') {
    const bounds = footer.getBoundingClientRect();
    const toolbar = next.parentElement.getBoundingClientRect().top;
    if (bounds.height && bounds.top < toolbar) add('footer-above-controls', Math.ceil(toolbar - bounds.top));
  }
  const main = pane.querySelector('.relation-explorer>[data-step-content],.formula-correspondence>[data-step-content],.formula-correspondence-readout,.basic-passage,.walkthrough-current');
  const body = main && visible(main) ? main.getBoundingClientRect() : null;
  const overlap =
    nav && body ? Math.max(0, Math.ceil(body.bottom - next.parentElement.getBoundingClientRect().top)) : 0;
  // A tall explanation can use ordinary page scrolling. A diagram step that fits between
  // the fixed header and controls should be fully readable immediately after advancing.
  if (body && nav && /^example-\d+-\d+$/.test(kind) && main.classList.contains('walkthrough-current')) {
    const aside = main.parentElement.querySelector('.walkthrough-visuals');
    const hasFigure = [main, aside].some((part) => part?.querySelector('figure,.structure-diagram,[role="img"]'));
    const bottom = Math.max(body.bottom, aside?.getBoundingClientRect().bottom ?? 0);
    const toolbar = next.parentElement.getBoundingClientRect().top;
    const header = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
    if (hasFigure && bottom - body.top <= toolbar - header - 16 && bottom > toolbar + 2) {
      add('diagram-under-navigation', { overlap: Math.ceil(bottom - toolbar), height: Math.ceil(bottom - body.top) });
    }
  }
  const shapes = [];
  // SVG labels have their own pixel test. Keep the graph, formula or HTML-based diagram as the screenshot unit here.
  const visual = pane.querySelector(
    '.operation-drawing,.structure-diagram,.base-change-diagram,.formula-transfer,.walkthrough-current>figure,.walkthrough-visuals',
  );
  const graphSelector =
    'svg:not(.transfer-arrows),.structure-diagram,figure,.formula-transfer,.relation-explorer,.walkthrough-visuals>*,.walkthrough-current>[role="img"]';
  const allGraphs = [...pane.querySelectorAll(graphSelector)];
  const graphNodes = allGraphs.filter((g) => visible(g) && !g.closest('.katex,foreignObject')),
    targets = {};
  for (const g of graphNodes) {
    const cls = g.getAttribute('class')?.trim().split(/\s+/)[0];
    const parent = g.parentElement,
      owner = parent?.closest('[data-relation],[data-kind],figure,[class*="explorer"]');
    const ownerClass =
      owner?.getAttribute('data-relation') ??
      owner?.getAttribute('data-kind') ??
      owner?.getAttribute('class')?.trim().split(/\s+/).slice(0, 2).join('-');
    const visualType = diagram || cls || ownerClass || parent?.classList[0] || g.tagName.toLowerCase();
    if (!shapes.includes(visualType)) {
      shapes.push(visualType);
      targets[visualType] = allGraphs.indexOf(g);
    }
    const rect = g.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && (rect.right > width + 2 || rect.left < -2))
      add('figure-outside-screen', { type: visualType, left: Math.round(rect.left), right: Math.round(rect.right) });
  }
  // Native SVG text is independent from HTML labels inside foreignObject.
  // Bounding boxes flag candidates for screenshot review; they do not prove the ink overlaps.
  for (const svg of pane.querySelectorAll('svg')) {
    if (!visible(svg) || svg.closest('foreignObject')) continue;
    const g = svg.getBoundingClientRect(),
      clip = getComputedStyle(svg).overflow !== 'visible';
    const seen = [];
    // Browser support for math-style determines whether the visible
    // label is native MathML or the HTML copy of the same expression.
    const markerSelector='foreignObject .katex-html,foreignObject .katex-mathml semantics > :first-child';
    for (const label of svg.querySelectorAll('text,'+markerSelector)) {
      const host=label.closest('foreignObject')??label;
      if (host.ownerSVGElement !== svg || !visible(host)) continue;
      if (!label.getClientRects().length || getComputedStyle(label).visibility==='hidden') continue;
      const native=label.closest('.katex-mathml');
      if (native && getComputedStyle(native).position==='absolute') continue;
      let hidden=false;
      for (let el=label;el&&el!==svg;el=el.parentElement) if(Number(getComputedStyle(el).opacity)<0.18){hidden=true;break;}
      if(hidden)continue;
      const rect = label.getBoundingClientRect(),
        text = label.closest('[data-tex]')?.dataset.tex ?? label.textContent.trim().replaceAll('\u200b','');
      if (!text || rect.width < 1 || rect.height < 1) continue;
      if (
        clip &&
        (rect.left < g.left - 2 || rect.right > g.right + 2 || rect.top < g.top - 2 || rect.bottom > g.bottom + 2)
      ) {
        labels.push({
          type: 'svg-edge',
          text,
          svg: svg.getAttribute('class'),
          excess: Math.ceil(
            Math.max(g.left - rect.left, rect.right - g.right, g.top - rect.top, rect.bottom - g.bottom),
          ),
        });
      }
      if (rect.left < -2 || rect.right > width + 2)
        labels.push({ type: 'screen-edge', text, excess: Math.ceil(Math.max(-rect.left, rect.right - width)) });
      for (const prior of seen) {
        if (prior.host===host) continue;
        const x = Math.min(rect.right, prior.rect.right) - Math.max(rect.left, prior.rect.left);
        const y = Math.min(rect.bottom, prior.rect.bottom) - Math.max(rect.top, prior.rect.top);
        const fraction = (x * y) / Math.min(rect.width * rect.height, prior.rect.width * prior.rect.height);
        if (x > 2 && y > 2 && fraction > 0.35)
          labels.push({ type: 'overlap', text: [prior.text, text], fraction: Number(fraction.toFixed(2)) });
      }
      seen.push({ text, rect, host });
    }
  }
  if (diagram && (!visual || visual.getBoundingClientRect().height < 4)) add('missing-diagram', diagram);
  if (pane.dataset.taskPane === 'operation' && visual && nav && visual.getBoundingClientRect().bottom > next.parentElement.getBoundingClientRect().top + 2) {
    add('diagram-under-navigation', { bottom: visual.getBoundingClientRect().bottom, toolbar: next.parentElement.getBoundingClientRect().top });
  }
  const mathFonts = [...document.fonts]
    .filter((f) => f.status === 'loaded' && f.family.startsWith('KaTeX'))
    .map((f) => f.family);
  if (equations.length && !mathFonts.length) add('missing-font', 'KaTeX');
  const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
  const controls = next?.parentElement.getBoundingClientRect().top ?? innerHeight;
  if (nav && /^basics-\d+$/.test(kind)) {
    // A comparison can live below the fold, but a half-visible caption
    // suggests that the next button has covered part of the current step.
    for (const toggle of pane.querySelectorAll('.mathi-paced-visual>.unit-reduced,.mathi-paced-visual>.mathi-visual-options>summary')) {
      if (!visible(toggle)) continue;
      const range = document.createRange();
      range.selectNodeContents(toggle);
      const rect = range.getBoundingClientRect();
      if (rect.top < controls - 1 && rect.bottom > controls + 1)
        add('visual-control-cut', {label:toggle.textContent, top:rect.top, bottom:rect.bottom, controls});
    }
  }
  const content = Array.from(pane.querySelectorAll(
    '[data-task-pane="basics"] [data-step-content],.question [data-step-content],.walkthrough-visuals figure,.walkthrough-visuals svg[role=img],.walkthrough-visuals .focused-coordinate>*,.walkthrough-current,.formula-correspondence-readout,.start-check,.basic-passage,.structure-diagram,.operation-drawing'
  )).filter(visible).map(el=>el.getBoundingClientRect());
  const edge=nav?Math.ceil(Math.max(0,...content.map(r=>r.bottom-controls))):0;
  const upperEdge=nav?Math.ceil(Math.max(0,...content.map(r=>top-r.top))):0;
  const pause=Array.from(pane.querySelectorAll('.practice-pause')).find(visible);
  if(pause){
    const r=pause.getBoundingClientRect();
    const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
    if(r.width<44||r.height<44||!pause.contains(hit)||r.top<top-2||r.bottom>controls+2)
      add('pause-target',{width:r.width,height:r.height,top:r.top,bottom:r.bottom});
    if(!pause.closest('.question-body')?.querySelector('h3:focus'))
      add('unfocused-question-after-rating',{kind});
  }
  // The deliberately expanded full solution is a scrollable document.
  // The current step must fit without hiding its conditions or labels.
  if (/^(?:basics-\d+|operation-\d+|example-\d+-\d+|(?:guided|practice|warmup)-\d+(?:-solution-\d+)?)$/.test(kind) && (edge>2 || upperEdge>2))
    add('current-step-outside-view',{edge,upperEdge});
  // Reconstruct visible math from the formula nodes. Reading textContent
  // directly would count both the HTML and MathML copies of an equation.
  const intro=pane.querySelector('.basic-passage');
  const asText=element=>{
    if(!element||!visible(element))return '';
    const copy=element.cloneNode(true);
    for(const node of copy.querySelectorAll('.formula[data-tex]'))node.replaceWith('$'+node.dataset.tex+'$');
    return copy.textContent.replace(/\s/g,'');
  };
  if (kind === 'basics-0') {
    const title = asText(document.querySelector('.focused-hero h1'));
    const heading = asText(pane.querySelector(':scope > h2'));
    if (heading && heading === title) add('repeated-lesson-heading', heading);
    if (intro && !heading) {
      const label = document.getElementById(pane.getAttribute('aria-labelledby') || '');
      if (!title || asText(label) !== title) add('missing-passage-heading', title);
    }
  }
  const reading=intro&&visible(intro)&&/^basics-\d+$/.test(kind)?{
    text:asText(intro.querySelector('p:not(.basic-context)')),
    context:asText(intro.querySelector('p.basic-context')),
  }:null;
  const formula=pane.querySelector('[data-formula-lesson]');
  const formulaStep=formula&&visible(formula)&&/^basics-\d+$/.test(kind)?{
    text:asText(formula.querySelector('.formula-correspondence-readout > p')),
    context:asText(formula.querySelector('.start-check')),
    question:asText(formula.querySelector('.formula-correspondence-readout > p ~ p')),
    formulas:[...formula.querySelectorAll('.formula-correspondence-lines .formula[data-tex],.transfer-source .formula[data-tex],.transfer-result .formula[data-tex]')]
      .filter(visible).map(el=>el.dataset.tex),
  }:null;
  const captionNodes=[...pane.querySelectorAll('.operation-captions>p')].filter(visible);
  if(/^operation-\d+$/.test(kind) && (captionNodes.length!==1||!asText(captionNodes[0])))
    add('operation-caption-count',captionNodes.length);
  const walk = pane.querySelector('.example-walkthrough');
  const example=/^example-\d+-\d+$/.test(kind)?pane.querySelector('article.example'):null;
  const working=walk?.querySelector('.walkthrough-current .step>div');
  const worked=example?{
    title:asText(example.querySelector(':scope > h2')),
    prompt:asText(example.querySelector(':scope > p')),
    tex:example.querySelector(':scope > .formula.display')?.dataset.tex??'',
    ...(walk?.hasAttribute('data-visual-step')?{diagram:true}:{
      paired:!!walk?.querySelector('.walkthrough-visuals>*'),
      heading:asText(working?.querySelector(':scope > strong')),
      text:asText(working?.querySelector(':scope > p')),
      formulas:[...(working?.querySelectorAll('.formula.display[data-tex]')??[])]
        .filter(el=>visible(el)&&!el.closest('.transfer-template,.transfer-overlay')).map(el=>el.dataset.tex),
    }),
  }:null;
  // Custom visual introductions change the prompt alongside the drawing.
  const visualCopy=/^basics-\d+$/.test(kind)&&!reading&&!formulaStep
    ?[...pane.querySelectorAll('h2,h3,p')].filter(el=>visible(el)&&!el.closest('details,svg')).map(asText).filter(Boolean)
    :null;
  return {
    kind,
    ...(pause?{pause:true}:{}),
    ...(reading?{reading}:{}),
    ...(worked?{worked}:{}),
    ...(visualCopy?{visualCopy}:{}),
    ...(formulaStep?{formulaStep}:{}),
    ...(captionNodes.length?{caption:asText(captionNodes[0])}:{}),
    pane: pane.dataset.taskPane,
    stage: walk?.dataset.step ?? pane.querySelector('[data-stage]')?.dataset.stage,
    equations: equations.length,
    shapes,
    graphSelector,
    targets,
    overlap,
    slot:nav?[nav.x+nav.width/2,nav.y+nav.height/2]:null,
    edge, upperEdge,
    failures,
    ...(labels.length ? { labels: labels.slice(0, 12) } : {}),
  };
}
function summary() {
  return {
    engine: desktop?'Chromium':'WebKit',
    version: browser.version(),
    device: desktop?'Desktop':'iPhone 13',
    viewport: contextOptions.viewport,
    base,
    subject: subject ?? 'all',
    expectedLessons: inventory.length,
    expectedExamples,
    fullWalk,rateAfterHint,
    ratings:results.reduce((sum,r)=>sum+(r.ratings?.length??0),0),
    guided:results.reduce((sum,r)=>sum+(r.guided?.length??0),0),
    practice:results.reduce((sum,r)=>sum+(r.practice?.length??0),0),
    finish:results.filter(r=>r.finish==='help').length,
    lessonCount: completed.size,
    entries: results.filter((r) => r.entry).length,
    examples: results.reduce((a, r) => a + r.exampleCount, 0),
    states: results.reduce((a, r) => a + r.states.length, 0),
    workedSteps: results.reduce((total,r)=>total+r.states.filter(s=>s.worked&&!s.worked.diagram).length,0),
    examplesWithDiagrams: results.reduce((a, r) => a + r.visualExamples, 0),
    problemStates: results.reduce((a, r) => a + r.states.filter((s) => s.failures.length).length, 0),
    capturedTypes: captures.size,
    errorCount: errors.length,
  };
}
const flush = () =>
  writeFile(
    outputPath('report.json'),
    JSON.stringify({ ...summary(), errors, captures: Object.fromEntries(captures), lessons: results }),
  );
let index = 0;
async function worker() {
  let context = await browser.newContext(contextOptions);
  let page, active;
  async function newPage() {
    if (page) await page.close().catch(() => {});
    page = await context.newPage();
    await page.addInitScript(installFillCheck);
    if(fullWalk)await page.addInitScript(()=>localStorage.removeItem('mathcanvas.math2.progress.v1'));
    page.setDefaultTimeout(8500);
    page.on('pageerror', (err) => errors.push({ slug: active, type: 'browser', message: err.message }));
    page.on('response', (r) => {
      if (r.status() >= 400 && ['font', 'script', 'stylesheet', 'document'].includes(r.request().resourceType()))
        errors.push({ slug: active, type: 'response', status: r.status(), url: r.url() });
    });
  }
  await newPage();
  let used = 0;
  const settle = () =>
    page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  async function readPane() {
    return page.locator(activeSelector).getAttribute('data-task-pane');
  }
  async function jump(hash, pane) {
    await page.evaluate((h) => {
      location.hash = h;
    }, hash);
    await page.locator('[data-task-pane="' + pane + '"]:not([hidden])').waitFor();
    await settle();
  }
  async function step() {
    await page
      .locator(activeSelector + ' .step-next:visible')
      .first()
      .evaluate((b) => b.click());
    await settle();
  }
  try {
    while (index < queue.length) {
      const lesson = queue[index++];
      if (used && used % 30 === 0) await newPage();
      used++;
      active = lesson.slug;
      const row = { slug: lesson.slug, states: [], exampleCount: 0, visualExamples: 0 };
      results.push(row);
      const data=bankLessons.get(lesson.slug);
      const exercises=questions.get(lesson.slug);
      const {warmup,practice,pairs,basicsEntry}=lessonPath(data,exercises,false);
      const intro=expectedIntroduction(data,basicsEntry);
      if(fullWalk){row.guided=[];row.practice=[];}
      if(rateAfterHint)row.ratings=[];
      async function disclosedVisuals(kind) {
        const disclosures = page.locator(activeSelector + ' details:visible');
        const count = await disclosures.count();
        for (let i = 0; i < count; i++) {
          const details = disclosures.nth(i);
          if (
            !(await details.evaluate(
              (el) =>
                !el.open &&
                (el.querySelector('figure,svg,table,.structure-diagram') || el.closest('.example-walkthrough')),
            ))
          )
            continue;
          // Opening the full solution can move a graph's own details into it.
          // In point-distance that changes the order of visible summaries.
          // Close the one we opened before testing the next worked step.
          const summary = await details.locator(':scope > summary').first().elementHandle();
          try {
            for (const open of [true, false]) {
              await summary.evaluate((el, expected) => {
                if (!el.isConnected || el.parentElement.open === expected) {
                  throw Error('Unexpected disclosure state for ' + el.textContent);
                }
                el.click();
              }, open);
              await settle();
              const toggled = await summary.evaluate((el, expected) =>
                el.isConnected && el.parentElement.open === expected, open);
              if (!toggled) throw Error('Disclosure did not toggle at ' + kind + ' / ' + i);
              if (open) await inspect(kind + '-details-' + i);
            }
          } finally {
            await summary.dispose();
          }
        }
      }
      async function inspect(kind, diagram) {
        await page.evaluate(() => document.fonts.ready);
        const s = await page.evaluate(inspectDisplay, { kind, diagram });
        const { targets, graphSelector, ...state } = s;
        if(fullWalk&&s.slot&&row.states[0]?.slot&&s.slot.some((v,i)=>Math.abs(v-row.states[0].slot[i])>2))
          state.failures.push({type:'primary-moved',detail:[row.states[0].slot,s.slot]});
        const current=s.reading??s.formulaStep;
        if(current)state.failures.push(...checkIntroductionStep(intro,Number(kind.slice('basics-'.length)),current));
        row.states.push(state);
        const keys = s.shapes.map((v) => kind.split('-')[0] + '-' + v);
        if (s.labels?.length) keys.push('labels-' + lesson.slug + '-' + s.labels[0].type);
        if (s.failures.length) keys.push('issue-' + s.failures[0].type + '-' + lesson.slug);
        const newKeys = keys.filter((key) => !captures.has(key));
        if (newKeys.length) {
          const filename = (lesson.slug + '-' + kind + '-' + row.states.length + '.png').replace(/[^a-z0-9_.-]/gi, '-');
          const relative = path.join('captures', filename);
          for (const key of newKeys) captures.set(key, { slug: lesson.slug, kind, file: relative });
          await page.screenshot({ path: outputPath(relative), scale: 'css', timeout: 9000 });
          for (const key of newKeys) {
            const shape = key.slice(key.indexOf('-') + 1);
            if (!Object.hasOwn(targets, shape)) continue;
            const graphic = page.locator(activeSelector).locator(graphSelector).nth(targets[shape]);
            const area = await graphic.boundingBox();
            if (area?.width > 8 && area?.height > 8) {
              const imageFile = relative.replace('.png', '-' + shape.replace(/[^a-z0-9-]/gi, '-') + '-figure.png');
              const scroll = await page.evaluate(() => scrollY);
              await graphic.screenshot({
                path: outputPath(imageFile),
                scale: 'css',
                timeout: 8000,
                style: '.learning-step-controls,.topbar{visibility:hidden!important}',
              });
              await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), scroll);
              captures.get(key).figure = imageFile;
            }
          }
          await writeFile(outputPath('captures.json'), JSON.stringify(Object.fromEntries(captures)));
        }
        return s;
      }
      async function inspectQuestions(task,items) {
        const group=task.startsWith('guided')?'guided':task;
        const current=page.locator(activeSelector+' .question:visible');
        for(const question of items){
          if((await readPane())!==task)throw Error('Expected '+task+' at '+question.id);
          const id=await current.getAttribute('data-question-id');
          if (id!==question.id) throw Error('Expected '+question.id+', found '+id);
          row[group].push(id);
          const prefix=group+'-'+row[group].length;
          const prompt=await inspect(prefix);
          if(group==='practice'&&rateAfterHint){
            const previous=row.practice.at(-2);
            if(!!prompt.pause!==row.ratings.includes(previous))
              throw Error('Unexpected pause action after '+previous+' before '+id);
          }
          // Use a hint so simulated self-assessments cannot create
          // independent successes. The default run still reveals the answer.
          const rate=rateAfterHint && question.kind==='paper';
          if(rate){
            await current.getByRole('button',{name:'ヒント',exact:true}).evaluate(button=>button.click());
            await settle();
            await step();
          }else if(question.kind==='paper'){
            await current.getByRole('button',{name:'解答を見る',exact:true}).evaluate(button=>button.click());
            await settle();
          }else await step();
          let rated=false;
          for(let i=0;(await readPane())===task&&(await current.getAttribute('data-question-id'))===id;i++){
            if(i>=24)throw Error('Solution did not advance '+id);
            if(rated)throw Error('Repeated the answer after self-assessment '+id);
            await inspect(prefix+'-solution-'+i);
            if(rate){
              const label=await current.locator('.step-next:visible').textContent();
              if(label==='自力で解けた')throw Error('Missed hint '+id);
              rated=label==='説明で解けた';
            }
            await step();
          }
          if(rate){
            if(!rated)throw Error('Missing self-assessment '+id);
            row.ratings.push(id);
          }
        }
        if((await readPane())===task)throw Error('Unexpected extra question in '+task);
      }
      async function inspectOperation() {
        if ((await readPane()) !== 'operation') return;
        const drawing = page.locator(activeSelector + ' [data-operation]');
        const last = Number(await drawing.getAttribute('data-last'));
        if (!Number.isInteger(last) || last < 1) throw Error('Operation has no transition');
        for (let stage = 0; stage <= last; stage++) {
          if (Number(await drawing.getAttribute('data-stage')) !== stage) throw Error('Operation skipped a stage');
          await inspect('operation-' + stage, lesson.slug);
          await step();
        }
        if ((await readPane()) === 'operation') throw Error('Operation did not advance to the next task');
      }
      try {
        const response = await page.goto(base + '/learn/' + lesson.slug + ext, {
          waitUntil: 'domcontentloaded',
          timeout: 25000,
        });
        if (!response || response.status() !== 200) throw Error('Lesson HTTP ' + response?.status());
        await page.waitForFunction(
          () => {
            const pane = document.querySelector('.task-pane:not([hidden])');
            return pane && Object.keys(pane).some((k) => k.startsWith('__reactProps$'));
          },
          undefined,
          { timeout: 30000 },
        );
        await page.evaluate(async () => {
          await Promise.all([document.fonts.load('16px KaTeX_Math', 'x'), document.fonts.load('16px KaTeX_Main', '1')]);
          await document.fonts.ready;
        });
        await settle();
        row.entry = (await inspect('entry')).pane;
        // Compare the actual controls and question IDs. A URL jump to
        // #basics would silently bypass an early application or broken exit.
        const expectedChecks=preparationChecks(lesson.slug);
        row.prepare=[];
        row.warmup=[];
        for (const check of expectedChecks) {
          const current=page.locator('[data-task-pane="prepare"]:visible .review-check');
          const id=await current.getAttribute('data-check-id');
          if(id!==check.id)throw Error('Expected preparation '+check.id+', found '+id);
          row.prepare.push(id);
          await current.locator('.option').nth(check.correct).evaluate(button=>button.click());
          await settle();
          await step();
          await inspect('preparation-'+row.prepare.length);
          await step();
        }
        await inspectQuestions('warmup',warmup);
        row.afterEntry=await readPane();
        const startsWithExample=basicsEntry==='example-0';
        if(row.afterEntry!==basicsEntry)
          throw Error('Unexpected first explanation '+row.afterEntry);
        if (!startsWithExample) {
          const tabs = page.locator(
            activeSelector + ' .unit-stages button:visible,' + activeSelector + ' .rotation-stages button:visible',
          );
          const tabCount = await tabs.count();
          for (let t = 0; t < tabCount; t++) {
            await tabs.nth(t).evaluate((b) => b.click());
            await settle();
            await inspect('visual-tab-' + t);
          }
          if (tabCount) {
            await tabs.first().evaluate((b) => b.click());
            await settle();
          }
          for (let i = 0; (await readPane()) === 'basics'; i++) {
            if (i >= 24) throw Error('Basic path did not reach an example');
            await inspect('basics-' + i, intro.steps[i]?.diagram);
            if (intro.mode!=='formula' || i === intro.steps.length - 1) await disclosedVisuals('basics-' + i);
            await step();
          }
        }
        const mode=observedIntroduction(row);
        if(mode!==intro.mode)throw Error('Expected introduction '+intro.mode+', got '+mode);
        const read=row.states.filter(s=>s.reading||s.formulaStep).length;
        if(read!==intro.steps.length)throw Error(mode+' path ended at '+read+' / '+intro.steps.length);
        await inspectOperation();
        for (let i = 0; i < lesson.examples.length; i++) {
          const id = 'example-' + i;
          if (fullWalk&&(await readPane())!==id)throw Error('Expected '+id+', got '+await readPane());
          if ((await readPane()) !== id) await jump(i === 0 ? 'first-example' : 'example-' + (i + 1), id);
          let hadDiagram = false;
          const frames=[];
          for (let n = 0; (await readPane()) === id; n++) {
            if (n >= 30) throw Error('Example action did not advance');
            const s = await inspect('example-' + i + '-' + n);
            frames.push(s.worked);
            hadDiagram ||= s.shapes.length > 0;
            if (n === 0) await disclosedVisuals('example-' + i);
            await step();
          }
          const mismatches=checkExampleReading(data.examples[i],frames);
          if(mismatches.length)row.states.at(-1).failures.push(...mismatches);
          row.exampleCount++;
          if (hadDiagram) row.visualExamples++;
          await inspectOperation();
          if(fullWalk&&data.guidedAfterExamples&&pairs[i].length){
            await inspectQuestions('guided-'+i,pairs[i]);
            await inspectOperation();
          }
        }
        if(fullWalk){
          if(!data.guidedAfterExamples)
            await inspectQuestions('guided-all',exercises.filter(q=>q.stage==='guided'));
          await inspectQuestions('practice',practiceForGroup(data,firstPracticeGroup(data),practice));
          const finish=await readPane();
          if(finish!=='help')throw Error('Did not finish the main path');
          if(!await page.locator('main ~ footer').isVisible())throw Error('Missing footer at the lesson summary');
          const ids=[...row.warmup,...row.guided,...row.practice];
          const attempts=await page.evaluate(()=>JSON.parse(localStorage.getItem('mathcanvas.math2.progress.v1')??'{"attempts":[]}').attempts);
          if(attempts.some(a=>a.outcome==='independent')||ids.some(id=>!attempts.some(a=>a.exerciseId===id)))
            throw Error('Unexpected exercise history after viewing solutions');
          for(const id of row.ratings??[]){
            const saved=attempts.filter(a=>a.exerciseId===id);
            if(saved.length!==1||saved[0].outcome!=='assisted'||saved[0].method!=='self')
              throw Error('Wrong self-assessment record '+id);
          }
          row.finish=finish;
        }
        completed.add(lesson.slug);
      } catch (e) {
        const error = { slug: lesson.slug, type: 'path', message: String(e).slice(0, 450) };
        console.error(lesson.slug, error.message);
        await appendFile(outputPath('path-errors.jsonl'), JSON.stringify(error) + '\n');
        if (!browser.isConnected()) throw e;
        await context.close().catch(() => {});
        context = await browser.newContext(contextOptions);
        page = undefined;
        await newPage();
        if (!retried.has(lesson.slug) && /timeout|crash|page.*closed/i.test(error.message)) {
          retried.add(lesson.slug);
          results.splice(results.indexOf(row), 1);
          queue.push(lesson);
          continue;
        }
        errors.push(error);
      }
      await appendFile(ledger, JSON.stringify(row) + '\n');
      const problem = row.states.find((state) => state.failures.length);
      if (problem) console.error(lesson.slug, problem.kind, JSON.stringify(problem.failures[0]));
      if (results.length % 10 === 0) await writeFile(outputPath('progress.json'), JSON.stringify(summary()));
    }
  } finally {
    await context.close();
  }
}
try {
  await Promise.all(Array.from({ length: Math.min(queue.length, 2) }, worker));
  await flush();
  const checked = summary();
  console.log(JSON.stringify(checked));
  if (
    (fullWalk && checked.finish !== checked.expectedLessons) ||
    checked.errorCount ||
    checked.problemStates ||
    checked.lessonCount !== checked.expectedLessons ||
    checked.entries !== checked.expectedLessons ||
    checked.examples !== checked.expectedExamples
  )
    process.exitCode = 1;
} finally {
  await browser.close();
}
