import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {loadContent} from "../scripts/content-module.mjs";

const {lessons,exercises,exerciseById,questionBank,warmupReviews,pairedReviews}=await loadContent("lessons");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {warmupRepairFor,foundationsFor,knownReviewOf,sameReviewSkill}=await loadContent("foundation-links");
const {localRepairFor}=await loadContent("local-repair");
const {diagnosticChecksFor,targetPractice}=await loadContent("diagnostic-paths");
const {lessonQuestionOrder}=await loadContent("lesson-question-order");
const {prerequisiteById}=await loadContent("prerequisite-checks");
const {repairForCheck}=await loadContent("targeted-repair");
const {repairPages,repairForStudent,repairKey,proseLines,questionStatement}=await loadContent("../lib/repair-reading");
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
  const blocked=new Set(pending.flatMap(q=>[qkey(q),...(q.sameCalculation?[repairKey(q.sameCalculation)]:[]),...(q.reserveDuringRepair??[]).map(repairKey)]));
  const prose=[repair.check,repair.answer,repair.text,repair.tex,...repair.additionalExamples?.flatMap(a=>[a.title,a.text])??[]];
  for(const line of prose.filter(Boolean).flatMap(t=>proseLines(t)))assert.ok(!blocked.has(repairKey(line)),id);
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
  assert.equal(count,lessons.reduce((n,l)=>n+l.supplements.length,0),"all supplement IDs are unique per lesson");
  assert.equal(count,2500);
  for(const [slug,id] of [["ma-divisors-primes","multiple-factor"],["jr-order-powers","natural-power"],["jr-area-volume","disk-area"]]){
    assert.ok(cards.get(slug).has(id),slug+"/"+id);
  }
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
    additionalExamples:[{text:questionStatement(original)},
      {title:questionStatement(original),text:"同じ本問の解答。"},
      {title:original.prompt,text:"元の式の解答。",tex:original.tex},
      {title:review.prompt,text:"戻り先の解答。"},
      {text:"別の例。"}]};
  const card=repairForStudent(source,[undefined,copy,review]);
  assert.equal(card.text,"分母を先に見る。");
  assert.equal(card.tex,"");
  assert.deepEqual(card.additionalExamples,[{text:"別の例。"}]);
  reserved(card,[copy,review]);
  pagesAreReadable(card,"chapter copy");
  assert.equal(source.answer,"正");
  assert.equal(source.additionalExamples.length,5);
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
        active.set(id,{src,reserve:new Set([src.check,...src.text.split("\n"),...src.additionalExamples?.map(a=>a.title)??[]].map(repairKey)),
          other:new Set(targetPractice(t).map(exercisePromptKey))});
      }
      const {src,reserve,other}=active.get(id);
      if(src.answerExerciseId!==q.id&&!reserve.has(pendingKey)&&!other.has(stem))continue;
      const {repair,practice,answerQuestion}=repairForCheck(t,[q]);
      reserved(repair,[q,...practice]);
      assert.ok(!practice.some(a=>exercisePromptKey(a)===stem||a.id===answerQuestion?.id),q.id);
      pagesAreReadable(repair,q.id);
      removed++;
    }
  }
  assert.ok(removed>=50);
});

test("every warm-up can be checked on another day without borrowing a later application",()=>{
  assert.equal(questionBank.length,exercises.length+pairedReviews.size);
  assert.equal(Object.keys(exerciseById).length,questionBank.length);
  assert.equal(warmupReviews.size,206);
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
    assert.equal(alt.pairedReviewOf,id);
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

test("a chapter method choice keeps its assigned calculation out of examples and follow-ups",()=>{
  for(const id of [
    "m1-quadratics-check-m1-quadratic-formula-choose-quadratic-formula-3-v1",
    "m1-quadratics-check-m1-quadratic-formula-choose-formula-double-1-v1",
    "m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-1-v1",
    "m1-sets-logic-check-m1-proof-contradiction-choose-integer-extreme-1-v1",
  ]){
    const q=exerciseById[id],source=cards.get(q.lesson).get(q.repair);
    assert.ok(q.sameCalculation&&q.prompt!==q.sameCalculation,id);
    assert.ok([source.text,...(source.additionalExamples??[]).map(a=>a.title+"\n"+a.text)]
      .some(text=>text.includes(q.sameCalculation)),id);
    const view=repairForStudent(source,[q]);
    reserved(view,[q]);
    assert.ok(!JSON.stringify(view).includes(JSON.stringify(q.sameCalculation).slice(1,-1)),id);
    assert.ok(view.text&&view.check,id);
  }
  const newTask=exerciseById["m1-sets-logic-check-m1-proof-contrapositive-choose-parity-contra-1-v1"];
  assert.equal(newTask.sameCalculation,undefined);
});

test("reserve the same lengths or selection in the prerequisite, including the chapter copy",()=>{
  const cases=[
    ["distance","m1-right-triangle-pythagoras-1-v1","$3,4$"],
    ["distance","m1-right-triangle-pythagoras-3-v1","$6,8$"],
    ["distance","m1-right-triangle-pythagoras-5-v1","$9,12$"],
    ["distance","m1-trigonometry-check-m1-right-triangle-pythagoras-1-v1","$3,4$"],
    ["combination","ma-order-or-selection-choose-method-1-v1","$5$ 冊から、持っていく $3$"],
    ["combination","ma-order-or-selection-choose-method-2-v1","$6$ 冊から、持っていく $4$"],
    ["combination","ma-order-or-selection-choose-method-3-v1","$8$ 冊から、持っていく $4$"]
  ];
  for(const [probe,id,condition] of cases){
    const q=exerciseById[id],t=prerequisiteById.get(probe);
    assert.ok(q.sameCalculation.includes(condition),id);
    assert.ok(diagnosticChecksFor(q).some(p=>p.id===probe),id);
    const {repair,practice}=repairForCheck(t,[q]);
    reserved(repair,[q,...practice]);
    assert.ok(practice.length>0,id);
    assert.ok(!practice.some(a=>a.prompt.includes(condition)),id);
    const display=JSON.stringify(repair);
    assert.ok(!display.includes(condition),id);
    assert.ok(repair.check||repair.text.includes("。"),id);
  }
  // A separate example must still teach the operation when three questions are due.
  const pending=cases.slice(0,3).map(([,id])=>exerciseById[id]);
  const {repair,practice}=repairForCheck(prerequisiteById.get("distance"),pending);
  reserved(repair,[...pending,...practice]);
  assert.ok(repair.check.includes("$2,3$"));
  assert.ok(practice.some(q=>q.prompt.includes("$4,5$")));
  assert.ok(practice.some(q=>q.prompt.includes("$12,16$")));
});

test("reserve the unit problem while a chapter retry asks which quantities can be subtracted",()=>{
  const retry=pairedReviews.get("jr-geometry-check-jr-pythagoras-area-proof-4-v1");
  const guided=exerciseById["jr-pythagoras-area-proof-1-v1"];
  assert.notEqual(retry.prompt,guided.prompt);
  assert.deepEqual(retry.reserveDuringRepair,[guided.prompt]);
  assert.deepEqual(retry.hints,guided.hints);
  assert.ok(retry.answer.includes("b^2=21"));
  assert.ok(retry.steps[0].text.includes("5^2=2^2+b^2"));
  const help=repairForStudent(cards.get(retry.lesson).get(retry.repair),[retry]);
  reserved(help,[retry,guided]);
});

test("repair keys respect TeX grouping and never change a denominator",()=>{
  const tex=String.raw;
  assert.equal(repairKey(tex`$\dfrac12-\sqrt9$。`),repairKey(tex`$\frac{1}{2} - \sqrt{9}$`));
  assert.equal(repairKey(tex`$a_n^{2}=\tfrac{12}3$`),repairKey(tex`$a_{n}^2=\frac{12}{3}$`));
  assert.notEqual(repairKey(tex`$\frac12$`),repairKey(tex`$\frac{12}3$`));
  assert.notEqual(repairKey(tex`$\frac{1}{f(x)}$`),repairKey(tex`$\frac{1}{f}(x)$`));
  assert.notEqual(repairKey(tex`$\sqrt{16}$`),repairKey(tex`$\sqrt1 6$`));
  assert.notEqual(repairKey(tex`$a_{12}$`),repairKey(tex`$a_12$`));
});

test("review comparisons preserve signs, powers, repeated data and the decision being tested",async()=>{
  const {polynomialRelation:poly,calculationKeys,requestedCalculations}=await import("../scripts/review-overlap.mjs");
  assert.equal(poly("2x^2-4x+6=0"),poly("-x^{2}+2x=3"));
  assert.equal(poly("1-2x<3"),poly("x>-1"));
  assert.equal(poly(String.raw`2x\leqq4`),poly("x<=2"));
  assert.equal(poly(String.raw`4 \le x`),poly("x>=4"));
  assert.equal(poly(String.raw`(x-2)^2\le0`),poly("x^2-4x+4<=0"));
  assert.equal(poly(String.raw`(x-2)^2\le0`),poly(String.raw`-(x-2)^2\ge0`));
  assert.equal(poly("2(x+3)^{2}-1<4"),poly("2x^2+12x+13<0"));
  assert.equal(poly("-2(x+3)^2>4"),poly("x^2+6x+11<0"));
  assert.notEqual(poly("-(x-4)^2>=0"),poly("(x-2)^2<=0"));
  assert.notEqual(poly("-(x-2)^2>=0"),poly("(x-2)^2<0"));
  assert.equal(poly("(x+2)(x-2)=0"),undefined);
  assert.notEqual(poly("1-2x<3"),poly("x<-1"));
  assert.notEqual(poly("x^2=4"),poly("x^2=-4"));
  assert.notEqual(poly("x^2=4"),poly("x=2"));
  for(const unsupported of ["x^5=1","x^12=1","xy=1","x+y=0","1/x=2","x(x+1)=2","-x+=2","x^2=2=3"])
    assert.equal(poly(unsupported),undefined,unsupported);
  const overlap=(prompt,help)=>[...requestedCalculations(prompt).keys()].some(k=>calculationKeys(help).has(k));
  const full="$6x+9y=3$ の整数解をすべて求めなさい。";
  assert.ok(overlap(full,"$4x+6y=2$"));
  assert.ok(overlap(full,String.raw`$-8x-12y=-4\iff2x+3y=1$`));
  assert.ok(overlap("$x-2y=0$ の整数解を全て求めなさい。","$-3x+6y=0$"));
  assert.ok(!overlap(full,"$2x+3y=2$"));
  assert.ok(!overlap(full,"$2x-3y=1$"));
  assert.ok(!overlap("$6x+9y=3$ に整数解はありますか。","$2x+3y=1$"));
  assert.ok(overlap("$x^2+3x-10=(x+5)(x+\\square)$ の空欄は？","$x^{2}+3x-10$ を因数分解。"));
  assert.ok(overlap("$x^3+8$ を因数分解。","$(x+2)(x^2-2x+4)=x^3+8$"));
  assert.ok(!overlap("$2x^2-8$ を因数分解。","$x^2-4$"));
  assert.ok(!overlap("$y=x^2-4$ の頂点は？","$x^2-4$"));
  const ssa=String.raw`$A=45^\circ,a=\sqrt2,b=\sqrt3$。角 $B,C$ の組を答えなさい。`;
  assert.ok(overlap(ssa,String.raw`$A=45^\circ,a=4\sqrt{2},b=4\sqrt3$`));
  assert.ok(!overlap(ssa,String.raw`$A=60^\circ,a=4\sqrt2,b=4\sqrt3$`));
  assert.ok(!overlap(ssa,String.raw`$A=45^\circ,a=4\sqrt3,b=4\sqrt2$`));
  const sides="$a=3,b=4,c=5$。角 $A$ を求めなさい。";
  assert.ok(overlap(sides,"$a=6,b=10,c=8$"));
  assert.ok(!overlap(sides,"$a=10,b=8,c=6$"));
  assert.ok(!overlap("$a=3,b=4,c=5$。面積を求めなさい。","$a=6,b=8,c=10$"));
  const triple=String.raw`$AC=3,BC=4,AB=5$。$\sin A,\cos A,\tan A$ を求めなさい。`;
  assert.ok(overlap(triple,String.raw`$BC=8,AC=6,AB=10$。$\sin A,\cos A,\tan A$`));
  assert.ok(!overlap(triple,String.raw`$BC=8,AC=6,AB=10$。$\sin B,\cos B,\tan B$`));
  const common=String.raw`$\log 2\approx0.3010$ を使い、$\log20$ を小数第四位まで求めなさい。対数の底は $10$ です。`;
  assert.ok(overlap(common,String.raw`$\log_{10}20=1+\log2$`));
  assert.ok(!overlap(common,String.raw`$\log_{10}200=2+\log2$`));
  assert.ok(!overlap(common,String.raw`$\log_2 20$`));
  assert.ok(!overlap(String.raw`$\log 20$ を求めなさい。`,String.raw`$\log_{10}20$`));
  const times="初め $10$ の量が毎回 $2$ 倍になります。初めて $1000$ 以上になるのは何回目ですか。";
  assert.ok(overlap(times,"初め $1$ で毎回 $2$ 倍になる量が、初めて $100$ 以上になるのは何回後ですか。"));
  assert.ok(overlap(times,String.raw`$2^n\ge100$`));
  assert.ok(!overlap(times,String.raw`$2^n\ge1000$`));
  assert.ok(!overlap(times,times.replace("以上","を超える")));
  assert.ok(overlap("$2^{10}$ は何桁ですか。","$2^{10}$ の桁数を求めなさい。"));
  assert.ok(!overlap("$2^{10}$ は何桁ですか。","$2^{-10}$ の最初の数字は小数第何位ですか。"));
  const bag=exerciseById["jr-data-check-jr-probability-count-4-v1"];
  const statement=questionStatement(bag);
  assert.ok(overlap(statement,"赤玉 $2$ 個、白玉 $5$ 個から一つ引きます。"));
  assert.ok(overlap(statement,"白玉 $5$ 個と赤玉 $2$ 個から一つ引きます。"));
  assert.ok(!overlap(statement,"白玉 $2$ 個と赤玉 $5$ 個から一つ引きます。"));
  assert.ok(!overlap(statement,localRepairFor(bag).text));
  assert.ok(overlap("$3,2,2,5$ の平均は？","データは $5,2,3,2$ です。"));
  assert.ok(!overlap("$3,2,2,5$ の平均は？","データは $5,2,3,3$ です。"));
  assert.ok(!overlap("$3,2,5$ の中央値は？","データは $5,2,2,3$ です。"));
  assert.ok(!overlap("各階級の度数が順に $3,2,5$。階級値で平均を求めなさい。","$5,2,3$"));
  assert.ok(overlap("$x^2=4$ を解きなさい。",String.raw`$\sqrt4$ の値を求めなさい。`));
  assert.ok(overlap("$x^2=16$ を解きなさい。",String.raw`$\sqrt{16}=4$`));
  assert.ok(!overlap("$x^2=16$ を解きなさい。",String.raw`$\sqrt{1}6$`));
  assert.ok(!overlap("$3,2,5$ の順に並べます。","$5,2,3$"));
  assert.ok(!overlap("$2x+6=18$ を $2$ で割って $x+6=9$。この変形は正しいですか。","$2x=12$"));
  assert.ok(overlap("$x^2=-4$ の解をすべて選びなさい。","$(2i)^2=4i^2=-4$"));
  assert.ok(!overlap("$x^2=4$ の解をすべて選びなさい。","$(2i)^2=4i^2=-4$"));
  for(const prefix of ["","m1-quadratics-check-"]){
    const id=prefix+"m1-quadratic-inequality-boundaries-tangent-sign-";
    const left=exerciseById[id+"1-v1"],right=exerciseById[id+"3-v1"];
    assert.ok(!overlap(left.prompt,right.prompt),id);
    for(const q of [left,right]){
      const card=localRepairFor(q);
      const pieces=[card.text,card.check,card.answer,...(card.additionalExamples??[]).flatMap(x=>[x.text,x.title])];
      assert.ok(!overlap(q.prompt,pieces.join("\n")),q.id);
    }
  }
  const original=exerciseById["chapter-two-check-1-v1"],paired=reviewAlternateFor(original.id);
  const repair=warmupRepairFor(paired,original);
  const beforeRetry=[repair.text,repair.check,repair.answer].join("\n");
  for(const q of [original,paired]){
    assert.ok(requestedCalculations(questionStatement(q)).size>0);
    assert.ok(!overlap(questionStatement(q),beforeRetry),q.id);
  }
});

test("the first hint leaves the conclusion to the student and the working explains it independently",()=>{
  const rules=[
   ["chapter-one-check-0-v1",/分母をそろえ/,/分母/],
   ["m3-composition-12-v1",/二乗し|正弦を取/,/二乗.*正弦/],
   ["m3-e-and-natural-log-8-v1",/e\^\{?2/,/e\^\{?2/],
   ["m3-telescoping-series-3-v1",/\\(?:d)?frac1k-/,/k\+2/],
   ["m3-integral-function-ready-2-v1",/定積分は \$0\$/, /区間の幅が \$0\$/],
   ["m3-definite-meaning-guided-1-v1",/3x\+C/,/3x\+C/],
   ["m3-moving-endpoints-guided-1-v1",/e\^\{2x\}/,/連鎖律/],
   ["m3-mean-value-theorem-practice-5-v1",/存在しない/,/微分できません.*f'\(0\)=0/],
   ["m3-radical-functions-12-v1",/ありません|含まれません/,/平方根.*二つ/],
  ];
  for(const [id,leak,why]of rules){
    const q=exerciseById[id];
    assert.doesNotMatch(q.hints[0],leak,id);
    assert.match(q.steps.map(s=>s.text).join(" "),why,id);
  }
  const inference=exercises.filter(q=>q.lesson==="mb-inference-meaning"&&q.id.includes("-new-"));
  assert.equal(inference.length,30);
  assert.equal(new Set(inference.map(q=>q.hints[0])).size,inference.length);
  for(const q of inference){
    assert.ok(q.hints[0].length>0&&!q.answer.includes(q.hints[0]),q.id);
    assert.notEqual(cards.get(q.lesson).get(q.repair).text.split("\n")[0],q.hints[0],q.id);
  }
  for(const q of questionBank){
    assert.doesNotMatch(q.prompt,/に公式を使えますか/,q.id);
    for(const text of [q.answer,...q.hints,...q.steps.map(s=>s.text)]){
      assert.doesNotMatch(text,/平方根は非負なので|平方根の値ではありません|定数項はゼロです/,q.id);
    }
  }
});

test("keep the numerical roots for the retry, including chapter copies, without merging skills",async()=>{
  const {calculationKeys,requestedCalculations}=await import("../scripts/review-overlap.mjs");
  const squares=exercises.filter(q=>q.id.includes("jr-quadratic-equation-")&&q.reserveDuringRepair);
  assert.ok(squares.some(q=>q.lesson==="jr-equations-check")&&squares.some(q=>q.lesson==="jr-quadratic-equation"));
  for(const pending of squares){
    const targets=requestedCalculations(questionStatement(pending));
    assert.ok(targets.size);
    for(const checkId of ["root","power"]){
      const check=prerequisiteById.get(checkId);
      const {repair,practice}=repairForCheck(check,[pending]);
      assert.ok(practice.length&&repair.check&&repair.answer,pending.id);
      for(const q of practice){
        assert.ok(!sameReviewSkill(q,pending),q.id);
        assert.equal(q.lesson,check.lesson);
      }
      const text=[repair.text,repair.check,repair.answer,...(repair.additionalExamples??[]).map(x=>x.title+" "+x.text),
        ...practice.map(questionStatement)].join("\n");
      for(const key of targets.keys())assert.ok(!calculationKeys(text).has(key),pending.id+" "+checkId+" "+key);
    }
  }
});

test("counting, prices and positive scores need an endpoint, not negative division",()=>{
  const counting=exercises.filter(q=>/(?:^|-)(budget|threshold|nonnegative-solutions|positive-solutions)$/.test(q.family)
    && /^(?:m1-inequality-modeling|m1-number-expression-check|ma-integer-count-conditions|ma-integers-check)$/.test(q.lesson));
  assert.equal(counting.length,44);
  for(const q of counting)assert.deepEqual(diagnosticChecksFor(q).map(p=>p.id),["inequality-end"],q.id);
  const lesson=lessons.find(l=>l.slug==="m1-inequality-modeling");
  for(const example of lesson.examples.filter(e=>["budget","threshold"].includes(e.id))){
    const numbers=text=>[...text.matchAll(/\$(\d+)\$/g)].map(m=>Number(m[1]));
    const boundary=text=>{
      const [a,b,c]=numbers(text);
      return example.id==="budget"?(c-b)/a:b/a;
    };
    const limits=[boundary(example.prompt)];
    for(const q of exercises.filter(q=>q.lesson===lesson.slug&&q.family===example.id)){
      assert.ok(!limits.includes(boundary(q.prompt)),q.id);
      limits.push(boundary(q.prompt));
    }
    assert.equal(limits.length,8);
  }
});

test("give a reason for the whole range and justify the quotient before revealing a limit",()=>{
  for(const n of [4,6,14]){
    const q=exerciseById[`m3-radical-functions-${n}-v1`];
    const probes=diagnosticChecksFor(q).map(p=>p.id);
    assert.ok(probes.includes("root-domain"));
    assert.equal(probes.includes("inequality-linear"),n!==6);
    assert.match(q.steps.at(-1).text,/t\\ge0.*x=.*y=.*値域/);
    assert.match(localRepairFor(q).text,/x=.*t\^2/);
  }
  for(const q of exercises.filter(q=>q.family.endsWith("reciprocal-limit"))){
    assert.equal(q.steps.length,4,q.id);
    assert.equal(q.answerInSteps,true,q.id);
    assert.doesNotMatch(q.steps[2].tex,/longrightarrow/);
    assert.match(q.steps.at(-1).text,/分母は .*\\ne0/);
    assert.doesNotMatch(localRepairFor(q).tex,/n\^2\+n\+1/);
    assert.match(localRepairFor(q).tex,/n\^2\+5n\+2/);
  }
  for(const q of exercises.filter(q=>/^log-(increasing|decreasing)-inequality$/.test(q.family))){
    // The direct application stored as ready already has a worked log inequality.
    const local=q.id==="logarithmic-equations-ready-log-inequality-1-v1";
    assert.deepEqual(diagnosticChecksFor(q).map(p=>p.id),local?[]:["log"],q.id);
    if(local)assert.match(localRepairFor(q).answer,/底が.*不等号/);
  }
});

test("return to a new common-log computation, with verified integer bounds",()=>{
  const targets=new Set();
  const questions=exercises.filter(q=>["common-logarithm","chapter-five-check"].includes(q.lesson));
  for(const q of questions.filter(q=>q.family==="growth-count")){
    const values=[...q.prompt.matchAll(/\$(\d+)\$/g)].map(m=>Number(m[1]));
    const [initial,factor,minimum]=values;
    const n=Number(q.answer.match(/\$(\d+)\$/)[1]);
    assert.ok(initial*factor**(n-1)<minimum&&minimum<=initial*factor**n,q.id);
    const decision=q.lesson+" "+minimum/initial;
    assert.ok(!targets.has(decision),q.id);
    targets.add(decision);
  }
  assert.equal(targets.size,4);
  for(const [id,n] of [["common-logarithm-guided-decimal-boundary-2-v1",15],
    ["common-logarithm-practice-decimal-boundary-3-v1",18],
    ["chapter-five-check-integer-digits-basic-v1",30],["chapter-five-check-fractional-digits-basic-v1",-14]]){
    const q=exerciseById[id],k=Math.floor(Math.log10(2**n));
    assert.ok(q.prompt.includes(`2^{${n}}`));
    assert.ok(q.steps.at(-1).tex.includes(`10^{${k}}<2^{${n}}<10^{${k+1}}`));
    assert.ok(q.answer.includes("$"+(k<0?-k:k+1)+"$"));
  }
  const guided=exerciseById["logarithm-base-change-guided-base-change-value-2-v1"];
  assert.ok(guided.prompt.includes("\\log_{27}81"));
  assert.ok(27**4===81**3);
  assert.ok(guided.steps.at(-1).tex.endsWith("\\frac43"));
  assert.doesNotMatch(guided.hints.join(""),/\\d?frac/);
  const decreased=exerciseById["logarithmic-equations-guided-log-inequality-2-v1"];
  assert.doesNotMatch(decreased.hints.join(""),/x\\ge/);
  assert.equal(decreased.steps.at(-1).tex,"x\\ge\\frac14");
  assert.ok(decreased.steps.at(-1).text.includes("等号"));
  assert.ok(decreased.steps.at(-2).text.includes("x\\ge\\frac14"));
});

test("leaving two books behind should not give away choosing four, in either phrasing",()=>{
  for(const id of ["ma-order-or-selection-choose-method-2-v1","ma-counting-check-ma-order-or-selection-choose-method-1-v1"]){
    const q=exerciseById[id];
    assert.match(q.prompt,/\$6\$ 冊.*\$4\$ 冊/);
    const repair=repairForStudent(cards.get(q.lesson).get(q.repair),[q]);
    assert.doesNotMatch(repair.text,/\$6\$ 冊.*\$2\$ 冊|15/,id);
    assert.match(repair.text,/順序/,id);
  }
});

test("reserve equivalent inequalities and color-swapped paths, not every equal numerical answer",()=>{
  const q=exerciseById["m1-number-expression-check-practice-m1-simultaneous-inequalities-singleton-v1"];
  const view=q=>repairForStudent(cards.get(q.lesson).get(q.repair),[q]);
  assert.doesNotMatch(view(q).text,/2/);
  assert.match(view(q).check,/-1/);
  for(const family of ["ma-probability-tree-tree-union","ma-probability-multiplication-conditional-path"]){
    for(const prefix of ["","ma-probability-check-"]){
      const other=exerciseById[prefix+family+"-3-v1"];
      assert.doesNotMatch(view(other).text,/\\frac/);
      assert.match(view(other).check,/赤玉/);
    }
    const item=i=>exerciseById[family+"-"+i+"-v1"];
    assert.ok(!view(item(5)).check);
    assert.match(view(item(5)).text,/\\frac/);
    assert.equal(sameReviewSkill(item(4),item(7)),false);
    assert.ok(sameReviewSkill(item(4),item(8)));
  }
  assert.match(view(exerciseById["ma-probability-tree-tree-path-3-v1"]).text,/\\frac/);
});

test("a number-line check may reveal the exact distance to an axis-parallel line",async()=>{
  const {calculationKeys,requestedCalculations}=await import("../scripts/review-overlap.mjs");
  const matches=(ask,help)=>[...requestedCalculations(ask).keys()].some(k=>calculationKeys(help).has(k));
  const prompt="点 $P(-1,4)$ と直線 $x=2$ の距離は？";
  assert.ok(matches(prompt,"数直線上の二点 $2,-1$ の間の距離はどれですか。"));
  assert.ok(matches(prompt,"$|2-(-1)|=3$"));
  assert.ok(matches(prompt,"$A(0,2)$ と $B(0,-1)$ の距離は？"));
  assert.ok(!matches(prompt,"数直線上の二点 $4,1$ の間の距離は？"));
  assert.ok(!matches(prompt,"点 $P(-1,4)$ と直線 $y=2$ の距離は？"));
  assert.ok(!matches(prompt,"$A(1,2)$ と $B(0,-1)$ の距離は？"));
});
test("a review after cancelling a numeric scale cannot borrow its full result from a reminder",async()=>{
  const {numericScaleQuotient:key,calculationKeys,requestedCalculations}=await import("../scripts/review-overlap.mjs");
  const m=String.raw;
  const simple=m`\frac{1-\cos^2\theta}{\sin\theta}`;
  const original=m`\dfrac{2(1-\cos^2\theta)}{2\sin\theta}`;
  assert.ok(key(simple));
  assert.equal(key(original),key(simple));
  assert.equal(key(m`\frac{2\cos^{2}\theta-2}{-2\sin\theta}`),key(simple));
  assert.equal(key(m`-\frac{2\left(1-\cos^2\theta\right)}{-2\sin\theta}`),key(simple));
  assert.notEqual(key(m`\frac{2(1-\cos^2\theta)}{\sin\theta}`),key(simple));
  assert.notEqual(key(m`\frac{1-\cos^2\theta}{\sin x}`),key(simple));
  assert.notEqual(key(m`\frac{1-\sin^2\theta}{\cos\theta}`),key(simple));
  assert.equal(key(m`\frac{2(x^2-1)}{2x}`),key(m`\frac{x^2-1}x`));
  assert.notEqual(key(m`\frac{x^2-x}x`),key(m`\frac{x-1}{1}`));
  for(const f of [m`\frac{x}{0}`,m`\frac{x}{x-x}`,m`\frac{2x}{2xy}`,m`\frac{1-\cos^2(2x)}{\sin(2x)}`,
    m`\frac{1}{\frac1x}`,m`\frac{2(x+1)^2}{2x}`,m`\frac{(x-1)(x+1)}{x}`,m`\frac{2}{4}`]){
    assert.equal(key(f),undefined,f);
  }
  const request=requestedCalculations(m`$\sin\theta\ne0$ のとき、$${original}$ を簡単にしなさい。`);
  const seen=calculationKeys(m`$${simple}=\sin\theta$。`);
  assert.ok([...request.keys()].some(k=>seen.has(k)));
  assert.equal(requestedCalculations(m`$${original}$ の定義域は？`).size,0);
  const pair=m`$f(u)=\dfrac{1}{u},g(x)=\dfrac{1}{x}$ の合成 $f(g(x))$ を簡単にし、定義域を求めなさい。`;
  const required=requestedCalculations(pair);
  assert.ok(required.size);
  const has=statement=>[...required.keys()].some(k=>calculationKeys(statement).has(k));
  assert.ok(has(pair.replace("{1}{u}","{2}{2u}")));
  assert.ok(!has(pair.replace("{1}{x}","{1}{x+2}")));
});
test("an expansion reserved for a retry cannot be worked out in the repair check",async()=>{
  const {calculationKeys,requestedCalculations}=await import("../scripts/review-overlap.mjs");
  const m=String.raw;
  const request=requestedCalculations("展開しなさい。 $(x+5)^3$");
  const repeated=text=>[...request.keys()].some(key=>calculationKeys(text).has(key));
  assert.ok(repeated(m`$\left(x+5\right)^{3}$ を展開しなさい。`));
  assert.ok(repeated("$(x+5)^3=x^3+15x^2+75x+125$"));
  for(const other of ["$(x+h)^3$","$(x+6)^3$","$(x+5)^2$","$(x-5)^3$","$(2x+5)^3$"])
    assert.ok(!repeated(other),other);
  assert.equal(requestedCalculations("$(x+5)^3$ の次数は？").size,0);
  for(const degree of ["x","x^2"])
    assert.equal(requestedCalculations("$(x+2)^3$ を展開したときの $"+degree+"$ の係数を求めなさい。").size,0);
});
test("a simplified expression in a prerequisite question is also reserved for the original retry",()=>{
  const check=prerequisiteById.get("denominator");
  const q=exerciseById["m3-rational-functions-8-v1"],r=exerciseById["m3-rational-functions-16-v1"];
  const example=exerciseById["r-practice-6-v1"];
  assert.ok(targetPractice(check).some(i=>i.id===example.id));
  assert.deepEqual(q.reserveDuringRepair,[questionStatement(example)]);
  assert.deepEqual(r.reserveDuringRepair,[questionStatement(pairedReviews.get(example.id))]);
  for(const pending of [[q],[q,r],[r,q]]){
    const {practice}=repairForCheck(check,pending);
    assert.ok(practice.length&&practice.every(item=>item.id!==example.id));
  }
});
test("the excluded input stays open on the line and in the plotted domain after cancellation or composition",async()=>{
  const {traceDomain,missingPoint}=await loadContent("../lib/missing-value");
  const holes=questionBank.flatMap(q=>q.steps.filter(s=>s.drawing?.kind==="hole").map(s=>[q,s.drawing.task]));
  assert.equal(holes.length,4);
  for(const [q,task] of holes){
    const {a,height,line}=missingPoint(task);
    assert.ok(q.answer.includes("x\\ne"+a)&&q.answer.includes(line));
    if(task.form==="square")assert.ok(q.answer.includes("("+a+","+height+")"));
    for(let i=0;i<=100;i++){
      const {ends,moving}=traceDomain(task,i/100);
      assert.ok(ends[0].x<=a&&ends[1].x>=a);
      for(const {x,y} of ends){
        if(x===a){assert.equal(moving,false);continue}
        const original=task.form==="square"?(x*x-a*a)/(x-a):1/(1/(x-a));
        assert.ok(Math.abs(original-y)<1e-10);
      }
    }
  }
});
test("the warmup explains how to read heights without giving the ordered answers",async()=>{
  const {calculationKeys,requestedCalculations}=await import("../scripts/review-overlap.mjs");
  const id="trig-graphs-ready-wave-v1";
  const q=exerciseById[id],review=warmupReviews.get(id);
  const help=warmupRepairs.get(id);
  for(const item of [q,review]){
    const target=requestedCalculations(questionStatement(item),item.answer);
    const key=item===q?"values:0,1,0":"values:1,0,-1";
    assert.ok(target.has(key),item.answer);
    for(const value of [help.text,help.check,help.answer]){
      assert.ok(!calculationKeys(value).has(key),value);
    }
  }
  assert.ok(calculationKeys("高さは $0,1,0$ と変わります。").has("values:0,1,0"));
  assert.ok(calculationKeys(String.raw`$0,\ 1,\quad 0$`).has("values:0,1,0"));
  for(const value of ["$(0,1,0)$","$0,1,0,-1$","$1,0,0$"]){
    assert.ok(!calculationKeys(value).has("values:0,1,0"),value);
  }
  assert.equal(requestedCalculations("値を順に $0,1,0$ とおきます。","$0,1,0$").has("values:0,1,0"),false);
});
test("chapter practice returns to the operation being learned and leaves an independent check",()=>{
  const found=new Map();
  for(const q of exercises.filter(q=>q.repair.startsWith("recall-"))){
    assert.equal(q.repair,"recall-"+q.family,q.id);
    assert.notEqual(q.stage,"ready",q.id);
    const repair=localRepairFor(q);
    assert.ok(repair.check&&repair.answer,q.id);
    assert.deepEqual(repair,repairForStudent(cards.get(q.lesson).get(q.repair),[q]),q.id);
    reserved(repair,[q]);
    assert.notEqual(repairKey(repair.check),qkey(q),q.id);
    const items=found.get(q.lesson)??new Set();
    items.add(q.family);found.set(q.lesson,items);
  }
  assert.deepEqual(Object.fromEntries([...found].map(([slug,set])=>[slug,set.size])),{
    "chapter-one-check":10,"chapter-two-check":6,"chapter-six-check":8,"chapter-seven-check":5,
  });
  assert.equal(exercises.filter(q=>q.repair.startsWith("recall-")).length,60);
  for(const slug of found.keys()){
    const uses=new Map();
    for(const q of exercises.filter(q=>q.lesson===slug&&q.stage!=="ready"&&!warmupRepairs.has(q.id))){
      const active=localRepairFor(q);
      const key=active.text;
      const old=uses.get(key);
      if(old)assert.equal(old.family,q.family,old.id+" and "+q.id);
      uses.set(key,q);
    }
  }
});

test("identify translated arrows, reordered squares and two stages of a distance",async()=>{
 const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
 const has=(a,b)=>Array.from(requestedCalculations(a).keys()).some(k=>calculationKeys(b).has(k));
 const arrow=String.raw`$A(-1,2),B(0,4)$ のとき、$\overrightarrow{AB}$ を成分で表しなさい。`;
 assert.ok(has(arrow,String.raw`$A(1,-1),B(2,1)$ のとき、$\overrightarrow{AB}$ を成分で表しなさい。`));
 assert.ok(!has(arrow,arrow.replace("{AB}","{BA}")));
 const first="$P(3,-1,-2)$ と $Q(1,0,0)$ の距離を求めなさい。";
 assert.ok(has(first,"$A(1,2,3),B(2,4,5)$ の距離を求めなさい。"));
 const triangle="直角を挟む二辺が $2,5$ の三角形で、斜辺を求めます。";
 assert.ok(has("$P(3,-1,-2)$ と $Q(-1,2,0)$ の距離を求めなさい。",triangle));
 assert.ok(!has("$P(3,-1,-6)$ と $Q(-1,2,0)$ の距離を求めなさい。",triangle));
 assert.ok(has("$z=2-3i$ を表す点の座標と $|z|$ は？","$z=-3+2i$ の絶対値を求めます。"));
 assert.ok(!has("$z=2-3i$ の共役複素数は？","$z=-3+2i$ の絶対値を求めます。"));
});

test("a supplement can only borrow a diagram from the question it actually poses",()=>{
  let linked=0;
  for(const lesson of lessons)for(const card of lesson.supplements){
    if(!card.answerExerciseId)continue;
    const source=exerciseById[card.answerExerciseId];
    assert.ok(source,card.answerExerciseId);
    assert.equal(qkey(source),repairKey(card.check),lesson.slug+"/"+card.id);
    linked++;
  }
  assert.ok(linked>1000);
});
test("reserve later exercises in the lesson library, including an unanswered alternate",async()=>{
  const {studyLibrary}=await loadContent("study-repair");
  const {independentChecks}=await loadContent("independent-checks");
  const used=new Set(),seen=new Map();
  const inspect=(repair,key)=>{
    if(repair.check!==independentChecks[key]?.check)return;
    assert.ok(repair.check&&repair.answer,key);
    assert.equal(repair.answerExerciseId,undefined,key);
    assert.deepEqual(repair.answerPlot,independentChecks[key].answerPlot,key);
    pagesAreReadable(repair,key);
    used.add(key);
  };
  for(const [slug,group] of cards){
    const library=studyLibrary(slug,[...group.values()],[],new Set());
    assert.equal(library.length,group.size,slug);
    const pending=questionBank.filter(q=>q.lesson===slug&&["practice","review"].includes(q.stage));
    for(const repair of library){
      const key=slug.endsWith("-check")?repair.id:slug+"-"+repair.id;
      assert.ok(repair.text.trim()||repair.tex?.trim(),key);
      reserved(repair,pending);
      inspect(repair,key);
      if(repair.answerExerciseId)assert.ok(!pending.some(q=>q.id===repair.answerExerciseId),key);
    }
  }
  for(const q of questionBank){
    const key=q.lesson.endsWith("-check")?q.repair:q.lesson+"-"+q.repair;
    const r=warmupRepairFor(q)??localRepairFor(q);
    if(independentChecks[key])inspect(r,key);
  }
  assert.deepEqual([...used].sort(),Object.keys(independentChecks).sort(),"orphaned or incorrectly shared checks");
  for(const [key,c] of Object.entries(independentChecks)){
    for(const text of [c.text,c.check,c.answer])if(text){
      assert.equal(text.split("$").length%2,1,key);
      for(const m of text.matchAll(/\$([^$]*)\$/g))katex.renderToString(m[1],{throwOnError:true,strict:"error"});
    }
    // One short check may be inherited by a chapter, never two unrelated tasks.
    assert.ok(!seen.has(c.check),key+" copies "+seen.get(c.check));
    seen.set(c.check,key);
  }
  const slug="m1-boxplot",key="draw-boxplot";
  const card=cards.get(slug).get(key);
  const first=exerciseById["m1-boxplot-draw-boxplot-one-v1"],second=exerciseById[card.answerExerciseId];
  const get=(answered,pending=[])=>studyLibrary(slug,[card],pending,new Set(answered))[0];
  const alt=independentChecks[slug+"-"+key];
  assert.equal(get([]).check,alt.check);
  assert.equal(get([first.id]).check,alt.check);
  assert.equal(get([second.id]).check,card.check);
  assert.ok(!get([second.id]).text.includes(first.prompt));
  assert.equal(get([second.id]).answerPlot,undefined);
  assert.equal(get([first.id,second.id]).text,card.text);
  assert.equal(get([first.id,second.id],[second]).check,alt.check,"active retry still protected");
  assert.deepEqual(alt.answerPlot.five,[1,3,6,8,11]);
  const histogram=independentChecks["m1-histogram-draw-histogram"].answerPlot;
  assert.deepEqual(histogram.bars.map(b=>[b.lo,b.hi,b.value]),[[0,5,3],[5,10,6],[10,15,2]]);
  assert.equal(histogram.yMax,6);
});

test("choosing a variance method requires a fresh calculation and a reason",async()=>{
  const {independentChecks}=await loadContent("independent-checks");
  const subject="m1-variance-calculation",family="variance-method-choice";
  const questions=exercises.filter(q=>q.lesson===subject&&q.family===family);
  const supplement=independentChecks[subject+"-"+family];
  const calculations=new Set();
  for(const [i,q] of questions.entries()){
    const xs=q.prompt.match(/\$([^$]+)\$/)[1].split(",").map(Number);
    const average=xs.reduce((t,n)=>t+n,0)/xs.length;
    const squares=xs.map(n=>(n-average)**2);
    const variance=squares.reduce((t,n)=>t+n,0)/xs.length;
    const answer=["\\dfrac{11}2","\\dfrac94","\\dfrac{13}2","\\dfrac32"][i];
    assert.equal(variance,[5.5,2.25,6.5,1.5][i],q.id);
    const working=q.steps.map(s=>s.text).join("\n");
    assert.ok(q.answerInSteps&&working.includes(answer)&&q.answer.includes(answer),q.id);
    assert.ok(working.includes("ので"),q.id);
    assert.ok(!calculations.has(squares.join()),q.id);
    calculations.add(squares.join());
    const chapter=exerciseById["m1-data-analysis-check-"+subject+"-"+family+"-"+(i+1)+"-v1"];
    assert.equal(q.prompt,chapter.prompt);
    assert.deepEqual(chapter.steps,q.steps);
    assert.equal(localRepairFor(chapter).check,supplement.check);
  }
  assert.equal(calculations.size,4);
  assert.ok(supplement.answer.includes("\\dfrac{14}3"));
});
test("a worked construction keeps each compass stroke alongside its explanation on the return route",()=>{
  let paths=0;
  for(const q of questionBank){
    if(q.steps[0].drawing?.kind!=="compass")continue;
    const repair=localRepairFor(q);
    const guide=exerciseById[repair.answerExerciseId];
    if(guide?.steps[0].drawing?.kind!=="compass")continue;
    const plan=repairPages(repair,true,guide);
    assert.ok(!plan.some(p=>p.part==="diagram"),q.id);
    const solution=plan.filter(p=>p.part==="solution");
    assert.equal(solution.length,guide.steps.length,q.id);
    assert.deepEqual(solution.map(p=>p.drawing),guide.steps.map(s=>s.drawing),q.id);
    assert.deepEqual(solution.map(p=>p.text),guide.steps.map(s=>s.text),q.id);
    const check=plan.findIndex(p=>p.part==="check");
    assert.ok(check>=0&&plan.slice(0,check+1).every(p=>p.drawing===undefined),q.id);
    assert.notEqual(q.id,guide.id);
    const other=repairPages(repair,true,q);
    assert.ok(!other.some(p=>p.drawing),q.id);
    paths++;
  }
  assert.ok(paths>=22);
});

test("compare equations after writing the right side as a power, including two kinds of reversal",async()=>{
  const {exponentialRelation,polynomialRelation,requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
  const m=String.raw;
  for(const [question,reduced] of [
    ["2^{2x}=8","2x=3"],["3^{2x}=27","2x=3"],["3^{3x}=3^4","3x=4"],
    [m`(\frac{1}{2})^{2x}\ge\frac{1}{4}`,"x<=1"],
    [m`\left(\frac12\right)^{2x+1}\ge8`,"x<=-2"],
    [m`2^{-x}\le4`,"x>=-2"],[m`2^{-x}<2^2`,"x>-2"],
    [m`(\frac13)^{-2x-1}>(\frac13)^{-5}`,"x>2"],
    [m`3^x=\frac{1}{27}`,"x=-3"],[m`3^{x}=\tfrac{1}{27}`,"x=-3"],["5^x=1","x=0"],
  ]){
    assert.ok(exponentialRelation(question),question);
    assert.equal(exponentialRelation(question),polynomialRelation(reduced),question);
    const input="$"+question+"$";
    const key="polynomial:"+polynomialRelation(reduced);
    assert.ok(requestedCalculations(input+" を解きなさい。").has(key),question);
    assert.ok(calculationKeys(input).has(key));
    assert.ok(!requestedCalculations(input+" を使えるか判断しなさい。").has(key));
  }
  for(const formula of ["2^x=12","2^x=0","2^x=-2","1^x=1","-2^x=4","2^{x^2}=4","2^x=3^2","y=2^x",m`\frac12^x<1`]){
    assert.equal(exponentialRelation(formula),undefined,formula);
  }
  assert.notEqual(exponentialRelation("3^{3x}=81"),exponentialRelation("2^{2x}=8"));
  assert.notEqual(exponentialRelation("2^{-x}<=4"),exponentialRelation("2^{-x}<4"));
});
test("compare the work the pupil must do, not only the displayed answer",async()=>{
  const {relativeCuts,medianLengths,givenExpressions,sharedGivens}=await import("../scripts/example-keys.mjs");
  const cuts=(center,at,square=13)=>{
    const keys=new Map();
    relativeCuts(keys,[{drawing:{kind:"crossing",task:{method:"fixed",axis:"y",center,at,square}}}]);
    return [...keys.keys()];
  };
  assert.deepEqual(cuts([1,1],3),["fixed-cut:13:4"]);
  assert.deepEqual(cuts([1,1],3),cuts([-3,2],0));
  assert.notDeepEqual(cuts([1,1],3),cuts([1,1],4));
  const medians=text=>{const keys=new Map();medianLengths(keys,text);return [...keys.keys()]};
  assert.deepEqual(medians("$AD=9$"),["median:18"]);
  assert.deepEqual(medians("$AD=9$"),medians("$AG=6$"));
  assert.deepEqual(medians("$AD=9$"),medians("$GD=9-6=3$"));
  assert.notDeepEqual(medians("$AD=9$"),medians("$GD=9$"));
  const inputs=text=>givenExpressions(text,repairKey);
  const overlaps=(a,b)=>sharedGivens(inputs(a),inputs(b));
  const endpoint=String.raw`$f(x)=\sqrt{x}$ は $x\ge0$ の端 $x=0$ で連続ですか。`;
  const switchAtZero=String.raw`$f(x)=x+1$（$x<0$）、$f(x)=2x+1$（$x\ge0$）は $x=0$ で連続ですか。`;
  assert.ok(!overlaps(switchAtZero,endpoint));
  assert.ok(overlaps(endpoint,endpoint));
  assert.ok(overlaps("$5$ 人から $3$ 人","$5$ 人中 $3$ 人"));
  assert.ok(!overlaps("$5$ 人から $3$ 人","$3$ 人から $5$ 人"));
  assert.ok(!overlaps("$5$ 人から $3$ 人","$5$ 個から $3$ 個、$3$ 個"));
  assert.ok(!overlaps("$2$、$3$、$4$","$3$、$4$"));
  assert.ok(overlaps("初項から $2,4,6$ の $S_2$","項が $2,4,6$ と続く数列の $S_2$"));
});

test("a partial sum marked ready in the source is independent practice after the definition",async()=>{
  const {lessonPath,firstPracticeGroup,practiceForGroup}=await loadContent("../lib/lesson-layout");
  const q=exerciseById["m3-sequence-basics-2-v1"],l=lessons.find(l=>l.slug===q.lesson);
  const path=lessonPath(l,exercises.filter(e=>e.lesson===l.slug),true);
  assert.ok(!path.warmup.includes(q));
  assert.ok(practiceForGroup(l,firstPracticeGroup(l),path.practice).includes(q));
  const order=path.tasks.map(t=>t.id);
  assert.ok(order.includes("basics")&&order.indexOf("basics")<order.indexOf("practice"));
  const [first,second,third]=q.prompt.match(/\d+,\d+,\d+/)[0].split(",").map(Number);
  assert.notDeepEqual([first,second,third],[2,4,6]);
  assert.notEqual(first+second,third);
  assert.equal(q.answer,"$"+(first+second)+"$");
  assert.ok(q.steps[0].text.includes("初項から第 $2$ 項までの和"));
});
test("wrap the prose around a multi-line equation, never within it",()=>{
  const formula=String.raw`$\begin{aligned}x&=2+4\\
&=6\end{aligned}$`;
  const prefix="両辺に同じ数を足します。".repeat(12);
  const text=[prefix,formula,"この式を使います。"].join("\n");
  assert.deepEqual(proseLines(text),[prefix,formula,"この式を使います。"]);
  const pages=repairPages({text,tex:"",check:"値は？",answer:text},false);
  assert.equal(pages.filter(p=>p.text?.includes(formula)).length,2);
  for(const page of pages)if(page.text?.includes("$"))assert.ok(page.text.includes(formula));
  const pending={id:"check",prompt:formula};
  const view=repairForStudent({text,tex:"",check:"別の問い",answer:"確認"},[pending]);
  assert.equal(view.text,prefix);
});
test("compare the actual radicand and the step of a proof before returning to a question",async()=>{
 const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
 const question=exerciseById["m1-proof-contradiction-root-plan-new-1-v1"];
 const repeat=exerciseById["review-m1-sets-logic-check-m1-proof-contradiction-root-plan-1-v1"];
 const keys=q=>requestedCalculations(q.prompt,q.answer);
 assert.ok(keys(question).has("root-plan:11"));
 assert.ok(keys(repeat).has("root-plan:5"));
 const example=String.raw`$\sqrt{5}=\frac{a}{b}$ と置くと $a^2=5b^2$。`;
 assert.ok(calculationKeys(example).has("root-plan:5"));
 assert.ok(!calculationKeys(String.raw`$\sqrt{5}$ は無理数。`).has("root-plan:5"));
 for(const q of [question,repeat]){
   const reminder=localRepairFor(q,[q]);
   const words=[reminder.text,reminder.answer,reminder.check,...(reminder.additionalExamples??[]).map(e=>e.text)];
   for(const text of words.filter(Boolean)){
     const calculated=calculationKeys(text);
     for(const key of keys(q).keys())assert.ok(!calculated.has(key),q.id+" "+key);
   }
 }
});

test("the same ratio is recognizable when breaks between side lengths use Japanese commas",async()=>{
 const {requestedCalculations}=await import("../scripts/review-overlap.mjs");
 const regular=String.raw`$BC=3,AC=4,AB=5$。$\sin A,\cos A,\tan A$ を求めなさい。`;
 const split=String.raw`$BC=6$、$AC=8$、$AB=10$。$\sin A,\cos A,\tan A$ を求めなさい。`;
 const keys=text=>Array.from(requestedCalculations(text).keys()).filter(k=>k.startsWith("angle:"));
 assert.equal(keys(regular).length,1);
 assert.deepEqual(keys(regular),keys(split));
 assert.equal(keys(exerciseById["m1-trig-meaning-similarity-ratio-1-v1"].prompt).length,1);
});
test("turn facts already visible in the explanation into a judgment or counterexample",()=>{
  const steps=q=>q.steps.map(s=>s.text).join("");
  const challenge=exerciseById["m1-proof-contrapositive-parity-contra-6-v1"];
  assert.match(challenge.prompt,/n\(n\+2\).*ことを、対偶で証明/);
  assert.match(challenge.answer,/奇数なら.*n\+2.*奇数.*奇数(?:どうし|同士)の積/);
  for(const id of ["m1-trig-coordinates-endpoint-ratios-4-v1","m1-trigonometry-check-m1-trig-coordinates-endpoint-tangent-domain-1-v1"]){
    const q=exerciseById[id];
    assert.match(q.prompt,/\(0,1\).*\\frac01=0.*誤り/);
    assert.match(steps(q),/横座標.*逆.*分母.*定義されません/);
  }
  const limit=exerciseById["m3-factorization-limits-10-v1"];
  assert.match(limit.prompt,/反例を作り.*極限が \$7\$/);
  assert.match(steps(limit),/\\frac\{7x\}\{x\}.*x\\to0.*x\\ne0.*極限は \$7\$/);
  for(const q of [limit,exerciseById["review-"+limit.id]]){
    const aid=localRepairFor(q,[q]);
    assert.ok(aid);
    assert.doesNotMatch(aid.text,/7/);
  }
  for(const id of ["mb-survey-simulation-design-7-v1","mb-society-check-mb-survey-simulation-design-7-v1"]){
    const q=exerciseById[id];
    assert.match(q.prompt,/学習時間と得点.*発表します.*誰に.*条件を二つ.*理由/);
    assert.match(q.answer,/対象学年.*選び方.*希望者.*全校/);
  }
});
test("chapter proof advice names the useful implication and leaves the proof for the pupil",async()=>{
  const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
  const chapter="m1-sets-logic-check-m1-proof-contradiction-choose-";
  const main=exerciseById[chapter+"irrational-reciprocal-1-v1"];
  const retry=exerciseById[chapter+"irrational-reciprocal-2-v1"];
  const key="irrational-fraction:1:2";
  assert.ok(requestedCalculations(main.prompt).has(key));
  assert.ok(calculationKeys(String.raw`$\dfrac{1}{\sqrt{2}}$ が無理数であることを証明しなさい。`).has(key));
  assert.ok(!calculationKeys(String.raw`$\dfrac{2}{\sqrt{2}}$ が無理数であることを証明しなさい。`).has(key));
  for(const q of [main,retry]){
    const repair=localRepairFor(q,[q]);
    assert.ok(calculationKeys(repair.check).has("irrational-fraction:1:7"));
    for(const t of [repair.text,repair.check,repair.answer]){
      const given=calculationKeys(t);
      for(const question of [main,retry]){
        for(const proof of requestedCalculations(question.prompt).keys())
          assert.ok(!given.has(proof),proof);
      }
    }
  }
  const product=exerciseById[chapter+"contradiction-1-v1"];
  assert.match(product.prompt,/a\(b-c\)\\ne0.*b\\ne c/);
  assert.match(product.answer,/b=c.*a\(b-c\)=0.*矛盾/);
  const extremum=i=>exerciseById[chapter+"open-domain-extreme-"+i+"-v1"].steps[0].text;
  assert.match(extremum(1),/正のまま.*小さく/);
  assert.match(extremum(2),/負のまま.*大きく/);
});
test("a retry must require the same construction or demonstration under different conditions",()=>{
  const ex=id=>exerciseById[id];
  const pair=id=>[ex(id),ex("review-"+id)];
  const [a,b]=pair("m3-factorization-limits-10-v1");
  assert.match(a.prompt,/反例を作り.*x\\to0.*\$7\$/);
  assert.match(b.prompt,/x\\to1.*\$-3\$.*作り.*理由/);
  assert.match(b.answer,/-3\(x-1\).*x\\ne1/);
  const [observed,other]=pair("m3-e-and-natural-log-9-v1");
  assert.match(observed.prompt,/100.*b_n=n-100.*値だけ/);
  assert.match(observed.answer,/無限大.*同じ.*証明できません/);
  assert.match(other.prompt,/50.*b_n=2\+\(-1\)\^n.*値だけ/);
  assert.match(other.answer,/1.*3.*交互.*証明できません/);
  const prefix="m3-inverse-derivative-";
  for(const [id,n,y] of [["practice-4",4,16],["review-one-to-one",3,10]]){
    const q=ex(prefix+id+"-v1");
    assert.ok(q.prompt.includes("f(x)="+y));
    assert.ok(q.answer.includes("\\pm "+n));
    assert.match(q.steps[0].text,/入力を一つに決められない/);
  }
});

test("a reuse review expires if the target, source or reference list changes",async()=>{
  const {checkExampleDecisions}=await import("../scripts/example-decisions.mjs");
  const row={question:"q",lesson:"test",subject:"数学",from:"test",source:"eg",stage:"example",earlier:"$x=3$",prompt:"$x$ は？",answer:"$3$",group:"practice",common:[]};
  const bank=new Map([["q",{hints:["h"],steps:[{text:"s"}]}]]);
  const run=(refs,records,auto=[])=>checkExampleDecisions(auto,refs,records,bank);
  const result=run([row],{});
  assert.deepEqual(result.pending,["q"]);
  const records={q:{watch:["test/example/eg"],digest:result.rows[0].digest,decision:"再演習",reason:"同じ結果をもう一度説明する。"}};
  assert.deepEqual(run([row],records).pending,[]);
  for(const change of [{earlier:"$x=2$"},{answer:"$2$"},{source:"other"},{group:"optional"}]){
    const updated=run([{...row,...change}],records);
    assert.deepEqual(updated.pending,["q"]);
    assert.equal(updated.rows[0].reason,null);
  }
  assert.deepEqual(run([row],records,[{...row,source:"extra",common:[{key:"same-task"}]}]).pending,["q"]);
  assert.deepEqual(run([],records).removed,["q"]);
  bank.get("q").hints=["other"];
  assert.deepEqual(run([row],records).pending,["q"]);
});
test("chapter reviews differ from their warm-ups even when old IDs had identical prompts",()=>{
 const copies=exercises.filter(q=>q.formerWarmupCopyOf);
 assert.equal(copies.length,8);
 for(const q of copies){
   const original=exerciseById[q.formerWarmupCopyOf];
   assert.equal(original.lesson,q.lesson);
   assert.equal(q.stage,"review");
   assert.equal(original.stage,"ready");
   assert.equal(q.family,original.family);
   assert.notEqual(exercisePromptKey(original),exercisePromptKey(q),q.id);
   assert.equal(sameReviewSkill(original,q),false,q.id);
   assert.equal(warmupRepairFor(q,original),undefined,q.id);
   assert.ok(sameReviewSkill(q,reviewAlternateFor(q.id)),q.id);
 }
 const integral=exerciseById["review-m3-definite-integrals-check-practice-4-v1"];
 assert.match(integral.prompt,/\\int_\{-3\}\^0.*x\+2/);
 assert.match(integral.answer,/x=-2.*0/);
 const roots=exerciseById["review-m3-between-curves-ready-1-v1"];
 assert.match(roots.prompt,/x\^2=5x/);
 assert.match(roots.answer,/x=0,5/);
});

test("one inverse may not exist, another may have no finite reciprocal slope",()=>{
 for(const [end,re] of [["practice-4",/実数全体で.*入力を一つ/],["review-one-to-one",/実数全体で.*入力を一つ/],
      ["practice-5",/逆関数があります.*f'\(1\)=0/],["review-zero-slope",/逆関数があります.*f'\(1\)=0/]]){
   const q=exerciseById["m3-inverse-derivative-"+end+"-v1"];
   assert.match(localRepairFor(q,[q]).text,re,q.id);
 }
});
