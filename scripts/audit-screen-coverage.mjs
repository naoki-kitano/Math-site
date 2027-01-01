// Join the runs described in MATHCANVAS_QA.md. Counts alone cannot detect
// a duplicated shard or a skipped question replaced with another question.
// This checks coverage, not mathematical validity or visual clarity.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { loadContent } from './content-module.mjs';

const root = process.argv[2] ?? 'outputs';
const read = name => readFile(join(root, name), 'utf8');
const json = async name => JSON.parse(await read(name));
const lines = async name => (await read(name)).trim().split('\n').filter(Boolean).map(JSON.parse);
const sum = (rows, count) => rows.reduce((n, row) => n + count(row), 0);

function exact(actual, expected, context) {
  const todo = new Set(expected);
  assert.equal(todo.size, expected.length, context + ' repeated expected key');
  for (const id of actual) assert.ok(todo.delete(id), context + ' repeated or unexpected ' + id);
  assert.equal(todo.size, 0, context + ' missing ' + todo.values().next().value);
}

const { lessons, exercises, questionBank } = await loadContent('lessons');
const plan = await json('learning-paths/paths.json');
const match = await json('review-matching/matching.json');
assert.deepEqual(match.errors, []);
const originals = exercises.map(q => q.id);
const questions = new Map(questionBank.map(q => [q.id, q]));
const slugs = lessons.map(l => l.slug);
const routes = new Map(plan.lessons.map(l => [l.slug, l.route]));
exact(plan.lessons.map(l => l.slug), slugs, 'plan');
exact(match.rows.map(r => r.id), originals, 'review');
const selected = new Map(match.rows.map(r => [r.id, r.preferred]));
const operations = new Map(plan.lessons.filter(l => l.captions.length).map(l => [l.slug, l.captions.length]));
const branches = plan.lessons.flatMap(({slug, route}) => [
  ...route.prepare.flatMap(id => ['wrong', 'skip'].map(k => [slug, id, k].join('/'))),
  ...route.warmup.map(id => [slug, id, 'warmup'].join('/')),
]);
const screens = [];
const candidates = [];
const separated = [];
let base;

function screen(row, engine, size, label) {
  const {width, height} = row.viewport ?? row;
  assert.equal(width + 'x' + height, size, label);
  assert.equal(row.engine.toLowerCase(), engine, label);
  if (row.base) {
    base ??= row.base;
    assert.equal(row.base, base, label);
  }
  if (row.errors) assert.deepEqual(row.errors, [], label);
}

async function items(size, engine, repair) {
  const dir = 'item-' + size + '-' + Number(repair);
  const kind = repair ? 'repairs' : 'questions';
  const file = dir + '/' + kind;
  const report = await json(file + '.json');
  screen(report, engine, size, dir);
  assert.equal(report.mode, kind);
  assert.deepEqual(report.flagged, []);
  const rows = await lines(file + '.jsonl');
  exact(rows.map(r => r.id), questionBank.map(q => q.id), dir);
  for (const r of rows) {
    const q = questions.get(r.id);
    assert.deepEqual(r.problems, [], dir + ' ' + r.id);
    assert.deepEqual(r.promptSpace?.map(p => p.phase) ?? [], r.scrolledPrompt ?? [], r.id);
    for (const p of r.promptSpace ?? []) {
      assert.ok(r.phases.includes(p.phase) && p.needed > p.room, r.id);
      separated.push({size, kind, slug: q.lesson, id: r.id, ...p});
    }
    if (r.tightLinks?.length) candidates.push({size, id: r.id, links: r.tightLinks});
    assert.equal(r.phases[0], 'question', r.id);
    if (repair) assert.equal(r.phases.at(-1), 'retried', r.id);
    else {
      assert.equal(r.phases.filter(p => p.startsWith('hint-')).length, q.hints.length, r.id);
      if (q.kind === 'paper') assert.equal(r.phases.at(-1), 'answer-confirmed', r.id);
    }
  }
  assert.equal(sum(rows, r => r.phases.length), report.phases, dir);
  assert.equal(sum(rows, r => r.scrolledPrompt?.length ?? 0), report.scrolledPrompts, dir);
  return {questions: rows.length, states: report.phases, scrolledPrompts: report.scrolledPrompts, tightLinks: report.tightLinks};
}

async function playback(size, engine) {
  const dir = 'playback-' + size;
  const summary = await json(dir + '/summary.json');
  screen(summary, engine, size, dir);
  const rows = await lines(dir + '/operations.jsonl');
  exact(rows.map(r => r.slug), [...operations.keys()], dir);
  for (const r of rows) {
    screen(r, engine, size, r.slug);
    assert.deepEqual(r.issues, [], r.slug);
    const last = operations.get(r.slug) - 1;
    assert.equal(r.stops, last + 1, r.slug);
    assert.equal(r.transitions, 2 * last, r.slug);
    assert.deepEqual(r.samples.filter(Number.isInteger).filter((v, i, a) => v !== a[i-1]),
      Array.from({length: 2 * last + 1}, (_, i) => last - Math.abs(last - i)), r.slug);
    const turn = r.samples.indexOf(last);
    for (const trace of [r.samples.slice(0, turn + 1), r.samples.slice(turn).reverse()]) {
      assert.equal(trace[0], 0, r.slug);
      assert.equal(trace.at(-1), last, r.slug);
      assert.ok(trace.every((x, i) => !i || x >= trace[i - 1]), r.slug);
      for (let n = 0; n < last; ++n) {
        assert.ok(trace.some(x => x > n && x < n + 1), r.slug + ' missing motion at ' + n);
      }
    }
    if (r.candidates.length) candidates.push({size, slug: r.slug, playback: r.candidates});
  }
  assert.equal(summary.samples, sum(rows, r => r.samples.length));
  return {lessons: rows.length, samples: summary.samples, transitions: sum(rows, r => r.transitions)};
}

for (const size of ['320x568', '390x664', '390x844', '1200x850']) {
  const engine = size === '1200x850' ? 'chromium' : 'webkit';
  const walk = await json('path-' + size + '/report.json');
  screen(walk, engine, size, 'walk');
  assert.ok(walk.fullWalk && !walk.problemStates);
  const rated = size !== '390x664';
  assert.equal(walk.rateAfterHint, rated);
  exact(walk.lessons.map(l => l.slug), slugs, size);
  assert.ok(plan.observations.some(o => o.wholeSite && o.fullWalk && o.engine === walk.engine &&
    o.viewport.width === walk.viewport.width && o.viewport.height === walk.viewport.height &&
    o.states === walk.states), size + ' run audit-learning-paths with the four completed walks');
  for (const l of walk.lessons) {
    assert.equal(l.finish, 'help', l.slug);
    for (const key of ['entry', 'afterEntry', 'prepare', 'warmup', 'guided', 'practice']) {
      assert.deepEqual(l[key], routes.get(l.slug)[key], l.slug + ' ' + key);
    }
    if (rated) assert.deepEqual(l.ratings, [...l.warmup, ...l.guided, ...l.practice]
      .filter(id => questions.get(id).kind === 'paper'), l.slug);
    for (const s of l.states) {
      assert.deepEqual(s.failures, [], l.slug);
      if (s.labels) candidates.push({size, slug: l.slug, stage: s.kind, labels: s.labels});
    }
  }
  const entry = await json('entry-' + size + '/entry-repair.json');
  screen(entry, engine, size, 'entry');
  assert.equal(walk.states, sum(walk.lessons, r => r.states.length));
  exact(entry.records.map(l => l.slug), [...new Set(branches.map(key => key.split('/')[0]))], 'entry lessons ' + size);
  const opened = entry.records.flatMap(l => l.rows.map(r => [l.slug, r.id, r.branch].join('/')));
  exact(opened, branches, 'entry ' + size);
  const total = {size, engine, lessons: walk.lessons.length, states: walk.states, branches: opened.length};
  if (rated) {
    total.items = await items(size, engine, false);
    total.repairs = await items(size, engine, true);
    total.playback = await playback(size, engine);
  }
  screens.push(total);
  console.log(total);
}

const modes = new Map(['independent', 'assisted', 'retry'].map(mode => [mode, []]));
let states = 0;
const parts = (await json('later-1/results.json')).summary.parts;
assert.ok(Number.isInteger(parts) && parts > 0);
for (let i = 1; i <= parts; i++) {
  const {summary, errors, rows} = await json('later-' + i + '/results.json');
  screen(summary, 'webkit', '320x568', 'review ' + i);
  assert.deepEqual(errors, []);
  assert.equal(summary.parts, parts);
  assert.equal(summary.shard, i);
  for (const r of rows) {
    assert.deepEqual(r.failures, [], r.id);
    assert.equal(r.next, selected.get(r.id), r.id);
    modes.get(r.mode).push(r.id);
    states += r.states.length;
  }
}
for (const [mode, ids] of modes) exact(ids, originals, mode);
const later = {parts, originals: originals.length, modes: [...modes.keys()], states};
console.log(later, 'visual checks to read', candidates.length, 'prompts above viewport', separated.length);
await writeFile(join(root, 'screen-coverage.json'), JSON.stringify({base, screens, later, candidates, separated}, null, 2) + '\n');
