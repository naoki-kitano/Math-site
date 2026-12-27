// Reconcile the diagram runs in MATHCANVAS_QA.md by source and ID. Discover
// the expected drawings in the lessons, independently of the browser scripts.
// Measurements in different viewport sizes must cover the same material.
import assert from "node:assert/strict";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { loadContent } from "./content-module.mjs";

const {lessons,questionBank,exerciseById} = await loadContent("lessons");
const {readingPassages} = await loadContent("reading-passages");
const {slices,roundTrips} = await loadContent("../lib/integral-pictures");
const {distinctSteps} = await loadContent("../lib/step-heading");
const {movesBox} = await loadContent("../lib/box-geometry");
const root = process.argv[2] ?? "outputs";
const read = path => readFile(join(root,path),"utf8");
const json = async path => JSON.parse(await read(path));
const expected = new Map();
function add(source,slug,id,kind,task) {
  const key=source+"/"+id;
  assert.ok(!expected.has(key),"duplicate diagram "+key);
  expected.set(key,{source,slug,id,kind,task});
}
function steps(source,slug,id,item) {
  const visible=distinctSteps(item.steps);
  const multiple=visible.filter(s=>s.drawing).length>1;
  visible.forEach(({drawing},index)=>{
    if (!drawing) return;
    const special=["straight-angle","box"].includes(drawing.kind);
    const target=multiple && !special ? id+"-step-"+(index+1) : id;
    add(source,slug,target,drawing.kind,drawing.task);
  });
}
for (const lesson of lessons) {
  const {slug,readingFigures,examples}=lesson;
  if (readingFigures?.length) {
    const passages=readingPassages(slug,lesson.introduction,lesson.rule);
    for (const {text,drawing} of readingFigures) {
      const at=passages.findIndex(p=>p.text===text);
      assert.ok(at>=0,"figure without a corresponding passage in "+slug);
      add("basics",slug,slug+"-passage-"+(at+1),drawing.kind,drawing.task);
    }
  }
  examples.forEach((q,i)=>steps("examples",slug,slug+"-"+(i+1),q));
}
for (const q of questionBank) steps("questions",q.lesson,q.id,q);
for (const [kind,table] of [["trip",roundTrips],["slice",slices]]) {
  for (const id of Object.keys(table)) add("questions",exerciseById[id].lesson,id,kind);
}

const kinds=new Set(Array.from(expected.values(),row=>row.kind));
const slugs=new Set(Array.from(expected.values(),row=>row.slug));
const inventory={lessons:slugs.size,diagrams:expected.size,kinds:kinds.size};
console.log(inventory);
const folders=await readdir(root);
const screens=[];
let base;
for (const [size,engine] of [["320x568","webkit"],["1200x850","chromium"]]) {
  const remaining=new Map(expected);
  const totals={size,engine,diagrams:0,moving:0,samples:0,interior:0,boxes:0,turned:0,angles:0};
  function screen(row) {
    assert.ok(row.base);
    base??=row.base;
    assert.deepEqual([row.engine,row.width+"x"+row.height,row.base],[engine,size,base]);
  }
  function accept(source,id,kind) {
    const key=source+"/"+id;
    const row=remaining.get(key);
    assert.ok(row,"unexpected or repeated diagram "+key);
    assert.equal(row.kind,kind,key);
    remaining.delete(key);
    totals.diagrams++;
    return row.task;
  }
  for (const source of ["basics","examples","questions"]) {
    const prefix="pictures-"+size+"-"+source;
    const parts=folders.filter(f=>f===prefix||f.startsWith(prefix+"-")&&/^\d+$/.test(f.slice(prefix.length+1)));
    assert.ok(parts.length,"missing "+prefix);
    const sections=new Set();
    for (const folder of parts) {
      const observations=(await read(folder+"/timed.jsonl")).trim().split("\n").map(JSON.parse);
      const {rows,errors}=await json(folder+"/playback.json");
      assert.deepEqual(errors,[]);
      assert.equal(rows.length,observations.length,folder);
      for (const [i,{span,...entry}] of observations.entries()) {
        assert.deepEqual(rows[i],{...entry,range:[span[0],span.at(-1)]},entry.id);
      }
      const part=observations[0].part;
      const [i,n]=part.split("/").map(Number);
      assert.ok(Number.isInteger(i)&&i>=1&&i<=n&&n===parts.length&&!sections.has(i),folder);
      sections.add(i);
      for (const row of observations) {
        screen(row);
        const {id,kind,span,info}=row;
        assert.equal(row.part,part,id);
        assert.equal(row.source,source,id);
        assert.ok(!row.failure&&row.frames>=10&&row.peak>=0&&row.peak<.001,id);
        assert.ok(span.length===row.frames&&span[0]===0&&span.at(-1)===1,id);
        assert.ok(span.every((t,j)=>j===0||t>=span[j-1]),id);
        assert.ok([.25,.5,.75].every(t=>span.some(p=>Math.abs(t-p)<.125)),id);
        assert.ok(!info.skipped&&!info.errors&&info.control&&info.wide<=1&&Math.min(info.top,info.bottom)>=-2,id);
        assert.deepEqual(info.collisions,[],id);
        accept(source,id,kind);
        totals.moving++;
        totals.samples+=row.frames;
        totals.interior+=span.filter(t=>t>0&&t<1).length;
      }
    }
  }
  for (const [index,source] of [[0,"questions"],[1,"examples"]]) {
    const run=await json("boxes-"+size+"-"+index+"/box-check.json");
    screen(run.totals);
    assert.equal(run.totals.source,source);
    assert.deepEqual(run.failures,[]);
    assert.equal(run.totals.items,run.rows.length);
    assert.equal(run.totals.played,run.rows.filter(r=>r.play).length);
    assert.equal(run.totals.frames,run.rows.reduce((n,r)=>n+r.solution.frames,0));
    for (const {id,play,task,question,solution,reduced} of run.rows) {
      const shape=accept(source,id,"box");
      assert.deepEqual(task,shape,id);
      assert.equal(play,movesBox(shape),id);
      if (source==="questions") assert.deepEqual(question.failures,[],id);
      assert.deepEqual(solution.failures,[],id);
      if (play) {
        assert.ok(solution.frames>=6&&solution.first<=.4&&solution.last===1,id);
        assert.deepEqual(reduced.failures,[],id);
        assert.equal(reduced.first,.46,id);
        totals.turned++;
      }
      totals.boxes++;
    }
  }
  const angles=await json("angles-"+size+"/angles.json");
  screen(angles);
  assert.deepEqual(angles.errors,[]);
  const given=new Set();
  for (const row of angles.rows) {
    const {id,phase}=row;
    assert.ok(row.aligned&&row.fits,id);
    assert.deepEqual(row.nearest,[0,1,2,3],id);
    const source=phase==="prompt"||given.has(id) ? "questions" : "examples";
    const record=remaining.get(source+"/"+id);
    assert.equal(record?.kind,"straight-angle",id);
    const {angle,side}=record.task;
    const right=side==="right" ? angle : 180-angle;
    const labels=phase==="prompt" ? [angle] : [180-right,right];
    assert.ok(Math.abs(right-row.actual)<.001,id);
    assert.deepEqual(row.names,["A","B","C","D",...labels.map(v=>v+"^\\circ")],id);
    assert.deepEqual(row.sides,phase==="prompt" ? [side] : ["left","right"],id);
    assert.equal(row.spoken.includes("もう一方の角は "+(180-angle)+" 度。"),phase==="answer",id);
    if (phase==="prompt") {
      assert.ok(!given.has(id),id);
      given.add(id);
    } else {
      assert.equal(phase,"answer",id);
      given.delete(id);
      accept(source,id,"straight-angle");
      totals.angles++;
    }
  }
  assert.equal(given.size,0,"missing angle answer");
  assert.equal(remaining.size,0,"missing diagram "+remaining.keys().next().value);
  console.log(totals);
  screens.push(totals);
}
await writeFile(join(root,"picture-coverage.json"),JSON.stringify({base,inventory,screens},null,2)+"\n");
