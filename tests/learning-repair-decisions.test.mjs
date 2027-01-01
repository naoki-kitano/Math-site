import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {loadContent} from "../scripts/content-module.mjs";

const {exercises,questionBank,exerciseById,pairedReviews,warmupReviews}=await loadContent("lessons");
const {reviewDecision,reviewGroupsByFamily}=await loadContent("review-decisions");
const {assessmentRevisions}=await loadContent("assessment-revisions");
const {legacyReviewFormats}=await loadContent("legacy-review-formats");
const {focusedRepairById,localRepairFor}=await loadContent("local-repair");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {sameReviewSkill,knownReviewOf,reviewPromptKey}=await loadContent("foundation-links");
const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
const {makeAttempt,reviewAlternateFor,reviewCandidatesFor,reviewBatch,stateFor,reviewRecords,parseBackup,backupJSON,validAttempt,
  MAX_ATTEMPTS,MAX_BACKUP_BYTES,DAY}=await loadContent("../lib/progress");
const {repairKey,questionStatement,repairPages}=await loadContent("../lib/repair-reading");
const {returnToQuestion}=await loadContent("../lib/return-to-question");
const now=Date.now();
const row=(exercise,i=0)=>({exercise,last:{id:"a"+i,exerciseId:exercise.id,at:now-DAY*3+i,
  method:exercise.kind==="paper"?"self":"auto",outcome:"independent"}});
const stems=exercises.map(row);
const indexed=new Map(exercises.map(q=>[q.id,q]));
const key=q=>[q.lesson,q.kind,q.family].join(":");
const math=(value,id)=>{
  assert.equal((value.match(/\$/g)??[]).length%2,0,id);
  assert.doesNotMatch(value,/零|\\binom\b/,id);
  for(const [,tex] of value.matchAll(/\$([^$]+)\$/g))katex.renderToString(tex,{throwOnError:true});
};

test("restore v1 mixed-format attempts without assigning them again or granting credit",()=>{
  const attempts=[];
  for(const [original,others] of legacyReviewFormats){
    const source=exerciseById[original];
    assert.equal(new Set(others).size,others.length);
    for(const id of others){
      const q=exerciseById[id];
      assert.equal(q.lesson,source.lesson);
      assert.equal(q.family,source.family);
      assert.notEqual(q.kind,source.kind);
      assert.ok(!q.pairedReviewOf&&!source.pairedReviewOf);
      assert.ok(!reviewCandidatesFor(original).includes(q));
      assert.equal(knownReviewOf(original,q,questionBank),undefined);
      const first=row(source).last;
      const event={...row(q).last,id:"v1-"+attempts.length,at:now-DAY,reviewOf:original};
      attempts.push(event);
      assert.ok(validAttempt(event));
      assert.ok(!validAttempt({...event,method:event.method==="self"?"auto":"self"}));
      const saved=parseBackup(backupJSON([first,event]));
      assert.deepEqual(saved,[first,event]);
      const due=reviewRecords(saved,"due",now);
      assert.deepEqual(due.map(r=>r.exercise.id),[original]);
      assert.equal(due[0].state.needsHelp,true);
      assert.equal(due[0].state.retained,false);
      assert.deepEqual(reviewBatch(due),[{exercise:source}]);
    }
  }
  assert.equal(legacyReviewFormats.size,133);
  assert.equal(attempts.length,225);
  assert.deepEqual(parseBackup(backupJSON(attempts)).sort((a,b)=>a.id.localeCompare(b.id)),
    attempts.sort((a,b)=>a.id.localeCompare(b.id)));
});

test("keep unrelated mixed-format records invalid, even in the same family",()=>{
  const sample={...row(exerciseById["r-review-cancel-v1"]).last,reviewOf:"r-guide-factor-v1"};
  assert.ok(validAttempt(sample));
  const unrelated={...sample,exerciseId:"r-practice-2-v1"};
  assert.equal(exerciseById[unrelated.exerciseId].family,exerciseById[unrelated.reviewOf].family);
  for(const bad of [unrelated,{...sample,method:"auto"},{...sample,reviewOf:"r-guide-domain-v1"},
    {...sample,reviewOf:"missing"},{...sample,at:0}]){
    assert.equal(validAttempt(bad),false);
    assert.throws(()=>parseBackup(backupJSON([sample,{...bad,id:"bad"}])),/invalid backup/);
  }
});

test("separate every member of a split family and reject accidental cross-credit",()=>{
  const seen=new Set();
  for(const family of reviewGroupsByFamily){
    const groups=Object.entries(family),ids=Object.values(family).flat();
    const first=exerciseById[ids[0]];
    assert.ok(groups.length>1);
    for(const [label,group] of groups){
      assert.ok(group.length&&label.trim()&&!label.startsWith("DRAFT"),label);
      for(const id of group){
        assert.ok(indexed.has(id)&&!seen.has(id),id);
        seen.add(id);
        assert.equal(key(indexed.get(id)),key(first),id);
        assert.equal(reviewDecision(id).label,label,id);
        for(const alt of ids)if(!group.includes(alt)){
          assert.equal(sameReviewSkill(indexed.get(id),indexed.get(alt)),false,id);
        }
      }
    }
    // Historical records remain readable, even though this combination is
    // no longer regarded as evidence of having solved the same problem type.
    const next=indexed.get(groups[1][1][0]);
    const {last}=row(first);
    const saved=parseBackup(backupJSON([last,{...last,id:"second",exerciseId:next.id,reviewOf:first.id,at:now}]));
    assert.equal(saved.length,2);
    assert.equal(saved[1].outcome,"independent");
    assert.equal(stateFor(first.id,saved).retained,false,first.id);
    const proof=assessmentRevisions.some(r=>r.target===first.id&&r.formerlyAsked?.includes(next.id));
    const status=stateFor(first.id,saved);
    assert.equal(status.needsHelp,!proof,first.id);
    if(proof)assert.equal(status.revision,"covered",first.id);
  }
  for(const q of exercises){
    assert.equal(seen.has(q.id),!!reviewDecision(q.id),q.id);
  }
  const splitKeys=new Set([...seen].map(id=>key(indexed.get(id))));
  for(const q of exercises)if(splitKeys.has(key(q))&&!warmupRepairs.has(q.id))assert.ok(seen.has(q.id),q.id);
});

test("two originals with dedicated reviews need an explicit reason to share credit",()=>{
  const paired=exercises.filter(q=>pairedReviews.has(q.id));
  for(const group of Map.groupBy(paired,key).values()){
    for(const target of group)for(const candidate of group){
      if(target===candidate)continue;
      const decision=reviewDecision(target.id);
      const expected=decision&&decision===reviewDecision(candidate.id)?target.id:undefined;
      assert.equal(knownReviewOf(target.id,candidate,group),expected,candidate.id+" → "+target.id);
    }
  }
});

test("the next question keeps the same decision when the mathematical setup changes",()=>{
 const warm="ma-plane-geometry-check-ready-2-v1";
 assert.equal(reviewAlternateFor(warm).id,"ma-plane-geometry-check-ma-figure-angles-crossing-angles-7-v1");
 const tests=[
  ["ma-figure-angles-crossing-angles",3,"対頂角か、隣り合う角か"],
  ["ma-figure-angles-parallel-condition",7,"一例"],
  ["ma-parallel-ratios-part-whole",2,"二通り"],
  ["ma-cyclic-quadrilateral-cyclic-judgment",3,"この二角の和"],
  ["ma-circle-tangent-equal-tangents",3,"OQ="],
  ["ma-circle-tangent-equal-tangents",2,"PT+PU="],
  ["ma-repeated-trials-binomial-condition",2,"各袋から独立"],
  ["ma-repeated-trials-binomial-condition",3,"最初の玉は"],
 ];
 for(const [key,n,cue] of tests){
  for(const prefix of ["",key.startsWith("ma-repeated")?"ma-probability-check-":"ma-plane-geometry-check-"]){
   const id=prefix+key+"-"+n+"-v1",target=exerciseById[id];
   assert.ok(target.prompt.includes(cue),id);
   const question=reviewAlternateFor(id);
   assert.ok(question.prompt.includes(cue)&&question.id!==id,id+" → "+question.id);
  }
 }
});
test("a counterexample to convergence is checked with a counterexample, not a squeeze calculation",()=>{
  const source=exerciseById["m3-sequence-squeeze-8-v1"];
  const alt=reviewAlternateFor(source.id);
  assert.equal(alt.pairedReviewOf,source.id);
  assert.match(alt.prompt,/6<a_n<10/);
  assert.match(alt.steps.map(s=>s.text).join(""),/8\+\(-1\)\^n.*交互.*必ず収束するとはいえません/);
  for(const n of [4,10,12]){
    const computation=exerciseById[`m3-sequence-squeeze-${n}-v1`];
    assert.ok(!sameReviewSkill(source,computation));
    assert.notEqual(reviewAlternateFor(computation.id).id,source.id);
  }
});

test("the chain rule revisits the same domain condition and the same kind of outer operation",()=>{
  const chain=(id,fn=false)=>"m3-chain-rule-"+(fn?"functions-":"")+id+"-v1";
  const root=chain("practice-3"),log=chain("practice-9",true);
  const chapter=stage=>`m3-derivatives-check-${stage}-m3-chain-rule-functions-v1`;
  for(const [id,alt] of [
    [root,chain("review-3")],[chain("review-3"),root],
    [chain("practice-7"),chain("review-4")],
    [chain("practice-4"),chain("practice-10")],
    [chain("practice-6",true),chain("review-3",true)],
    [chain("guided-2",true),chain("review-4",true)],
    [chain("guided-1",true),chain("review-2",true)],
  ])assert.equal(reviewAlternateFor(id).id,alt,id);
  assert.equal(sameReviewSkill(exerciseById[root],exerciseById[chain("review-1")]),false);
  assert.equal(sameReviewSkill(exerciseById[log],exerciseById[chain("review-1",true)]),false);
  for(const [id,part] of [
   [chain("practice-6"),"2x^2+3"],[chain("practice-9"),"3x^2"],
   [chain("practice-3",true),"\\cos(3x+1)\\ne0"],[chain("practice-5",true),"x<\\frac{5}{2}"],
   [chain("practice-8",true),"\\log3"],[log,"x\\ne-2"],[chain("practice-10",true),"-\\sin x"],
   [chapter("practice"),"x^2+4"],[chapter("review"),"1-3x"]
  ]){
    const q=reviewAlternateFor(id);
    assert.equal(q.pairedReviewOf,id);
    assert.ok(q.steps.some(s=>s.text.includes(part)),id);
  }
  // Historical different-operation attempts remain readable, but cannot clear this review.
  for(const [id,other] of [[root,chain("review-1")],[log,chain("review-1",true)],[chapter("practice"),chapter("review")]]){
    const first=row(exerciseById[id]).last;
    const later={...first,id:"b",exerciseId:other,reviewOf:id,at:first.at+DAY};
    const saved=parseBackup(backupJSON([first,later]));
    assert.equal(saved.length,2);
    assert.equal(stateFor(id,saved).retained,false,id);
  }
});

test("a derivative retry keeps the operation and any restriction that decides where it applies",()=>{
  const q=code=>exerciseById["m3-"+code+"-v1"];
  for(const [code,other] of [
    ["second-derivative-guided-2","second-derivative-practice-5"],
    ["second-derivative-review-2","second-derivative-review-1"],
    ["power-derivatives-practice-6","power-derivatives-practice-4"],
    ["exponential-log-derivatives-practice-3","exponential-log-derivatives-practice-1"],
    ["product-derivative-review-3","product-derivative-guided-1"],
    ["quotient-derivative-review-3","quotient-derivative-practice-5"],
    ["choose-derivative-practice-7","choose-derivative-practice-9"],
  ])assert.equal(sameReviewSkill(q(code),q(other)),false,code);
  for(const [code,term] of [
    ["product-derivative-practice-9","抜けています"],
    ["second-derivative-guided-2","(x-1)e^x"],
    ["quotient-derivative-guided-2","\\sin x\\ne0"],
    ["simplify-before-derivative-practice-2","x>0"],
    ["choose-derivative-practice-1","2x+1>0"],
    ["choose-derivative-practice-4","x>1"],
    ["choose-derivative-practice-5","v^2-x^2"],
    ["choose-derivative-review-3","x<4"],
  ]){
    const id=q(code).id,alt=reviewAlternateFor(id);
    assert.equal(alt.pairedReviewOf,id,id);
    assert.ok(alt.steps.some(s=>s.text.includes(term)),id);
  }
  for(const code of ["second-derivative-practice-5","second-derivative-review-2"]){
    const id=q(code).id;
    assert.match(localRepairFor(q(code)).title,/内側/);
    assert.ok(reviewCandidatesFor(id).every(a=>a.prompt.includes("2x")),id);
  }
});

test("a zero initial value, a missing point and a stop without a turn survive the retry",()=>{
  const id=slug=>"m3-"+slug+"-v1";
  for(const [slug,old,term] of [
    ["domain-range-16","domain-range-6","1<y\\le5"],
    ["geometric-sequence-limit-10","geometric-sequence-limit-6","-3\\cdot0"],
    ["geometric-series-8","geometric-series-12","S_n=0"],
    ["recurrence-limit-4","recurrence-limit-12","交互"],
    ["recurrence-limit-8","recurrence-limit-6","3-2^{n-1}"],
    ["limit-and-value-6","limit-and-value-12","f(2)"],
    ["limits-at-infinity-8","limits-at-infinity-10","t=-x"],
    ["mean-value-theorem-practice-6","mean-value-theorem-review-1","\\pm"],
    ["velocity-acceleration-practice-4","velocity-acceleration-review-2","どちらも $v<0$"],
  ]){
    const source=id(slug),other=id(old),alt=reviewAlternateFor(source);
    assert.equal(alt.pairedReviewOf,source);
    assert.ok(alt.steps.some(s=>s.text.includes(term)),source);
    assert.ok(!reviewCandidatesFor(source).some(q=>q.id===other),source);
    assert.ok(!reviewCandidatesFor(other).some(q=>q.id===source),other);
    assert.equal(sameReviewSkill(exerciseById[source],exerciseById[other]),false,source);
  }
  for(const [a,b] of [
    ["recurrence-limit-6","recurrence-limit-12"],
    ["unknown-contact-practice-4","unknown-contact-review-2"],
  ]){
    assert.deepEqual(reviewCandidatesFor(id(a)).map(q=>q.id),[id(b)]);
    assert.deepEqual(reviewCandidatesFor(id(b)).map(q=>q.id),[id(a)]);
  }
  const turn=id("velocity-acceleration-review-2");
  assert.equal(reviewAlternateFor(id("velocity-acceleration-ready-2")).id,turn);
  const retry=reviewAlternateFor(turn);
  assert.equal(retry.pairedReviewOf,turn);
  assert.ok(retry.steps[0].text.includes("4<t<6"));
  assert.doesNotMatch(exerciseById[id("geometric-series-8")].steps[0].text,/公比/);
});

test("line and plane reviews carry their own edges and preserve the geometric reason",()=>{
  for(const unit of ["","ma-space-construction-check-"]){
    const id=n=>unit+"ma-space-lines-planes-line-plane-"+n+"-v1";
    const allowed=unit
      ? {1:["DH"],3:["FG"],5:["AD"],6:["AH"],7:["BF"],8:["BC"]}
      : {1:["CG","DH"],2:["DH"],3:["GH"],4:["EF"],5:["AD"],6:["BG"],7:["CG"],8:["BC"]};
    for(const [n,expected] of Object.entries(allowed)){
      const edges=reviewCandidatesFor(id(n)).map(q=>{
        const task=q.steps.find(s=>s.drawing?.kind==="box")?.drawing.task;
        assert.equal(task?.kind,"line-plane",q.id);
        assert.equal(task.face,"ABCD");
        assert.ok(q.prompt.includes("$"+task.edge+"$"),q.id);
        if(n==="6")assert.match(q.answer,/鋭角/);
        return task.edge;
      });
      assert.deepEqual(edges.sort(),expected,id(n));
    }
    for(const n of [1,3,5,6])assert.equal(sameReviewSkill(exerciseById[id(n)],exerciseById[id(n===1?5:1)]),false);
  }
});

test("root reviews distinguish the included boundary, negative radicands and the nonnegative root",()=>{
  const suffix="m1-square-roots-real-domain";
  for(const [key,tex] of [
    [suffix+"-1","7-7"],[suffix+"-2","-16"],[suffix+"-3","81"],
    ["m1-number-expression-check-practice-"+suffix,"-25"],
    ["m1-number-expression-check-review-"+suffix,"121"],
  ]){
    const id=key+"-v1",q=reviewAlternateFor(id);
    assert.equal(q.pairedReviewOf,id);
    assert.ok(q.prompt.includes("\\sqrt{"+tex+"}"),id);
    if(tex.startsWith("-"))assert.match(q.steps.at(-1).text,/定義されません/);
    else assert.ok(q.answer.includes(tex==="7-7"?"$0$":"$"+Math.sqrt(Number(tex))+"$"));
  }
});

test("negative exponents need reciprocals and a graph request keeps the act of drawing",()=>{
  for(const [first,other] of [
    ["exponent-laws-practice-base-rewrite-3","exponent-laws-review-base-rewrite-6"],
    ["chapter-five-check-base-rewrite-basic","chapter-five-check-base-rewrite-retry"],
    ["chapter-five-check-rational-power-basic","chapter-five-check-rational-power-retry"],
  ]){
    const id=first+"-v1",alt=reviewAlternateFor(id);
    assert.equal(sameReviewSkill(exerciseById[id],exerciseById[other+"-v1"]),false,id);
    assert.equal(alt.pairedReviewOf,id,id);
    assert.match(alt.prompt,/\^\{-/);
    assert.match(alt.steps[0].text,/\\frac/);
    assert.match(localRepairFor(alt).text,/逆数/);
  }
  for(const prefix of ["chapter-five-check-exp-shift-","exponential-graph-"]){
    const originals=exercises.filter(q=>q.id.startsWith(prefix)&&q.prompt.includes("漸近線")&&
      (q.family==="exp-shift"||q.family==="exp-range-shift")&&q.stage!=="ready");
    assert.ok(originals.length>=2);
    for(const q of originals)for(const r of reviewCandidatesFor(q.id)){
      assert.equal(q.prompt.includes("概形"),r.prompt.includes("概形"),q.id);
      assert.equal(q.prompt.includes("定義域"),r.prompt.includes("定義域"),q.id);
      assert.equal(q.prompt.includes("値域"),r.prompt.includes("値域"),q.id);
    }
  }
});

test("review preserves the shift, interior candidates, ties, contacts and the height above or below the axis",()=>{
  const shift=q=>q.prompt.includes("概形")
    ? (q.prompt.includes("(x")?"horizontal":"vertical"):"boundary";
  const ties=q=>/\$x=[-0-9]+,/.test(q.answer);
  const contact=q=>q.answer.startsWith("$2$");
  const interval=q=>q.id.match(/-(ready|guided)-|practice-closed-interval-extrema-6-v1$/)?"ends":"interior";
  const height=q=>{
    const {first,interval}=q.steps.find(s=>s.drawing?.kind==="gap").drawing.task;
    const [a,b,c]=first;
    if(!interval)return ["intersections",-Math.sign(a)];
    const x=(interval[0]+3*interval[1])/4;
    return [a||b?"integral":"rectangle",Math.sign((a*x+b)*x+c)];
  };
  const seen=new Set();
  for(const q of exercises){
    let check;
    if((q.family==="log-range-shift"&&q.stage!=="ready")||q.family==="log-shift"){
      check=p=>[shift(p),p.prompt.includes("値域"),p.prompt.includes("定義域")];
    }else if(q.family==="axis-one-sign")check=height;
    else if(q.family==="equation-root-count")check=contact;
    else if(q.family==="closed-interval-extrema")check=p=>[ties(p),q.lesson==="closed-interval-extrema"?interval(p):null];
    if(!check)continue;
    seen.add(q.id);
    for(const r of reviewCandidatesFor(q.id))assert.deepEqual(check(r),check(q),q.id+" → "+r.id);
  }
  assert.equal(seen.size,39);
});

test("parameter elimination keeps the converse, reversed bounds and both ends in the next question",async()=>{
  const {onParabola}=await loadContent("parametric-constructions");
  const group=exercises.filter(q=>q.id.startsWith("mc-parametric-elimination-")&&!q.id.includes("-prep-")||
    q.lesson==="mc-curves-check"&&q.family.startsWith("mc-parametric-elimination-"));
  const decision=q=>q.prompt.includes("理由も")?"converse":q.prompt.includes("両端")?"endpoints":
    q.prompt.includes("-t$")?"decreasing":"ordinary";
  assert.equal(group.length,30);
  for(const q of group){
    for(const r of reviewCandidatesFor(q.id))assert.equal(decision(q),decision(r),q.id);
    if(decision(q)==="decreasing"){
      assert.ok(diagnosticChecksFor(q).some(c=>c.id==="inequality-linear"),q.id);
      assert.ok(q.answer.includes(q.prompt.includes("5-t")?"y<5":"y<4"),q.id);
    }
  }
  const two=group.filter(q=>decision(q)==="endpoints");
  assert.equal(two.length,2);
  for(const q of two){
    const {task}=q.steps.at(-1).drawing;
    const {low,high,includeLow}=task;
    assert.equal(task.mode,"bounded");
    const [inside,outside]=includeLow?[low,high]:[high,low];
    const point=t=>"("+onParabola(task,t).join(",")+")";
    assert.ok(q.answer.includes(point(inside)+"$ は含み"),q.id);
    assert.match(q.answer.split(point(outside))[1],/^\$ は含(?:まず|みません)/,q.id);
    assert.equal(reviewCandidatesFor(q.id).length,1,q.id);
    assert.notEqual(reviewCandidatesFor(q.id)[0].steps.at(-1).drawing.task.includeLow,includeLow);
  }
});

test("all originals, including reviews, have a distinct compatible next-day problem",()=>{
  assert.equal(exercises.length,11123);
  assert.equal(questionBank.length,exercises.length+pairedReviews.size);
  assert.equal(pairedReviews.size-warmupReviews.size,644);
  for(const {exercise:q,last:prior} of stems){
    const last={...makeAttempt(q,"independent",{id:prior.id}),at:prior.at};
    const alt=reviewAlternateFor(q.id);
    assert.ok(alt,q.id);
    assert.equal(key(alt),key(q),q.id);
    assert.notEqual(reviewPromptKey(q),reviewPromptKey(alt),q.id);
    assert.ok(sameReviewSkill(q,alt),q.id);
    if(alt.stage==="guided")assert.ok(reviewDecision(q.id),q.id);
    assert.equal(knownReviewOf(q.id,alt,[q,alt]),q.id);
    const second={...makeAttempt(alt,"independent",{id:"b",reviewOf:q.id}),at:last.at+DAY};
    assert.ok(validAttempt(second),q.id);
    assert.ok(stateFor(q.id,[last,second]).retained,q.id);
    assert.equal(stateFor(alt.id,[last,second]).label,"未回答",q.id);
    for(const outcome of ["retry","assisted","seen"]){
      const state=stateFor(q.id,[last,{...second,outcome}]);
      assert.ok(state.needsHelp&&!state.retained,q.id);
    }
    assert.ok(!stateFor(q.id,[last,{...second,at:second.at-1}]).retained,q.id);
    if(!pairedReviews.has(q.id))continue;
    assert.equal(alt.pairedReviewOf,q.id);
    assert.ok(!indexed.has(alt.id)&&!reviewAlternateFor(alt.id));
    assert.equal(validAttempt({...second,reviewOf:undefined}),false,q.id);
    assert.equal(validAttempt({...second,reviewOf:alt.id}),false,q.id);
    assert.equal(validAttempt({...last,reviewOf:alt.id}),false,q.id);
    const url=new URL(returnToQuestion(alt,q.id),"https://math.example");
    assert.equal(url.searchParams.get("exercise"),alt.id);
    assert.equal(url.searchParams.get("reviewOf"),q.id);
    assert.equal(url.searchParams.get("afterHelp"),"1");
    if(warmupReviews.has(q.id))continue;
    const checks=e=>diagnosticChecksFor(e).map(c=>c.id);
    assert.deepEqual(checks(alt),checks(q),q.id);
    const repair=localRepairFor(alt,[q]);
    assert.ok(repairPages(repair,false).length,alt.id);
    assert.notEqual(repairKey(questionStatement(alt)),repairKey(repair.check),alt.id);
    assert.notEqual(repairKey(questionStatement(q)),repairKey(repair.check),alt.id);
    assert.ok(alt.answerInSteps&&alt.steps.length&&alt.hints[0]&&alt.answer,alt.id);
    // A drawing with its own explanation can be the first step. Do not
    // require an extra line of generic guidance above that explanation.
    // A definite integral can end with a displayed evaluation alone.
    assert.ok(alt.steps.every((s,i)=>typeof s.title==="string"&&!s.title.includes("$")&&
      (s.title.trim()||(i===0&&s.drawing?.kind))&&
      (s.text?.trim()|| (i>0&&alt.steps[0].drawing?.kind==="gap"&&s.tex?.trim()))),alt.id);
    if(alt.kind==="number")assert.equal(alt.answer,"$"+alt.correct+"$",alt.id);
    if(alt.kind==="choice"){
      assert.ok(alt.options.length>=2);
      assert.equal(new Set(alt.options).size,alt.options.length);
      assert.equal(alt.answer,alt.options[alt.correct],alt.id);
    }
    for(const field of [alt.prompt,alt.answer,...alt.options??[],...alt.hints,...alt.steps.map(s=>s.text)])math(field,alt.id);
  }
});

test("short local explanations are attached to the intended questions, without displacing warm-ups",()=>{
  for(const [id,reminder] of focusedRepairById){
    const q=indexed.get(id);
    assert.ok(q&&!warmupRepairs.has(id),id);
    assert.ok(reminder.title&&!reminder.title.includes("$")&&reminder.text,id);
    math(reminder.text,id);
    const direct=localRepairFor(q);
    assert.equal(direct.text,reminder.text,id);
    assert.equal(direct.check,"",id);
    if(pairedReviews.has(id))assert.deepEqual(localRepairFor(pairedReviews.get(id),[q]),direct,id);
  }
});

test("the next five reviews never reuse a stem or give credit to a second record",()=>{
  const checkBatch=rows=>{
    const batch=reviewBatch(rows);
    const prompts=batch.map(item=>reviewPromptKey(item.exercise));
    assert.equal(new Set(prompts).size,prompts.length);
    const ids=batch.map(item=>item.reviewOf??item.exercise.id);
    assert.equal(new Set(ids).size,ids.length);
    assert.ok(batch.length<=5);
    assert.deepEqual(ids,rows.map(r=>r.exercise.id).filter(id=>ids.includes(id)));
    for(const {exercise:q,reviewOf} of batch){
      if(reviewOf)assert.ok(sameReviewSkill(indexed.get(reviewOf),q),reviewOf);
    }
    return batch;
  };
  // These two different records previously both selected r-review-cancel-v1.
  const collision=["r-practice-2-v1","r-practice-3-v1"].map(id=>row(indexed.get(id)));
  assert.equal(reviewAlternateFor(collision[0].exercise.id).id,reviewAlternateFor(collision[1].exercise.id).id);
  assert.equal(checkBatch(collision).length,2);
  const a=collision[0],only=reviewAlternateFor(a.exercise.id),b=row(only,1);
  b.last.outcome="retry";
  const mixed=checkBatch([a,b]);
  assert.equal(mixed.length,2);
  assert.equal(mixed[1].exercise.id,b.exercise.id);
  assert.equal(mixed[1].reviewOf,undefined);
  const original=pairedReviews.keys().next().value;
  const independent=row(indexed.get(original));
  const alt=pairedReviews.get(original);
  for(const outcome of ["seen","retry","assisted","independent"]){
    const last={...independent.last,exerciseId:alt.id,reviewOf:original,outcome};
    assert.equal(reviewBatch([{...independent,last}])[0].exercise.id,original);
  }
  for(let i=0;i<stems.length;i++){
    const page=stems.slice(i,i+5);
    const batch=checkBatch(page);
    const distinct=new Set(page.map(r=>reviewPromptKey(r.exercise)));
    assert.ok(batch.length>=distinct.size,"missing eligible item "+i);
  }
});

test("an integral in a worked solution does not answer another item in the same review",()=>{
  const chapter="integral-applications-check";
  const application=(lesson,key)=>{
    const stage={g:"guided",p:"practice",r:"review"}[key[0]];
    const item=exerciseById["m3-"+lesson+"-"+stage+"-"+key.slice(1)+"-v1"];
    assert.ok(item,lesson+" "+key);
    return item;
  };
  const normal="g1:g2 p1:p2 p3:p4 p5:p6 r1:r2";
  const pairs={
    "signed-area":"p5:p6",
    "between-curves":normal,
    "area-splitting":normal,
    "horizontal-area":normal,
    "cross-section-volume":"g1:g2 p3:p4 r1:r2",
    "disk-volume":normal,
    "washer-volume":normal+" r3:r4",
    "rotation-direction":"g1:g2 p1:p2 p3:p4 r1:r2 r3:r4",
    "graph-length":"p3:p4 p5:p6",
    "parametric-length":"g1:g2 p1:p2 p5:p6",
    "parametric-area":"p3:p4 p5:r2",
    [chapter]:"p3:p4 p7:p8 p11:p12 r3:r4 r5:r6 r7:r8 r9:r10 r11:r12 r13:r26 r25:r14 r15:r27 r28:r16",
  };
  let count=0;
  for(const [lesson,list] of Object.entries(pairs))for(const pair of list.split(" ")){
    const [setup,value]=pair.split(":").map(key=>application(lesson,key));
    assert.equal(value.sameCalculation,setup.prompt,value.id);
    assert.equal(reviewPromptKey(value),reviewPromptKey(setup));
    assert.equal(sameReviewSkill(value,setup),false,value.id);
    for(const [a,b] of [[setup,value],[value,setup]]){
      const rows=[a,b].map((item,i)=>({exercise:item,last:{...row(item,i).last,outcome:"retry"}}));
      assert.deepEqual(reviewBatch(rows).map(item=>item.exercise.id),[a.id]);
      const earlier=rows.map(item=>item.last);
      const done={...row(a).last,at:now,id:"new"};
      assert.deepEqual(reviewRecords([...earlier,done],"due",now).map(item=>item.exercise.id),[b.id]);
    }
    count++;
  }
  assert.equal(count,54);
  // In particular the calculation and setup for the same annulus are
  // separated by ten other records. Do not rely on adjacency.
  for(const order of [["p14","p25"],["p25","p14"]]){
    const rows=order.map((key,i)=>row(application(chapter,key),i));
    const next=reviewBatch(rows);
    assert.equal(next.length,2);
    assert.notEqual(reviewPromptKey(next[0].exercise),reviewPromptKey(next[1].exercise));
    assert.deepEqual(next.map(item=>item.reviewOf??item.exercise.id),rows.map(item=>item.exercise.id));
  }
  // An extra decision, a different axis or an interval replaced in a
  // chapter may produce the same number without giving away the other task.
  for(const [lesson,first,last] of [
    ["signed-area","g1","g2"],["signed-area","p1","r2"],["signed-area","p3","p4"],
    ["displacement-distance","p3","p4"],["parametric-length","r1","r2"],
    ["graph-length","g1","g2"],[chapter,"p5","p6"],[chapter,"p14","p25"],
    [chapter,"p21","r22"],[chapter,"p23","p24"],
  ]){
    const a=application(lesson,first),b=application(lesson,last);
    assert.notEqual(reviewPromptKey(a),reviewPromptKey(b),a.id+" "+b.id);
  }
});

test("large supported v1 exports and legacy indented backups round-trip without dropping attribution",()=>{
  const pairs=exercises.map(q=>[q.id,reviewAlternateFor(q.id).id]);
  const longest=pairs.reduce((p,q)=>p.join("").length>q.join("").length?p:q);
  const companions=Array.from(pairedReviews,([id,q])=>[id,q.id]);
  const bank=Array.from({length:MAX_ATTEMPTS},(_,i)=>{
    const [id,next]=companions[i]??longest;
    return {id:String(i).padStart(36,"0"),exerciseId:next,reviewOf:id,at:now-MAX_ATTEMPTS+i,
      method:indexed.get(id).kind==="paper"?"self":"auto",outcome:"independent"};
  });
  const old=JSON.stringify({version:1,attempts:bank},null,2);
  const compact=backupJSON(bank);
  assert.ok(old.length>5_000_000&&old.length<=MAX_BACKUP_BYTES);
  assert.ok(compact.length<old.length&&compact.length<=MAX_BACKUP_BYTES);
  assert.equal(parseBackup(old).length,bank.length);
  const restored=parseBackup(compact);
  assert.deepEqual(restored,bank);
  const records=reviewRecords(restored,"all",now);
  assert.equal(records.length,new Set(bank.map(item=>item.reviewOf)).size);
  assert.throws(()=>parseBackup(backupJSON([...bank,bank[0]])));
});
test("a worked reminder and its retry use the same operation without supplying the original result",()=>{
  const cases=[
    ["quadratic-equations-4-v1","quadratic-equations-5-v1",/和.*積.*因数/,/虚数|\\pm5i/],
    ["quadratic-equations-8-v1","quadratic-equations-4-v1",/重解/,/x=2\$/],
    ["root-relations-8-v1","root-relations-4-v1",/和.*積/,/二乗の和/],
    ["equation-from-roots-7-v1","equation-from-roots-4-v1",/重解/,/\(x-3\)/],
    ["higher-equations-11-v1","higher-equations-7-v1",/複素数/,/x\^2=-4/],
    ["m3-integral-symmetry-ready-2-v1","m3-integral-symmetry-practice-1-v1",/奇関数/,/\$x\$ は奇関数|int_\{-1\}\^1/],
  ];
  for(const [id,different,must,avoid] of cases){
    const q=indexed.get(id);
    const alt=reviewAlternateFor(id);
    assert.ok(alt&&sameReviewSkill(q,alt),id);
    assert.equal(sameReviewSkill(q,indexed.get(different)),false,id);
    const aid=localRepairFor(q);
    assert.match(aid.text,must,id);
    assert.doesNotMatch(JSON.stringify(aid),avoid,id);
    assert.deepEqual(localRepairFor(alt),aid,id);
  }
  for(const n of [12,21]){
    const q=indexed.get(`chapter-two-check-${n}-v1`);
    const aid=localRepairFor(q);
    assert.ok(aid.check&&aid.answer,q.id);
    assert.deepEqual(localRepairFor(reviewAlternateFor(q.id)),aid);
  }
});

test("a chapter retry retains what changed, even within one calculation skill",()=>{
  for(const [slot,cue,why,answer] of [
    ["algebra-check-guided-2",/\(-x\)\^2.*-x\^2/,/負号/,/36.*-36/],
    ["functions-check-guided-1",/原点から.*向きと距離/,/左.*上/,/右.*3.*下.*5/],
    ["data-check-guided-1",/直した後の平均値/,/合計.*減/,/5/],
    ["data-check-guided-2",/直した後の中央値/,/中央の二つ/,/4\.5/],
  ]){
    const q=exerciseById["jr-"+slot+"-v1"],next=reviewAlternateFor(q.id);
    assert.equal(next.pairedReviewOf,q.id);
    assert.match(next.prompt,cue);
    assert.match(next.answer,answer);
    assert.match(localRepairFor(q).text,why);
    for(const other of exercises.filter(e=>e.lesson===q.lesson&&e.family===q.family&&e.id!==q.id)){
      assert.ok(!sameReviewSkill(q,other)&&!sameReviewSkill(other,q),other.id);
    }
  }
});

test("a change of index and a change of value remain distinct in every chapter retry",()=>{
  const ids=exercises.filter(q=>q.lesson==="mb-sequences-check"&&q.family==="mb-sequence-terms-next");
  assert.equal(ids.length,6);
  for(const q of ids){
    const retry=reviewAlternateFor(q.id),aid=localRepairFor(q);
    assert.ok(retry&&sameReviewSkill(q,retry),q.id);
    assert.notEqual(retry.prompt,q.prompt);
    for(const item of [q,retry]){
      assert.match(item.prompt,/a_\{\d+\+1\}/,item.id);
      assert.match(item.prompt,/a_(?:\d+|\{\d+\})\+1/,item.id);
    }
    assert.ok(aid.text.includes("a_{n+1}")&&aid.text.includes("a_n+1"),q.id);
  }
});

test("a fixed position and a count are both needed on the second coin exercise",()=>{
 for(const [slot,features]of [[1,["偶数"]],[2,["裏","回目"]]]){
  const id=`ma-probability-check-guided-${slot}-v1`;
  const review=reviewAlternateFor(id);
  assert.equal(review.pairedReviewOf,id);
  for(const feature of features)assert.ok(review.prompt.includes(feature),id);
  const basic=exerciseById[`ma-probability-check-ready-${slot}-v1`];
  assert.equal(sameReviewSkill(basic,review),false);
  assert.ok(!sameReviewSkill(exerciseById[id],reviewAlternateFor(basic.id)));
 }
 const warm=exerciseById["ma-probability-check-ready-2-v1"];
 const critique=exerciseById["ma-probability-check-ma-events-coin-event-7-v1"];
 assert.equal(sameReviewSkill(warm,critique),false);
 assert.equal(reviewAlternateFor(warm.id).pairedReviewOf,warm.id);
});

test("an exponential retry keeps the point of reversal and the sign restriction on the candidates",()=>{
 const groups=new Map();
 for(const q of exercises){
   const step=q.steps.find(s=>s.drawing?.kind==="power-order"||s.drawing?.kind==="substitution");
   if(!step)continue;
   const classify=({kind,task:t})=>{
     if(kind==="power-order")return [kind,t.relation==="=",typeof t.base==="object",t.coefficient<0];
     return [kind,t.expression,t.values.some(v=>v<0)];
   };
   const expected=classify(step.drawing);
   const candidates=reviewCandidatesFor(q.id);
   assert.ok(candidates.length,q.id);
   for(const next of candidates){
     const picture=next.steps.find(s=>s.drawing)?.drawing;
     assert.ok(picture,next.id);
     assert.deepEqual(classify(picture),expected,q.id+" → "+next.id);
     groups.set(q.id,next.id);
   }
 }
 for(const slug of ["exponential-equations-practice-exp-inequality-5-v1","chapter-five-check-exp-increasing-inequality-retry-v1",
   "exponential-equations-practice-exp-equation-5-v1","chapter-five-check-exp-substitution-basic-v1"]){
   assert.equal(groups.get(slug),"review-"+slug,slug);
 }
});

test("expanding a polynomial over x cannot substitute for differentiating an exponential numerator",()=>{
  const base="m3-choose-derivative-";
  const [first,later,expand]=["guided-2","review-2","practice-8"].map(key=>exerciseById[base+key+"-v1"]);
  const partner=pairedReviews.get(expand.id);
  assert.ok(partner);
  for(const [q,other] of [[first,later],[later,first]]){
    assert.deepEqual(reviewCandidatesFor(q.id).map(v=>v.id),[other.id]);
    assert.deepEqual(diagnosticChecksFor(q).map(v=>v.id),["chain"]);
    assert.equal(sameReviewSkill(q,expand),false);
    assert.equal(sameReviewSkill(expand,q),false);
    assert.match(localRepairFor(q).text,/g'\(x\)/);
    assert.match(q.steps[0].text,/指数.*微分.*e\^/);
  }
  assert.deepEqual(reviewCandidatesFor(expand.id).map(v=>v.id),[partner.id]);
  for(const [q,power] of [[expand,"x^3+2x+x^{-1}"],[partner,"x^3-4x+4x^{-1}"]]){
    assert.match(q.hints[0],/展開/);
    assert.ok(q.steps[0].tex.includes(power));
    assert.ok(q.answer.includes("x\\ne0"));
    assert.equal(localRepairFor(q).title,"単項式で割る");
    assert.deepEqual(diagnosticChecksFor(q).map(v=>v.id),["power-derivative"]);
  }
});
