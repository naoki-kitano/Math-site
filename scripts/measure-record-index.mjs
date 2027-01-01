// A sizing and equivalence experiment, not a replacement for parseBackup.
// Only question membership, method and review-source validation are modelled.
// Payload estimates exclude loaders, scheduling, question text and drawings.
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { loadContent } from "./content-module.mjs";

const { index:published }=await loadContent("reader-index");
const { questionBank, exercises } = await loadContent("lessons");
const { legacyReviewGroups } = await loadContent("review-family-refinement");
const { legacyReviewFormats } = await loadContent("legacy-review-formats");
const { validAttempt, reviewCandidatesFor } = await loadContent("../lib/progress");
const { reviewPromptKey, sameReviewSkill } = await loadContent("foundation-links");

function ordinal() {
  const groups = new Map();
  return value => {
    if (value === undefined) return null;
    if (!groups.has(value)) groups.set(value, groups.size);
    return groups.get(value);
  };
}
const ids = new Map(questionBank.map((q, i) => [q.id, i]));
assert.equal(ids.size, questionBank.length);
const lesson = ordinal(), family = ordinal(), legacy = ordinal(), statement = ordinal();
const block = new Map();
for (const q of questionBank) {
  if (!block.has(q.lesson)) block.set(q.lesson, []);
  block.get(q.lesson).push(q);
}

// The ID is the durable storage key. Ordinals are local to this build only.
const data = JSON.stringify(questionBank.map(q => [
  q.id, lesson(q.lesson), q.kind, family(q.family), legacy(legacyReviewGroups.get(q.id)),
  q.pairedReviewOf === undefined ? null : ids.get(q.pairedReviewOf),
  ...(legacyReviewFormats.get(q.id) ?? []).map(id => ids.get(id)),
]));
const rows = JSON.parse(data).map(([id, unit, kind, group, earlier, parent, ...mixed]) =>
  ({ id, unit, kind, group, earlier, parent, mixed }));
const index = new Map(rows.map(row => [row.id, row]));
function acceptsLink({ exerciseId, method, reviewOf }) {
  const q = index.get(exerciseId);
  if (!q || method !== (q.kind === "paper" ? "self" : "auto")) return false;
  if (q.parent !== null && reviewOf !== rows[q.parent].id) return false;
  if (reviewOf === undefined) return true;
  const target = index.get(reviewOf);
  return Boolean(target && target.parent === null && q.unit === target.unit &&
    (q.kind === target.kind || target.mixed.some(n => rows[n].id === q.id)) &&
    (q.group === target.group || (q.earlier !== null && q.earlier === target.earlier)));
}

let cases = 0;
const sample = { at: Date.UTC(2020, 0, 1), outcome: "independent", id: "test" };
function compare(exerciseId, method, reviewOf) {
  const attempt = { ...sample, exerciseId, method, reviewOf };
  const matched = acceptsLink(attempt) === validAttempt(attempt);
  if (!matched) assert.fail(JSON.stringify(attempt));
  cases++;
}
const groups = [...block.values()];
for (const [i, group] of groups.entries()) {
  const other = groups[(i + 1) % block.size];
  for (const q of group) {
    for (const method of ["self", "auto"]) {
      compare(q.id, method);
      for (const target of group) compare(q.id, method, target.id);
      compare(q.id, method, other[0].id);
      compare(q.id, method, "missing");
    }
  }
}
compare("missing", "self");

// Price a second, separately loadable table for the review screen. Equivalence
// of candidate membership does not by itself test an interactive review.
const choices = JSON.stringify(questionBank.map(q => [
  statement(reviewPromptKey(q)), q.stage,
  reviewCandidatesFor(q.id).map(alt => ids.get(alt.id)),
  block.get(q.lesson).filter(alt => sameReviewSkill(q, alt)).map(alt => ids.get(alt.id)),
]));
let candidates = 0;
const prompts = new Map();
const restored = JSON.parse(choices);
for (const [i, [key, stage, pool, sameSkill]] of restored.entries()) {
  const q = questionBank[i];
  assert.equal(rows[i].id, q.id);
  assert.equal(stage, q.stage);
  const prompt = reviewPromptKey(q);
  if (!prompts.has(key)) prompts.set(key, prompt);
  assert.equal(prompts.get(key), prompt);
  assert.deepEqual(pool.map(n => rows[n].id), reviewCandidatesFor(q.id).map(alt => alt.id));
  candidates += pool.length;
  for (const alt of block.get(q.lesson)) {
    assert.equal(sameSkill.includes(ids.get(alt.id)), sameReviewSkill(q, alt));
  }
}
assert.equal(prompts.size, new Set(prompts.values()).size);
const size = text => ({ bytes: Buffer.byteLength(text), gzip: gzipSync(text).length });
console.log(JSON.stringify({
  lessons: block.size, questions: rows.length, originals: exercises.length, cases,
  statementGroups: prompts.size, candidates, recordIndex: size(data), reviewTable: size(choices),
  publishedDirectory:size(JSON.stringify(published)),
}, null, 2));
