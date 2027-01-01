// Compare two trusted checkouts without reading a learner's storage.
// Pass a directory containing the previous app/ (for example a git archive).
// Both comparison versions predate the edition field. The later one already
// had separate review-only variants and a more selective review picker.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { contentModule, loadContent } from "./content-module.mjs";

assert.ok(process.argv[2], "Pass the previous source directory as the first argument");
const prior = file => import(contentModule(pathToFileURL(resolve(process.argv[2], "app", file + ".ts"))));
const previous = await prior("content/lessons");
const old = await prior("lib/progress");
const { exerciseById, lessons } = await loadContent("lessons");
const { sameReviewSkill } = await loadContent("foundation-links");
const { legacyReviewFormats } = await loadContent("legacy-review-formats");
const next = await loadContent("../lib/progress");
assert.notEqual(old, next, "The baseline must be a separate tree");
assert.equal(next.STORAGE_KEY, old.STORAGE_KEY);
assert.equal(next.DAY, old.DAY);
const bySlug = new Map(lessons.map(l => [l.slug, l]));
for (const lesson of previous.lessons) assert.equal(bySlug.get(lesson.slug)?.chapter, lesson.chapter, lesson.slug);

const outcomes = ["independent", "assisted", "seen", "retry"];
const at = Date.UTC(2020, 0, 1);
const counts = {
  lessons: previous.lessons.length, originalQuestions: previous.exercises.length,
  directAttempts: 0, distinctValidPairs: 0, firstAlternates: 0,
  firstAlternateReclassified: 0, noLongerIndependent: 0, newlyIndependent: 0,
  mixed: 0, firstMixed: 0, attempts: 0, files: 0, largestFileBytes: 0,
};
const variants = previous.pairedReviews;
const pick = variants ? old.reviewAlternateFor : old.alternateFor;
counts.reviewOnly = variants?.size ?? 0;
counts.reviewOnlyVerified = 0;
const groups = new Map();
const firstById = new Map();
const mixed = new Map();
const firstDifferences = [];
for (const exercise of previous.exercises) {
  const current = exerciseById[exercise.id];
  assert.ok(current && !current.pairedReviewOf, exercise.id);
  for (const field of ["lesson", "kind", "family"]) {
    assert.equal(current[field], exercise[field], exercise.id + " " + field);
  }
  if (!groups.has(exercise.lesson)) groups.set(exercise.lesson, []);
  groups.get(exercise.lesson).push(exercise);
  const first = pick(exercise.id);
  if (!first) continue;
  firstById.set(exercise.id, first.id);
  if (variants) {
    assert.equal(exercise.kind, first.kind, exercise.id);
    continue;
  }
  // The old picker excluded at most the last exercise from its fixed
  // preference order. A previous attempt on the first choice exposes the
  // only other possible result (including the individual "別問題" link).
  const last = { id: "example", exerciseId: first.id, reviewOf: exercise.id, at,
    method: first.kind === "paper" ? "self" : "auto", outcome: "independent" };
  const second = old.alternateFor(exercise.id, [last]);
  const changed = [...new Set([first, second].filter(q => q && q.kind !== exercise.kind).map(q => q.id))];
  if (changed.length) mixed.set(exercise.id, changed);
}
if (!variants) assert.deepEqual(mixed, legacyReviewFormats);

// Unique dates keep the two storage formats comparable after normal sorting.
const {assessmentRevisions}=await loadContent("assessment-revisions");
const pending = [];
function roundTrip() {
  if (!pending.length) return;
  const data = new Map();
  const store = () => ({
    getItem: key => data.get(key) ?? null,
    setItem: (key, text) => data.set(key, text),
  });
  assert.equal(old.persistAttempts([], pending, store).saved, true);
  const raw = data.get(old.STORAGE_KEY);
  assert.equal(raw, old.backupJSON(pending));
  const bytes = Buffer.byteLength(raw);
  assert.ok(bytes <= next.MAX_BACKUP_BYTES);
  if (pending.every(old.validAttempt)) assert.deepEqual(old.parseBackup(raw), pending);
  else assert.throws(() => old.parseBackup(raw), /invalid backup/);
  const parsed = next.parseBackup(raw);
  assert.deepEqual(parsed, pending);
  assert.equal(next.persistAttempts(parsed, [], store).saved, true);
  assert.deepEqual(next.parseBackup(data.get(next.STORAGE_KEY)), pending);
  counts.attempts += pending.length;
  counts.files++;
  counts.largestFileBytes = Math.max(counts.largestFileBytes, bytes);
  pending.length = 0;
}

function sample(exercise, target) {
  const event = {
    id: "example", exerciseId: exercise.id, at, outcome: "independent",
    method: exercise.kind === "paper" ? "self" : "auto",
    ...(target ? { reviewOf: target.id } : {}),
  };
  const exception = target && mixed.get(target.id)?.includes(exercise.id);
  if (!old.validAttempt(event) && !exception) {
    assert.ok(target && !next.validAttempt(event), exercise.id);
    return;
  }
  if (exception) {
    assert.equal(old.validAttempt(event), false);
    counts.mixed++;
    if (firstById.get(target.id) === exercise.id) counts.firstMixed++;
  }
  assert.ok(next.validAttempt(event), [exercise.id, target?.id].join(" → "));
  const key = target?.id ?? exercise.id;
  const wasIndependent = !old.stateFor(key, [event], at).needsHelp;
  const state = next.stateFor(key, [event], at);
  const priorProof=target&&assessmentRevisions.some(item=>item.target===key&&item.formerlyAsked?.includes(exercise.id));
  if(priorProof){
    assert.equal(state.revision,"covered");
    assert.ok(!state.retained&&!state.due);
  }
  assert.equal(state.needsHelp, Boolean(target && !priorProof && !sameReviewSkill(exerciseById[key], exerciseById[exercise.id])));
  if (target) {
    counts.distinctValidPairs++;
    // Imported historical rows stay intact even when their present-day
    // learning credit has to be computed more conservatively.
    if (exercise.pairedReviewOf) {
      assert.equal(exercise.pairedReviewOf, key);
      assert.ok(wasIndependent && !state.needsHelp, exercise.id);
      counts.reviewOnlyVerified++;
    }
    const first = firstById.get(key) === exercise.id;
    if (first) counts.firstAlternates++;
    if (exception) {
      assert.ok(state.needsHelp && !state.retained);
    } else if (wasIndependent && state.needsHelp) counts.noLongerIndependent++;
    else if (!wasIndependent && !state.needsHelp) counts.newlyIndependent++;
    if (first && !exception && wasIndependent !== !state.needsHelp) {
      counts.firstAlternateReclassified++;
      firstDifferences.push({ original: key, variant: exercise.id, independentNow: !state.needsHelp });
    }
    assert.equal(next.stateFor(exercise.id, [event], at).label, "未回答");
  } else {
    assert.equal(state.needsHelp, false);
    counts.directAttempts += outcomes.length;
  }
  for (const outcome of outcomes) {
    const n = counts.attempts + pending.length;
    pending.push({ ...event, id: "v1-" + n, at: at + n, outcome });
    if (pending.length === Math.min(old.MAX_ATTEMPTS, next.MAX_ATTEMPTS)) roundTrip();
  }
}

for (const group of groups.values()) {
  for (const exercise of group) {
    sample(exercise);
    // Different lessons are ineligible in the v1 validator.
    for (const target of group) if (exercise !== target) sample(exercise, target);
  }
}
// A review-only variant can only be attributed to its exact original. It
// never appears as a separate target, even when loading an old backup.
for (const original of previous.exercises) {
  const variant = variants?.get(original.id);
  if (!variant) continue;
  const current = exerciseById[variant.id];
  for (const field of ["lesson", "kind", "family", "pairedReviewOf"]) {
    assert.equal(current[field], variant[field], variant.id + " " + field);
  }
  sample(variant, original);
}
roundTrip();
assert.equal(counts.reviewOnlyVerified, counts.reviewOnly);
assert.equal(counts.directAttempts, outcomes.length * previous.exercises.length);
assert.equal(counts.firstAlternates, firstById.size);
assert.equal(counts.mixed, [...mixed.values()].flat().length);
assert.equal(counts.newlyIndependent, 0, "Do not silently promote a historical review");
if (process.env.MATHCANVAS_AUDIT_OUTPUT) {
  const dir = process.env.MATHCANVAS_AUDIT_OUTPUT;
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, "upgrade.json"), JSON.stringify({ counts, firstDifferences }, null, 2));
}
console.log(counts);
