import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {loadContent} from "../scripts/content-module.mjs";

const {lessons,exercises,exerciseById,questionBank,warmupReviews}=await loadContent("lessons");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {warmupRepairFor,foundationsFor,knownReviewOf,sameReviewSkill}=await loadContent("foundation-links");
const {diagnosticChecksFor,targetPractice}=await loadContent("diagnostic-paths");
const {lessonQuestionOrder}=await loadContent("lesson-question-order");
const {prerequisiteById}=await loadContent("prerequisite-checks");
const {repairForCheck}=await loadContent("targeted-repair");
const {repairPages,repairForStudent,repairKey,questionStatement}=await loadContent("../lib/repair-reading");
const {exercisePromptKey}=await loadContent("../lib/exercise-prompt");
const {returnToQuestion}=await loadContent("../lib/return-to-question");
const {DAY,stateFor,reviewAlternateFor,parseBackup,backupJSON,attemptedExercises,validAttempt}=await loadContent("../lib/progress");
const cards=new Map(lessons.map(l=>[l.slug,new Map(l.supplements.map(c=>[c.id,c]))]));
const qkey=q=>repairKey(questionStatement(q));

function pagesAreReadable(repair,id){
  const pages=repairPages(repair,false);
  assert.ok(pages.length,id);
  const parts=pages.map(p=>p.part);
  const i=parts.indexOf("check");
  if(repair.check){
    assert.ok(i>=0&&i<parts.length-1,id);
    assert.equal(pages[i].prompt,repair.check,id);
    assert.equal(pages[i].text,undefined,id);
    assert.ok(parts.slice(i+1).every(p=>p==="solution"),id);
    assert.ok(pages.slice(i+1).every(p=>!!p.text.trim()),id);
    assert.equal(repairPages(repair,true).at(-1).part,"diagram",id);
  }else{
    assert.equal(i,-1,id);
    assert.ok(!repair.answer&&!repair.answerExerciseId,id);
  }
  for(const p of pages){
    assert.ok(p.text?.trim()||p.tex?.trim()||p.prompt?.trim(),id);
    for(const t of [p.text,p.prompt])if(t)assert.equal((t.match(/\$/g)??[]).length%2,0,id+" "+t);
  }
}

function reserved(repair,pending){
  const id=pending.map(q=>q.id).join(", ");
  const blocked=new Set(pending.map(qkey));
  const prose=[repair.check,repair.answer,repair.text,repair.tex,...repair.additionalExamples?.map(a=>a.text)??[]];
  for(const line of prose.filter(Boolean).flatMap(t=>t.split("\n")))assert.ok(!blocked.has(repairKey(line)),id);
  assert.ok(!pending.some(q=>q.id===repair.answerExerciseId),id);
  assert.ok(repair.text||repair.tex||repair.check,id);
}

test("separate the review question and its answer, without splitting mathematics",()=>{
  let count=0;
  for(const [slug,group] of cards)for(const c of group.values()){
    const id=slug+"/"+c.id;
    assert.ok(c.check&&c.answer,id);
    if(c.answerExerciseId)assert.ok(exerciseById[c.answerExerciseId],id);
    pagesAreReadable(c,id);count++;
  }
  assert.equal(count,2435);
  const sentence="半径を確かめる。".repeat(17)+"$x=1\\text{。}$ です。";
  const example=repairPages({text:sentence,check:"次は？",answer:"同じです。"},false);
  assert.ok(example.some(p=>p.text?.includes("$x=1\\text{。}$")));
});

test("reserve both a pending question and its source before offering another example",()=>{
  const original={prompt:"数を求めなさい。",tex:"\\frac12",id:"original"};
  const copy={...original,id:"copy"};
  const review={id:"variant",prompt:"符号を答えなさい。"};
  const source={text:"分母を先に見る。\n数を求めなさい。 $\\dfrac12$\n途中式を読む。",
    tex:"1+1",check:review.prompt,answer:"正",answerExerciseId:review.id,
    additionalExamples:[{text:questionStatement(original)},{text:"別の例。"}]};
  const card=repairForStudent(source,[undefined,copy,review]);
  assert.equal(card.text,"分母を先に見る。");
  assert.equal(card.tex,"");
  assert.deepEqual(card.additionalExamples,[{text:"別の例。"}]);
  reserved(card,[copy,review]);
  pagesAreReadable(card,"chapter copy");
  assert.equal(source.answer,"正");
  assert.equal(source.additionalExamples.length,2);
  for(const q of exercises){
    if(warmupRepairFor(q))continue;
    const local=cards.get(q.lesson).get(q.repair);
    const filtered=repairForStudent(local,[q]);
    reserved(filtered,[q]);
    if(filtered.check!==local.check||filtered.text!==local.text)pagesAreReadable(filtered,q.id);
    const alt=reviewAlternateFor(q.id);
    if(!alt||warmupRepairFor(alt,q))continue;
    const pending=[alt,q];
    reserved(repairForStudent(cards.get(alt.lesson).get(alt.repair),pending),pending);
  }
});

test("reserve a pending question on linked review pages, including deeper checks and same-chapter copies",()=>{
  const active=new Map();
  let removed=0;
  for(const q of exercises){
    const pendingKey=qkey(q),stem=exercisePromptKey(q);
    const reachable=new Set(diagnosticChecksFor(q).map(t=>t.id));
    for(const id of reachable){
      const t=prerequisiteById.get(id);
      for(const k of [...t.requires,...Object.values(t.wrong??{}).flat()])reachable.add(k);
      if(!active.has(id)){
        const src=cards.get(t.lesson).get(t.repair);
        active.set(id,{src,reserve:new Set([src.check,...src.text.split("\n")].map(repairKey)),
          other:new Set(targetPractice(t).map(exercisePromptKey))});
      }
      const {src,reserve,other}=active.get(id);
      if(src.answerExerciseId!==q.id&&!reserve.has(pendingKey)&&!other.has(stem))continue;
      const {repair,practice,answerQuestion}=repairForCheck(t,[q]);
      reserved(repair,[q]);
      assert.ok(!practice.some(a=>exercisePromptKey(a)===stem||a.id===answerQuestion?.id),q.id);
      pagesAreReadable(repair,q.id);
      removed++;
    }
  }
  assert.ok(removed>=50);
});

test("every warm-up can be checked on another day without borrowing a later application",()=>{
  assert.equal(questionBank.length,exercises.length+205);
  assert.equal(Object.keys(exerciseById).length,questionBank.length);
  assert.equal(warmupReviews.size,205);
  const time=Date.now()-DAY*2;
  for(const [id,card] of warmupRepairs){
    const original=exerciseById[id],alt=reviewAlternateFor(id);
    assert.ok(alt&&sameReviewSkill(original,alt),id);
    assert.equal(warmupRepairFor(alt,original),card);
    assert.equal(knownReviewOf(id,alt,questionBank),id);
    const first={id:"one",exerciseId:id,at:time,outcome:"independent",method:original.kind==="paper"?"self":"auto"};
    const second={...first,id:"two",exerciseId:alt.id,at:time+DAY,reviewOf:id};
    const saved=parseBackup(backupJSON([first,second]));
    assert.deepEqual(saved,[first,second]);
    assert.deepEqual(attemptedExercises(saved).map(q=>q.id),[id]);
    assert.ok(stateFor(id,saved).retained,id);
    for(const change of [{outcome:"assisted"},{outcome:"seen"},{outcome:"retry"},{at:time+DAY-1},{exerciseId:id,reviewOf:undefined}]){
      assert.ok(!stateFor(id,[first,{...second,...change}]).retained,id);
    }
    if(!warmupReviews.has(id))continue;
    assert.equal(alt.warmupOf,id);
    assert.equal(warmupRepairFor(alt),card);
    assert.equal(validAttempt({...second,reviewOf:undefined}),false,id);
    assert.equal(validAttempt({...first,reviewOf:alt.id}),false,id);
    assert.ok(!exercises.includes(alt));
    assert.deepEqual(diagnosticChecksFor(alt),[]);
    assert.deepEqual(foundationsFor(alt),[]);
    assert.notEqual(qkey(alt),repairKey(card.check));
    assert.notEqual(qkey(alt),qkey(original));
    assert.ok(alt.hints.length&&alt.steps.length&&alt.answer&&alt.answerInSteps);
    if(alt.kind==="choice"){
      assert.equal(alt.options[alt.correct],alt.answer,id);
      assert.equal(new Set(alt.options).size,alt.options.length);
    }
    if(alt.kind==="number")assert.equal(alt.answer,"$"+alt.correct+"$",id);
    for(const value of [alt.prompt,...alt.hints,alt.answer,...alt.options??[],...alt.steps.map(step=>step.text)]){
      assert.equal((value.match(/\$/g)??[]).length%2,0,id);
      for(const [,tex] of value.matchAll(/\$([^$]+)\$/g))katex.renderToString(tex,{throwOnError:true});
    }
    for(const other of exercises.filter(q=>q.lesson===alt.lesson&&q.id!==id)){
      assert.equal(sameReviewSkill(other,alt),false,other.id);
    }
    const params=new URL(returnToQuestion(alt,id),"https://example.org").searchParams;
    assert.equal(params.get("exercise"),alt.id);
    assert.equal(params.get("reviewOf"),id);
    assert.equal(params.get("afterHelp"),"1");
  }
  for(const lesson of lessons){
    const ordered=bank=>lessonQuestionOrder(lesson,bank.filter(q=>q.lesson===lesson.slug));
    assert.deepEqual(ordered(questionBank),ordered(exercises),lesson.slug);
  }
});

test("grouping long records gives the same due dates and ordering as grading one question at a time",async()=>{
  const {reviewRecords,historyFor}=await loadContent("../lib/progress");
  const time=Date.now()-DAY*10;
  const records=[...warmupRepairs.keys()].flatMap((id,i)=>{
    const alt=reviewAlternateFor(id),method=alt.kind==="paper"?"self":"auto";
    const first={id:"a-"+i,exerciseId:id,at:time+i%5,method,outcome:"independent"};
    return [first,{...first,id:"b-"+i,exerciseId:alt.id,reviewOf:id,
      at:time+DAY*(1+i%4)+i%5,outcome:["independent","seen","assisted","retry"][i%4]}];
  }).reverse();
  const before=JSON.stringify(records);
  const now=time+DAY*8;
  const expected=attemptedExercises(records).map(exercise=>({
    exercise,last:historyFor(exercise.id,records).at(-1),state:stateFor(exercise.id,records,now),
  }));
  assert.deepEqual(reviewRecords(records,"all",now),expected);
  assert.deepEqual(reviewRecords(records,"missed",now),expected.filter(r=>r.state.needsHelp));
  const due=expected.filter(r=>r.state.due).sort((a,b)=>a.state.dueAt-b.state.dueAt);
  assert.ok(due.length>0&&due.length<expected.length);
  assert.deepEqual(reviewRecords(records,"due",now),due);
  assert.equal(JSON.stringify(records),before);
});
