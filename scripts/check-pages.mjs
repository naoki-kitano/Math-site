import { readdir, readFile, access, writeFile, cp } from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import { loadContent } from "./content-module.mjs";
const root = path.resolve("dist/client");

// History can change the first unattempted practice item. It cannot change
// the first warm-up. Look at the shipped HTML, before client effects run.
const { lessons, exercises } = await loadContent("lessons");
const { lessonPath } = await loadContent("../lib/lesson-layout");
const bank = Map.groupBy(exercises, q => q.lesson);
const opening = new Map();
for (const lesson of lessons) {
  const { tasks, warmup } = lessonPath(lesson, bank.get(lesson.slug), false);
  if (tasks[0].id === "warmup") opening.set(lesson.slug, warmup[0].id);
}
assert.ok(opening.size, "Expected lessons with a warm-up as the first task");
// vinext nests assets under assetPrefix; Pages already mounts this directory
// at /Math-site, so place the bundle at the artifact root too.
await cp(path.join(root, "Math-site/_next"), path.join(root, "_next"), { recursive: true });
const {studyUnit}=await loadContent("unit-source");
const units=await readdir(path.join(root,"study-data"));
assert.equal(units.length,lessons.length);
for(const {slug} of lessons){
  const json=JSON.stringify(studyUnit(slug));
  const tag=createHash("sha256").update(json).digest("hex").slice(0,16);
  const file=path.join(root,"study-data",slug+"."+tag+".json");
  assert.equal(await readFile(file,"utf8"),json,slug+" must match its own publication unit");
}
const files = await readdir(root, { recursive: true });
const html = files.filter(f => f.endsWith(".html"));
assert.equal(html.filter(f => f.replaceAll("\\", "/").startsWith("learn/")).length, 466);
let checked = 0;
for (const file of html) {
  const source = await readFile(path.join(root, file), "utf8");
  assert(!source.includes('class="katex-error"'), file);
  assert(!source.includes('class="math-error"'), file);
  const slug = path.basename(file, ".html");
  if (opening.has(slug)) {
    const pane = source.match(/<section [^>]*data-task-pane="warmup"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(pane?.includes('data-question-id="' + opening.get(slug) + '"'), file + " missing first warm-up");
    assert.match(pane, /<button [^>]*\bstep-next\b/, file + " missing first action");
    opening.delete(slug);
  }
  for (const [, url] of source.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
    if (url.startsWith("//")) continue;
    assert(url.startsWith("/Math-site/"), `${file}: ${url}`);
    const target = decodeURIComponent(url.slice("/Math-site/".length)) || "index.html";
    await access(path.join(root, target));
    checked++;
  }
}
assert.equal(opening.size, 0, "Missing warm-up pages " + [...opening.keys()].join(", "));
await writeFile(path.join(root, ".nojekyll"), "");
console.log(`Pages: ${html.length} HTML files; ${units.length} lesson files; ${checked} local references verified.`);
