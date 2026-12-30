import test from "node:test";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {contentModule,loadContent} from "../scripts/content-module.mjs";

const lib=name=>import(contentModule(new URL("../app/lib/"+name+".ts",import.meta.url)));
const {lessons,questionBank,exerciseById}=await loadContent("lessons");
const {studyUnit}=await loadContent("unit-source");
const {directory}=await lib("directory");
const {materialsFor}=await lib("materials");
const {chapterRemainder}=await lib("lesson-layout");
const {chooseBatch,reviewPage}=await lib("review-batch");
const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
const {prerequisiteChecks,preparationChecks,prerequisitesOf}=await loadContent("prerequisite-checks");
const {localRepairFor}=await loadContent("local-repair");
const {studyLibrary}=await loadContent("study-repair");
const {repairForCheck}=await loadContent("targeted-repair");
const {reviewCandidatesFor}=await loadContent("review-options");
const {warmupRepairFor,sameReviewSkill}=await loadContent("foundation-links");

const wire=value=>value===undefined?undefined:JSON.parse(JSON.stringify(value));
const ids=items=>items.map(q=>q.id);
const units=new Map(lessons.map(({slug})=>[slug,wire(studyUnit(slug))]));
const unitFor=slug=>units.get(slug);
const quick=slug=>materialsFor([unitFor(slug)]);
const authorBySlug=Object.groupBy(questionBank,q=>q.lesson);

test("each publication unit is self-contained and preserves the original question order",()=>{
  assert.equal(units.size,lessons.length);
  assert.deepEqual(directory.titles,lessons.map(({slug,title,chapter})=>({slug,title,chapter})));
  for(const lesson of lessons){
    const {slug}=lesson,unit=unitFor(slug),reader=quick(slug);
    assert.deepEqual(unit.questions,wire(authorBySlug[slug]),slug);
    assert.deepEqual(unit.supplements,wire(lesson.supplements),slug);
    assert.deepEqual(reader.preparationChecks(slug),wire(preparationChecks(slug)),slug);
    for(const c of preparationChecks(slug)){
      const source=unitFor(c.lesson).supplements.find(card=>card.id===c.repair);
      assert.deepEqual(reader.preparationFor(slug,c.id),source,c.id);
    }
    assert.equal(reader.knownExercise("__proto__"),undefined);
    for(const card of [...unit.supplements,...Object.values(unit.preparation)]){
      if(card.answerExerciseId)assert.deepEqual(reader.answerFor(card.answerExerciseId),
        wire(exerciseById[card.answerExerciseId]),card.answerExerciseId);
    }
    for(const example of unit.diagrams){
      assert.notEqual(example.lesson,slug);
      assert.equal(reader.knownExercise(example.id),undefined);
    }
    for(const answered of [new Set(),new Set(ids(unit.questions))]){
      assert.deepEqual(wire(reader.studyLibrary(slug,unit.supplements,[],answered)),
        wire(studyLibrary(slug,lesson.supplements,[],answered)),slug);
    }
  }
});

test("review choices, credited source and recovery do not require the rest of the bank",()=>{
  for(const [slug,unit] of units){
    const reader=quick(slug);
    for(const item of unit.questions){
      const id=item.id,q=exerciseById[id];
      assert.equal(directory.question(id).lesson,slug,id);
      assert.equal(directory.question(id).pairedReviewOf,q.pairedReviewOf,id);
      assert.deepEqual(reader.warmupRepairFor(item),wire(warmupRepairFor(q)),id);
      const expected=reviewCandidatesFor(id);
      assert.deepEqual(ids(reader.reviewOptions(id)),ids(expected),id);
      for(const last of [q,...expected]){
        assert.equal(reader.alternateFor(id,last.id)?.id,reviewCandidatesFor(id,{exerciseId:last.id})[0]?.id,id);
        assert.deepEqual(reader.warmupRepairFor(reader.knownExercise(last.id),item),
          wire(warmupRepairFor(last,q)),last.id);
      }
      for(const other of authorBySlug[slug])assert.equal(directory.sameSkill(id,other.id),sameReviewSkill(q,other),id+" / "+other.id);
      if(!warmupRepairFor(q)){
        const pending=q.pairedReviewOf?[exerciseById[q.pairedReviewOf]]:[];
        assert.deepEqual(wire(reader.localRepairFor(item,pending)),wire(localRepairFor(q,pending)),id);
      }
    }
    const rows=reader.exercises.map(exercise=>({exercise,last:{exerciseId:exercise.id,outcome:"independent"}}));
    for(let i=0;i<rows.length;i+=10){
      const slice=rows.slice(i,i+10);
      assert.deepEqual(chooseBatch(slice,reader.reviewOptions),wire(chooseBatch(slice,reviewCandidatesFor)),slug);
    }
  }
  assert.equal(directory.question("does-not-exist"),undefined);
});

test("follow all reachable initial, wrong-choice and nested probes and compare both sides of a repair",()=>{
  const covered=new Set();
  for(const [slug,unit] of units){
    const reader=quick(slug);
    for(const q of unit.questions){
      const starts=reader.diagnosticChecksFor(q);
      assert.deepEqual(starts,wire(diagnosticChecksFor(exerciseById[q.id])),q.id);
      const pending=starts.map(c=>[c,[c.id]]);
      const visited=new Set();
      for(const [check,trail] of pending){
        if(visited.has(check.id))continue;
        visited.add(check.id);
        const key=slug+":"+check.id;
        if(!covered.has(key)){
          covered.add(key);
          const local=check.lesson===slug?reader:materialsFor([unitFor(check.lesson),unit]);
          const target=local.diagnosticTarget(check.lesson,trail.join(","),q);
          assert.equal(target?.check.id,check.id,q.id+" → "+check.id);
          assert.equal(local.diagnosticTarget(check.lesson,trail.concat(check.id).join(","),q),undefined);
          const retry=[q,local.knownExercise(q.pairedReviewOf)];
          assert.deepEqual(wire(local.repairForCheck(target.check,retry)),
            wire(repairForCheck(check,retry)),q.id+" → "+check.id);
        }
        for(const choice of [null,...Object.keys(check.wrong??{}).map(Number)]){
          const children=reader.prerequisitesOf(check,choice);
          assert.deepEqual(children,wire(prerequisitesOf(check,choice)),check.id);
          for(const next of children)pending.push([next,[...trail,next.id]]);
        }
      }
    }
  }
  assert.ok(covered.size>prerequisiteChecks.length);
});

test("chapter remainder recognises earlier copies even when their lesson is absent",()=>{
  const history=questionBank.filter((q,i)=>i%3===0&&!q.lesson.endsWith("-check")).map(q=>({exerciseId:q.id,reviewOf:q.pairedReviewOf}));
  for(const lesson of lessons.filter(l=>l.slug.endsWith("-check"))){
    const local=quick(lesson.slug),practice=local.exercises.filter(q=>q.stage==="practice");
    assert.deepEqual(ids(chapterRemainder(practice,history,local.exerciseById,directory.statement)),
      ids(chapterRemainder(practice,history,exerciseById)),lesson.slug);
  }
});

test("two requests share one load and an interrupted or misdirected response can be retried",async t=>{
  const {createUnitLoader}=await lib("read-unit");
  const [first,other]=units.values();
  const file="/study-data/"+first.slug+".test.json";
  const load=createUnitLoader({[first.slug]:file});
  const responses=[
    new Response(null,{status:503}),new Response("{"),Response.json(other),
    Response.json({...first,options:[]}),Response.json({...first,diagrams:undefined}),
    Response.json(first),
  ];
  const requests=t.mock.method(globalThis,"fetch",async()=>responses.shift());
  await assert.rejects(load("__proto__"),/Unknown lesson/);
  assert.equal(requests.mock.callCount(),0);
  for(const problem of [/Missing lesson/,SyntaxError,/Unexpected lesson/,/Unexpected lesson/,/Unexpected lesson/]){
    const one=load(first.slug),two=load(first.slug);
    await Promise.all([assert.rejects(one,problem),assert.rejects(two,problem)]);
  }
  const [unit,also]=await Promise.all([load(first.slug),load(first.slug)]);
  assert.deepEqual(unit,first);
  assert.equal(unit,also);
  assert.equal(await load(first.slug),unit);
  assert.equal(requests.mock.callCount(),6);
  assert.equal(requests.mock.calls[0].arguments[1],undefined);
  for(const call of requests.mock.calls.slice(1))assert.equal(call.arguments[1].cache,"reload");
  for(const {arguments:[path]} of requests.mock.calls)assert.ok(path.endsWith(file));
});

test("a valid lesson for the same slug must match the requested content before it enters the cache",async t=>{
  const {createUnitLoader}=await lib("read-unit");
  const [lesson]=units.values();
  const raw=JSON.stringify(lesson);
  const tag=createHash("sha256").update(raw).digest("hex").slice(0,16);
  const load=createUnitLoader({[lesson.slug]:`/study-data/${lesson.slug}.${tag}.json`});
  const older=JSON.parse(raw);
  older.questions[0].prompt+="（旧版）";
  const responses=[Response.json(older),new Response(raw)];
  const requests=t.mock.method(globalThis,"fetch",async()=>responses.shift());
  await assert.rejects(load(lesson.slug),/Different lesson edition/);
  const unit=await load(lesson.slug);
  assert.deepEqual(unit,lesson);
  assert.equal(await load(lesson.slug),unit);
  assert.equal(requests.mock.callCount(),2);
  assert.equal(requests.mock.calls[1].arguments[1].cache,"reload");
});

test("a cached prefix can start the same round without waiting for new rows below it",()=>{
  const items=lessons.filter(l=>l.slug.startsWith("m3-")).slice(0,10)
    .map(l=>unitFor(l.slug).questions.find(q=>q.stage==="practice"));
  const row=(exercise,outcome)=>({exercise,last:{outcome,exerciseId:exercise.id}});
  const read=list=>materialsFor([...new Set(list.map(q=>q.lesson))].map(unitFor));
  for(const outcome of ["independent","retry"]){
    const requested=items.map(q=>row(q,outcome));
    const all=reviewPage(requested,read(items));
    assert.equal(all.rows.length,10);
    assert.equal(all.batch.length,5);
    for(let n=0;n<=10;n++){
      const earlier=reviewPage(requested,read(items.slice(0,n)));
      assert.equal(earlier.rows.length,n>=5?n:0);
      assert.deepEqual(earlier.batch,n>=5?all.batch:[]);
    }
    // Nine available lessons still cannot substitute for the third.
    assert.deepEqual(reviewPage(requested,read(items.toSpliced(2,1))),{rows:[],batch:[]});
    assert.equal(reviewPage(requested.slice(0,3),read(items.slice(0,3))).batch.length,3);
  }
  const pair=[5,6].map(n=>exerciseById["m3-signed-area-practice-"+n+"-v1"]);
  const required=[...pair,...items.slice(0,5)];
  const list=required.map(q=>row(q,"retry"));
  // Setup and computation supply the same integral. The first five rows
  // only yield four different questions, so wait for the sixth row.
  assert.deepEqual(reviewPage(list,read(required.slice(0,5))),{rows:[],batch:[]});
  const six=reviewPage(list,read(required.slice(0,6)));
  assert.equal(six.rows.length,6);
  assert.equal(six.batch.length,5);
  assert.deepEqual(six.batch,reviewPage(list,read(required)).batch);
});
