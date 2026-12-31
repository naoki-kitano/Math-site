import { readdir, readFile, access, writeFile, cp } from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import { loadOperations } from "./test-display-module.mjs";
import { loadContent } from "./content-module.mjs";
const root = path.resolve("dist/client");

// History can change the first unattempted practice item. It cannot change
// the first warm-up. Look at the shipped HTML, before client effects run.
const { lessons, exercises } = await loadContent("lessons");
const { lessonPath } = await loadContent("../lib/lesson-layout");
const {lessonOperations} = await loadOperations();
const bank = Map.groupBy(exercises, q => q.lesson);
const opening = new Map();
for (const lesson of lessons) {
  const operation = lessonOperations[lesson.slug];
  const { tasks, warmup } = lessonPath(lesson, bank.get(lesson.slug), !!operation && operation !== "existing");
  const first = tasks[0].id;
  opening.set(lesson.slug, {first, question:first === "warmup" ? warmup[0].id : null});
}
assert.ok([...opening.values()].some(row=>row.question), "Expected lessons with a warm-up as the first task");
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
    const head = source.split("</head>", 1)[0];
    assert.match(head, /<link\b(?=[^>]*\brel="icon")(?=[^>]*\bhref="\/Math-site\/favicon\.svg")/, file+" missing initial tab icon");
    const {first,question} = opening.get(slug);
    const main = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    assert.doesNotMatch(main, /<title\b[^>]*>\s*<\/title>/i, file+" empty title in opening picture");
    const tasks = [...main.matchAll(/\bdata-task-pane="([^"]+)"/g)].map(match=>match[1]);
    assert.deepEqual(tasks,[first],file+" unexpected first task");
    if (question) assert.ok(main.includes('data-question-id="'+question+'"'),file+" missing first warm-up");
    const actions = main.match(/<button\b[^>]*\bstep-next\b[^>]*>/g) ?? [];
    assert.equal(actions.length,1,file+" must start with one primary action");
    // An early tap must not skip a pending picture. Once the code takes
    // over, the rendered-page check requires the same action to be enabled.
    const pending=main.includes("data-picture-loading=");
    assert.equal(/\bdisabled\b/.test(actions[0]),pending,file+" initial action state");
    const position=source.indexOf('<script data-position-picture=');
    const frames=[...main.matchAll(/\bdata-first-picture="([^"]*)"/g)].map(match=>match[1]);
    if(pending){
      assert.deepEqual(frames,frames.length===1?["both"]:["start","still"],file+" missing initial diagram");
      assert.equal(first,"basics",file+" diagram before its explanation");
      const ids=[...main.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
      assert.equal(ids.length,new Set(ids).size,file+" repeated id in the opening diagram");
    }else assert.deepEqual(frames,[],file+" diagram outside its first task");
    assert.equal(position>=0,frames.length>0,file+" unexpected first-picture positioning");
    if(position>=0)assert.ok(position>source.indexOf("</main>"),file+" positioning before the first task");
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
assert.equal(opening.size, 0, "Missing lesson pages " + [...opening.keys()].join(", "));
await writeFile(path.join(root, ".nojekyll"), "");
console.log(`Pages: ${html.length} HTML files; ${units.length} lesson files; ${checked} local references verified.`);
