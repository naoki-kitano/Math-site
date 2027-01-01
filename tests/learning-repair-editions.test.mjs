import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {loadContent} from "../scripts/content-module.mjs";

const {exerciseById,pairedReviews}=await loadContent("lessons");
const {assessmentRevisions}=await loadContent("assessment-revisions");
const {makeAttempt,parseBackup,backupJSON,validAttempt,stateFor,reviewBatch,reviewRecords,
  reviewAlternateFor,mergeAttempts,historyFor,DAY,MAX_ATTEMPTS,MAX_BACKUP_BYTES}=await loadContent("../lib/progress");
const {isCurrentAttempt}=await loadContent("../lib/records");
const now=Date.now(),before=now-3*DAY;
let next=0;
function record(exerciseId,outcome="independent",at=now,reviewOf){
  return {...makeAttempt(exerciseById[exerciseId],outcome,{id:"attempt-"+next++,reviewOf}),at};
}
function legacy(...args){
  const a=record(...args);
  delete a.edition;
  return a;
}
function restore(items){
  const data=parseBackup(backupJSON(items));
  assert.deepEqual(data,items);
  return data;
}
const state=(id,items)=>stateFor(id,items,now);
const rows=items=>reviewRecords(items,"due",now);

test("only the 55 chapter and 2 warm-up additions among the 183 audited changes request a new decision",()=>{
  const text=readFileSync(new URL("../ASSESSMENT_CHANGES.md",import.meta.url),"utf8");
  const audited=[...text.matchAll(/^\| `([^`]+)` \| (新しい判断|同じ判断の範囲|判断が分かれる) \|/gm)];
  assert.equal(audited.length,183);
  const added=audited.filter(m=>m[2]==="新しい判断").map(m=>m[1]);
  assert.equal(added.length,57);
  assert.deepEqual(assessmentRevisions.map(x=>x.target).sort(),added.sort());
  assert.equal(added.filter(id=>exerciseById[id].stage==="ready").length,2);
  for(const [,id,judgment] of audited){
    assert.ok(exerciseById[id],id);
    const old=legacy(id),saved=restore([old]),first=state(id,saved);
    assert.equal(first.due,judgment==="新しい判断",id);
    assert.equal(first.needsHelp,false,id);
    assert.equal(first.retained,false,id);
    assert.equal(first.revision==="pending",judgment==="新しい判断",id);
    assert.equal(reviewRecords(saved,"missed",now).length,0);
    if(judgment!=="新しい判断")assert.equal(first.dueAt,now+DAY,id);
  }
});

test("the new question is served directly once and a real new success starts a fresh interval",()=>{
  for(const {target:id} of assessmentRevisions){
    const old=legacy(id,"independent",before);
    assert.ok(validAttempt(old)&&!isCurrentAttempt(old),id);
    const pending=rows([old]);
    assert.deepEqual(pending.map(r=>r.exercise.id),[id]);
    assert.deepEqual(reviewBatch(pending),[{exercise:exerciseById[id]}]);
    assert.equal(reviewAlternateFor(id,[old]),undefined,id);
    for(const outcome of ["assisted","seen","retry"]){
      const attempt=record(id,outcome);
      const saved=restore([old,attempt]);
      const again=rows(saved);
      assert.equal(again.length,1,id);
      assert.ok(again[0].state.needsHelp&&!again[0].state.retained,id);
      assert.equal(reviewBatch(again)[0].exercise.id,id);
    }
    const solved=record(id);
    assert.equal(solved.edition,2,id);
    const saved=restore([old,solved]);
    assert.ok(isCurrentAttempt(solved)&&validAttempt(solved),id);
    assert.deepEqual(historyFor(id,saved),[old,solved]);
    assert.equal(rows(saved).length,0,id);
    assert.equal(state(id,saved).dueAt,now+DAY,id);
    assert.equal(state(id,saved).retained,false,id);
    const nextDay=reviewRecords(saved,"due",now+DAY);
    assert.equal(nextDay.length,1,id);
    const alt=reviewBatch(nextDay)[0];
    assert.notEqual(alt.exercise.id,id);
    assert.equal(alt.reviewOf,id);
    const second=record(alt.exercise.id,"independent",now+DAY,id);
    assert.ok(stateFor(id,[...saved,second],now+DAY).retained,id);
    const newAltOnly=record(alt.exercise.id,"independent",now,id);
    assert.ok(!state(id,[old,newAltOnly]).retained,id);
    assert.equal(state(id,[old,newAltOnly]).dueAt,now+DAY,id);
    assert.equal(state(alt.exercise.id,[old,newAltOnly]).label,"未回答",id);
    assert.equal(state(id,[old,record(id,"independent",before+1)]).due,true,id);
  }
});

test("the same revision in a lesson, chapter, or another assessed example is requested only once",()=>{
  for(const {target:id,alsoChanged=[],alreadyAsked=[],formerlyAsked=[]} of assessmentRevisions){
    const old=legacy(id,"independent",before);
    const copies=alsoChanged.map((other,i)=>legacy(other,"independent",before+i+1));
    const items=restore([old,...copies]);
    assert.equal(reviewRecords(items,"all",now).length,items.length);
    assert.deepEqual(rows(items).map(r=>r.exercise.id),[id],id);
    assert.equal(rows([...items,record(id)]).length,0,id);
    for(const other of alsoChanged){
      const alt=legacy(other);
      assert.equal(state(id,[old,alt]).revision,"pending",other);
      assert.equal(state(other,[alt]).dueAt,now+DAY,other);
      for(const outcome of ["seen","assisted","retry"]){
        const missed=record(other,outcome);
        const due=rows([...items,missed]);
        assert.deepEqual(due.map(r=>r.exercise.id),[other],other);
        assert.ok(due[0].state.needsHelp);
        assert.notEqual(state(id,[old,missed]).revision,"covered");
      }
      const verified=record(other);
      assert.equal(rows([...items,verified]).length,0,other);
      assert.equal(state(id,[old,verified]).revision,"covered",other);
      assert.equal(state(id,[old,verified]).retained,false,other);
      assert.deepEqual(historyFor(id,[old,verified]),[old]);
    }
    for(const other of alreadyAsked){
      for(const attempt of [legacy(other),record(other)]){
        assert.ok(validAttempt(attempt),other);
        assert.equal(state(id,[old,attempt]).revision,"covered",other);
        assert.equal(state(id,[old,{...attempt,outcome:"assisted"}]).revision,"pending",other);
      }
    }
    for(const other of formerlyAsked){
      assert.equal(state(id,[old,legacy(other)]).revision,"covered",other);
      assert.equal(state(id,[old,record(other)]).revision,"pending",other);
      const paired=legacy(other,"independent",now,id);
      assert.ok(validAttempt(paired),other);
      const result=state(id,restore([old,paired]));
      assert.equal(result.revision,"covered",other);
      assert.ok(!result.due&&!result.needsHelp&&!result.retained);
      assert.equal(state(id,[old,{...paired,outcome:"assisted"}]).needsHelp,true,other);
      assert.equal(state(id,[old,record(other,"independent",now,id)]).needsHelp,true,other);
    }
  }
});

test("new labels, unrelated records, repeated guided attempts and stamps cannot turn into independent credit",()=>{
  const id="m1-quadratics-check-m1-completing-square-integer-completion-1-v1";
  const alt=pairedReviews.get(id),calc="m1-quadratics-check-m1-completing-square-integer-completion-2-v1";
  const first=legacy(id,"independent",before),other=record(calc);
  assert.notEqual(alt.id,calc);
  assert.equal(state(id,[first,other]).revision,"pending");
  const invalidPair={...other,reviewOf:id};
  assert.ok(validAttempt(invalidPair));
  assert.ok(state(id,restore([first,invalidPair])).needsHelp);
  const preview=record(id,"seen"),done={...preview,outcome:"independent"};
  assert.deepEqual(mergeAttempts([done],[preview]),[done]);
  assert.deepEqual(mergeAttempts([preview],[done]),[done]);
  const earlier={...done};
  delete earlier.edition;
  assert.deepEqual(mergeAttempts([done],[earlier]),[done]);
  assert.deepEqual(mergeAttempts([earlier],[done]),[done]);
  for(const edition of [null,"2",1,0,-1,3,2.5]){
    assert.throws(()=>parseBackup(backupJSON([{...done,edition}])));
  }
  assert.equal(validAttempt({...other,edition:2}),false);
  assert.deepEqual(reviewRecords([],"due",now),[]);
  const longest=assessmentRevisions.map(({target})=>target).sort((a,b)=>b.length-a.length)[0];
  const many=Array.from({length:MAX_ATTEMPTS},(_,i)=>({...record(longest),at:before+i}));
  assert.ok(Buffer.byteLength(backupJSON(many))<=MAX_BACKUP_BYTES);
  assert.equal(rows(restore(many)).length,0);
});
