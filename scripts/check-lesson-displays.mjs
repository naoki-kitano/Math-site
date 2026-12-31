import {installPictureWait} from "./picture-ready.mjs";
import { inspectDisplay } from './inspect-lesson-display.mjs';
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
const reducedMotion=process.env.MATHCANVAS_REDUCED_MOTION??'reduce';
if(!['reduce','no-preference'].includes(reducedMotion))throw Error('Invalid MATHCANVAS_REDUCED_MOTION');
const contextOptions = { ...(desktop ? {viewport:{width:1200,height:850}} : devices['iPhone 13']), locale: 'ja-JP', reducedMotion };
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
// During a translation or rotation the primary action can pause the drawing
// or jump to its endpoint. Wait for the drawing, then take one step. The
// dedicated motion checks cover intermediate frames, pausing and replay.
function drawingStops(slug) {
  if (slug === 'm1-parabola-translation') {
    return [0, 1, 2].map(i => `.parabola-explorer[data-stage="${i}"] .parabola-diagram[data-progress="${i}"]`);
  }
  if (slug === 'trig-angle-change') {
    return [0, 180, 180].map((angle, i) => `.unit-explorer[data-stage="${i}"] .unit-diagram[data-rotation="${angle}"]`);
  }
  if (slug === 'mc-complex-rotation') {
    return [0, 1, 2, 3].map(i => `.complex-rotation[data-stage="${i}"][data-progress="${i}"] .rotation-board`);
  }
}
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
    if ((r.reducedMotion??'reduce')!==reducedMotion) throw Error('Cannot resume a different motion setting');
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
    fullWalk,rateAfterHint,reducedMotion,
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
    await page.addInitScript(installPictureWait);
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
    page.evaluate(async () => {
      const frame=()=>new Promise(done=>requestAnimationFrame(done));
      await frame();
      await window.waitForVisiblePictures();
      await frame();
    });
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
      const row = { slug: lesson.slug, reducedMotion, states: [], exampleCount: 0, visualExamples: 0 };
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
          const stops = drawingStops(lesson.slug);
          let i = 0;
          for (; (await readPane()) === 'basics'; i++) {
            if (i >= 24) throw Error('Basic path did not reach an example');
            if (stops) {
              if (!stops[i]) throw Error('Drawing did not advance after the last stage');
              const pane = page.locator(activeSelector);
              await pane.locator(stops[i]).waitFor({ timeout: 20000 });
              await pane.locator('.step-next:visible').filter({ hasText: /^次へ$/ }).waitFor();
              await settle();
            }
            // Count the labels that appear only at the end. Some diagrams
            // use a stage from the lesson data rather than the step number.
            const expected = intro.steps[i];
            if (intro.mode==='formula' && reducedMotion==='no-preference') {
              const readout = page.locator(activeSelector + ' .formula-correspondence-readout');
              await readout.locator('[data-changing]').waitFor({state:'detached'});
              if (expected?.diagram?.startsWith('mc-')) {
                await readout.locator(`.math-c-figure[data-position="${expected.diagramStage}"]`).waitFor();
              }
              if (expected?.diagram === 'm1-data-tail') {
                await readout.locator('.m1-data-tail svg[data-time="1"]').waitFor();
              }
            }
            await inspect('basics-' + i, expected?.diagram);
            if (intro.mode!=='formula' || i === intro.steps.length - 1) await disclosedVisuals('basics-' + i);
            await step();
          }
          if (stops && i !== stops.length) throw Error('Drawing ended at ' + i + ' / ' + stops.length);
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
