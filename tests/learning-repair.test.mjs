import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import {loadContent} from '../scripts/content-module.mjs';

const {lessons,exercises,exerciseById}=await loadContent('lessons');
const {lessonPath,firstPracticeGroup,practiceForGroup,chapterRemainder}=await loadContent('../lib/lesson-layout');
const {warmupRepairs}=await loadContent('warmup-repairs');
const {preparationChecks,prerequisiteById}=await loadContent('prerequisite-checks');
const {targetPractice}=await loadContent('diagnostic-paths');
const {alternateFor,reviewAlternateFor,stateFor,parseBackup,backupJSON,DAY}=await loadContent('../lib/progress');
const {sameReviewSkill,knownReviewOf,warmupRepairFor}=await loadContent('foundation-links');
const {coordinateTicks}=await loadContent('../lib/coordinate-ticks');
const {coinSimulation,simulateFairCoins}=await loadContent('coin-simulation');
const bySlug=new Map(lessons.map(l=>[l.slug,l]));
const items=Map.groupBy(exercises,q=>q.lesson);
const path=(slug,operation=true)=>lessonPath(bySlug.get(slug),items.get(slug),operation);
const ids=arr=>arr.map(e=>e.id);
const signature=q=>[q.prompt,q.tex??'',...(q.options??[])].join('|').replace(/\\(?:d|t)?frac/g,'frac').replace(/\s/g,'');
const at=Date.now()-2*DAY;
const attempt=(exerciseId,reviewOf)=>({id:'trial',exerciseId,reviewOf,at,method:exerciseById[exerciseId].kind==='paper'?'self':'auto',outcome:'independent'});

test('the target probability, tail and axis are visible before the numerical shortcut',async()=>{
 const {formulaCorrespondence:f}=await loadContent('formula-correspondence');
 const text=(slug,n=0)=>f[slug].steps[n].text;
 assert.match(text('mb-mean-interval'),/95\\%.*信頼区間/);
 assert.match(text('mb-mean-interval',1),/標準正規分布.*95\\%.*-1\.96.*1\.96/);
 assert.match(text('mb-two-sided-test'),/異なる.*有意水準.*5\\%.*左右.*2\.5\\%/);
 assert.match(text('mb-one-sided-test'),/超える.*有意水準.*5\\%.*上側/);
 assert.match(text('mb-binomial-normal',2),/0\.9.*右側.*0\.1841/);
 assert.match(text('mb-proportion-interval'),/合計.*賛成者の人数.*平均.*割合/);
 assert.match(text('m3-disk-volume'),/\$x\$ 軸のまわり/);
});

test('the visible step, without its authoring label, states when the geometric sum shortcut fails',async()=>{
 const {formulaCorrespondence}=await loadContent('formula-correspondence');
 const steps=slug=>formulaCorrespondence[slug].steps;
 const [start,product,division,constant]=steps('mb-geometric-sum');
 assert.match(start.text,/初項 \$1\$.*公比 \$2\$/);
 assert.match(product.text,/次の項.*\$S\$ から \$2S\$ を引く/);
 assert.match(division.text,/初項 \$a\$.*公比 \$r\$.*\$r\\ne1\$/);
 assert.deepEqual(division.formulas,['S_n-rS_n=a-ar^n','S_n=\\frac{a(1-r^n)}{1-r}']);
 assert.match(constant.text,/\$r=1\$.*\$1-r=0\$.*割れ.*\$a\$.*\$n\$/);
 assert.deepEqual(constant.formulas,['S_n=na']);
 assert.match(steps('mb-geometric').at(-1).text,/公比が \$0\$.*第 \$2\$ 項/);
 assert.match(steps('mb-weighted-geometric')[1].text,/\$0-3=-3\$/);
 // Check the text students read. The title and the notes below a step
 // are also MathText. Internal labels and editor goals do not render.
 for(const [slug,lesson] of Object.entries(formulaCorrespondence)){
  for(const item of lesson.steps){
   for(const value of [lesson.title,item.text,item.question,item.condition??lesson.check]){
    if(!value)continue;
    assert.doesNotMatch(value.replace(/\$[^$]*\$/g,''),/[0-9]/,slug+' '+value);
   }
  }
 }
});

test('a comparison using the second example follows its solution, before the new problem',()=>{
 for(const slug of ['m1-quadratics-check','mb-recurrence-check','mb-society-check','mc-vectors-check','mc-conics-check']){
   const order=ids(path(slug).tasks);
   const start=order.indexOf('example-0');
   assert.deepEqual(order.slice(start,start+5),
     ['example-0','guided-0','example-1','operation','guided-1'],slug);
 }
 const order=ids(path('mb-sequences-check').tasks);
 assert.deepEqual(order.slice(0,3),['example-0','operation','guided-0']);
});

test('the moving model checks the worked contacts, extrema and strip order before independent use',()=>{
 for(const [slug,id] of [
   ['m3-unknown-contact','common-intercept'],
   ['m3-applications-check','bounded-extrema'],
   ['m3-integral-applications-check','three-strips']
 ]){
   const lesson=lessons.find(l=>l.slug===slug);
   assert.equal(lesson.examples[0].id,id);
   const order=ids(path(slug).tasks);
   const start=order.indexOf('basics');
   assert.ok(start>=0);
   assert.deepEqual(order.slice(start,start+6),
     ['basics','example-0','operation','guided-0','example-1','guided-1'],slug);
 }
});

test('one curriculum route chooses the exact preparation, application, example and practice order',()=>{
 const checks=[],warm=[];
 for(const l of lessons){
   const {tasks,hasPrep,hasWarmup,warmup,practice,pairs,basicsEntry}=path(l.slug);
   const order=ids(tasks);
   assert.equal(new Set(order).size,order.length,l.slug);
   assert.equal(new Set(tasks.map(t=>t.hash)).size,tasks.length,l.slug);
   const prep=preparationChecks(l.slug);
   assert.equal(hasPrep,!!prep.length);
   assert.equal(hasWarmup,!!warmup.length);
   checks.push(...prep);warm.push(...warmup);
   assert.deepEqual(order.slice(0,order.indexOf(basicsEntry)),[...(hasPrep?['prepare']:[]),...(hasWarmup?['warmup']:[])],l.slug);
   assert.ok(order.indexOf('operation')>order.indexOf(basicsEntry));
   if(l.operationAt){
      const {example,position}=l.operationAt;
      const ref=l.examples.findIndex(e=>e.id===example);
      assert.ok(ref>=0,l.slug);
      assert.equal(order.indexOf('operation'),order.indexOf('example-'+ref)+(position==='after'?1:-1),l.slug+' '+example);
   }
   assert.deepEqual(ids(path(l.slug,false).tasks),order.filter(id=>id!=='operation'));
   assert.ok(order.indexOf('practice')>order.lastIndexOf('operation'),l.slug);
   assert.ok(!practice.some(q=>warmup.includes(q)),l.slug);
   assert.equal(order.at(-1),'help');
   if(l.guidedAfterExamples)for(const [i,group] of pairs.entries()){
      if(group.length)assert.ok(order.indexOf('guided-'+i)>order.indexOf('example-'+i),l.slug);
   }
 }
 assert.equal(checks.length,101);
 assert.equal(warm.length,245);
 const opening=new Set(ids(warm));
 const retained=[...warmupRepairs.keys()].filter(id=>!opening.has(id));
 assert.equal(retained.length,72);
 assert.deepEqual(new Set([...opening,...retained]),new Set(warmupRepairs.keys()));
 for(const id of retained){
   const q=exerciseById[id];
   assert.equal(q.stage,'ready',id);
   const lesson=path(q.lesson);
   assert.ok(![...lesson.practice,...lesson.pairs.flat()].some(x=>x.id===id),id);
 }
 const base=path('logarithm-base-change');
 assert.equal(base.tasks[0].id,'basics');
 assert.equal(base.practice[0].id,'logarithm-base-change-ready-base-change-value-1-v1');
 assert.deepEqual(base.warmup,[]);
 assert.ok(!path('m1-grouping').warmup.some(q=>q.id==='m1-grouping-expand-1-v1'));
 assert.match(exerciseById['m1-inequality-modeling-words-1-v1'].prompt,/x\\ge0/);
 assert.deepEqual(ids(preparationChecks('section-points')),['divide-ratio','coordinate-change']);
});

test('a chapter does not require the same entry question twice',()=>{
 const used=new Map();
 for(const lesson of lessons){
   for(const q of [...preparationChecks(lesson.slug),...path(lesson.slug).warmup]){
     const key=lesson.chapter+'|'+signature(q);
     assert.ok(!used.has(key),lesson.slug+' repeats '+used.get(key)+' '+q.id);
     used.set(key,lesson.slug);
   }
 }
 assert.equal(path('ma-posterior-probability').tasks[0].id,'basics');
 assert.deepEqual(ids(path('ma-expected-profit').tasks).slice(0,2),['prepare','basics']);
 assert.equal(path('m3-chain-rule').tasks[0].id,'warmup');
 assert.equal(path('m3-derivatives-check').tasks[0].id,'basics');
 assert.deepEqual(ids(path('ma-counting-check').warmup),['ma-counting-check-sum-ready-v1','ma-counting-check-product-ready-v1']);
});

test('the unit-circle probe requires choosing the coordinate before the explanation',()=>{
 const q=prerequisiteById.get('trig-coordinate');
 assert.equal(q.lesson,'trig-unit-circle');
 assert.equal(q.repair,'coordinate');
 assert.doesNotMatch(q.prompt,/cos|縦の座標/);
 const [,x,y]=q.prompt.match(/\((-?[\d.]+),(-?[\d.]+)\)/);
 assert.ok(Math.abs(Number(x)**2+Number(y)**2-1)<1e-10);
 assert.equal(q.options[q.correct],'$'+y+'$');
 assert.ok(q.options.includes('$'+x+'$'));
 assert.match(q.explanation,/縦の座標/);
});

test('a warm-up has its own explanation, check and answer with strict typesetting',()=>{
 const parsed=new Set();
 const math=tex=>{
   if(!tex||parsed.has(tex))return;
   katex.renderToString(tex,{throwOnError:true,strict:'error',trust:false});
   parsed.add(tex);
 };
 for(const [id,card] of warmupRepairs){
   const q=exerciseById[id];
   for(const text of [card.title,card.text,card.check,card.answer]){
     assert.ok(text.trim().length,id);
     const parts=text.split('$');
     assert.equal(parts.length%2,1,id);
     for(let i=0;i<parts.length;i++){
       if(i%2)math(parts[i]);else assert.doesNotMatch(parts[i],/\\[a-zA-Z]+|零/,id);
     }
   }
   math(card.tex);
   assert.notEqual(card.check.trim(),q.prompt.trim(),id);
   assert.notEqual(card.answer.trim(),card.check.trim(),id);
 }
});

test('a diagnostic about one action cannot send pupils to a broader set of questions',()=>{
 for(const [id,repair,check] of [
   ['common-letter','letter-factor',/x\^2-7x/],
   ['congruent-order','vertex-order',/対応する頂点/],
   ['cosine-sign','cosine-sign',/符号/],
   ['coordinate-change','differences',/横と縦の変化/],
 ]){
   const probe=prerequisiteById.get(id);
   assert.equal(probe.repair,repair);
   assert.match(bySlug.get(probe.lesson).supplements.find(r=>r.id===repair).check,check);
   assert.deepEqual(targetPractice(probe),[]);
 }
 const ratio=prerequisiteById.get('divide-ratio');
 assert.ok(targetPractice(ratio).every(q=>q.prompt.includes('分け')));
});

test('the first chapter route checks each selected decision and has compatible alternates',()=>{
 let chapters=0,starters=0;
 for(const lesson of lessons){
   const start=firstPracticeGroup(lesson),{practice}=path(lesson.slug);
   assert.deepEqual(practiceForGroup(lesson,'all',practice),practice);
   if(start==='all'){assert.ok(!lesson.slug.endsWith('-check'),lesson.slug);continue;}
   const core=practiceForGroup(lesson,start,practice);
   chapters++;starters+=core.length;
   assert.ok(core.length>=2&&core.length<=5,lesson.slug);
   assert.equal(new Set(ids(core)).size,core.length);
   const previous=new Set(lessons.filter(l=>l.slug!==lesson.slug&&l.chapter===lesson.chapter)
       .flatMap(l=>[...items.get(l.slug),...l.examples]).map(signature));
   for(const q of core){
     assert.ok(!previous.has(signature(q)),q.id+' is an exact copy');
     const alt=reviewAlternateFor(q.id);
     assert.ok(alt&&sameReviewSkill(q,alt),q.id);
     assert.notEqual(signature(q),signature(alt),q.id);
     assert.equal(knownReviewOf(q.id,alt,exercises),q.id);
   }
   if(lesson.practiceGroups){
     assert.deepEqual(ids(core),lesson.practiceGroups.map(g=>g.exerciseIds[0]));
     for(const g of lesson.practiceGroups){
       assert.deepEqual(ids(practiceForGroup(lesson,g.id,[...practice].reverse())),g.exerciseIds);
     }
   }
 }
 assert.deepEqual([chapters,starters],[42,147]);
});

test('chapter examples and guided tasks give a fresh situation across lesson stages, including retries',()=>{
 // Ignore changes of TeX style, white space and options around the same prompt.
 const key=({prompt,tex=''})=>(prompt+tex).replace(/\\(?:d|t)?frac/g,'frac').replace(/[\s$]/g,'');
 const chapters=new Set(lessons.filter(l=>firstPracticeGroup(l)!=='all').map(l=>l.slug));
 const other=new Set(lessons.filter(l=>!chapters.has(l.slug)).flatMap(l=>l.examples.map(key)));
 const own=Map.groupBy(Object.values(exerciseById),e=>e.lesson);
 for(const [slug,qs] of own)if(!chapters.has(slug))for(const q of qs)other.add(key(q));
 let examples=0,guides=0;
 for(const slug of chapters){
   const sample=bySlug.get(slug).examples,qs=own.get(slug);
   const guided=qs.filter(q=>q.stage==='guided');
   const pending=new Set(qs.filter(q=>['practice','review'].includes(q.stage)).map(key));
   const seen=new Set();
   for(const q of [...sample,...guided]){
     const id=slug+' '+(q.id??q.prompt);
     assert.ok(!other.has(key(q)),id+' repeats a regular lesson');
     assert.ok(!pending.has(key(q)),id+' gives away a chapter question');
     assert.ok(!seen.has(key(q)),id+' repeats a chapter example');
     seen.add(key(q));
   }
   examples+=sample.length;
   guides+=guided.length;
 }
 assert.deepEqual([chapters.size,examples,guides],[42,84,84]);
});

test('past backup records survive, but a later application cannot prove a warm-up skill',()=>{
 const warm=[...warmupRepairs.keys()];
 const legacy=warm.find(id=>{
   const application=alternateFor(id),original=exerciseById[id];
   return application&&application.kind===original.kind&&!sameReviewSkill(original,application);
 });
 assert.ok(legacy);
 const later=alternateFor(legacy);
 const raw=attempt(later.id,legacy);
 const history=parseBackup(backupJSON([raw]));
 assert.deepEqual(history,[raw]);
 assert.equal(knownReviewOf(legacy,later,exercises),undefined);
 assert.equal(stateFor(legacy,history).needsHelp,true);
 assert.equal(stateFor(legacy,history).retained,false);
 for(const id of warm){
   const alt=reviewAlternateFor(id);
   assert.ok(alt,id+" must have a distinct review of the prerequisite");
   assert.equal(alt.kind,exerciseById[id].kind);
   assert.equal(alt.stage,'review');
   assert.equal(knownReviewOf(id,alt,exercises),id);
   assert.equal(stateFor(id,[attempt(alt.id,id)]).needsHelp,false);
 }
});

test('different IDs for the same stem do not provide another independent problem',()=>{
 let tested=0;
 for(const lesson of lessons){
  const bank=items.get(lesson.slug);
  for(const q of bank)for(const alt of bank){
   if(q.id===alt.id||q.family!==alt.family||q.kind!==alt.kind||alt.stage!=='review'&&alt.stage!=='practice')continue;
   if(signature(q)===signature(alt)){
    assert.equal(sameReviewSkill(q,alt),false,q.id);
    continue;
   }
   if(!warmupRepairs.has(q.id)||!sameReviewSkill(q,alt))continue;
   const guide=warmupRepairFor(alt,q);
   assert.equal(guide,warmupRepairs.get(q.id),alt.id);
   assert.notEqual(signature(alt),signature({prompt:guide.check}),alt.id);
   tested++;
  }
 }
 assert.ok(tested>=112);
 const original=exerciseById['ma-probability-check-ready-1-v1'];
 const copy=exerciseById['ma-probability-check-ma-events-die-event-8-v1'];
 assert.notEqual(reviewAlternateFor(original.id,[attempt(reviewAlternateFor(original.id).id,original.id)]).id,copy.id);
 assert.equal(warmupRepairFor(copy,original),undefined);
 assert.equal(stateFor(original.id,[attempt(original.id),{...attempt(copy.id,original.id),id:'second',at:Date.now()}]).retained,false);
});

test('numeric tick labels yield to the plotted point and stay on the same coordinate',()=>{
 const grid={left:60,right:260,top:40,bottom:240};
 const args={width:320,height:280,size:18,grid,horizontal:[{value:2,at:160}],vertical:[{value:-1.5,at:175}]};
 const below=coordinateTicks({...args,occupied:[]});
 const above=coordinateTicks({...args,occupied:[{left:152,right:168,top:248,bottom:268}]});
 assert.equal(above[0].x,below[0].x);
 assert.ok(above[0].y<grid.top && below[0].y>grid.bottom);
 assert.equal(above[1].anchor,'end');
 assert.ok(above[1].x<grid.left);
 assert.deepEqual(above[1],below[1]);
});

test('counterexamples and boundary conditions in the corrected math I and II problems',()=>{
 const integer=exerciseById['m1-sets-elements-integer-recognition-1-v1'];
 assert.match(integer.answer,/-1,0,1/);
 assert.match(exerciseById['m1-condition-negation-compare-1-v1'].prompt,/\$4\$ は \$4\$ 以下/);
 const negations=items.get('m1-condition-negation').filter(q=>q.family==='boundary');
 assert.ok(negations.length);
 for(const q of negations)assert.ok(!q.steps.some(s=>s.text===q.hints[0]),q.id);
 const vertex=exerciseById['circle-tangents-practice-tangent-at-point-1-v1'];
 assert.match(vertex.prompt,/T\(4,0\)/);
 assert.match(vertex.answer,/x=4/);
 const exterior=exerciseById['circle-tangents-practice-tangents-from-point-1-v1'];
 assert.equal(5*(4/3)/Math.hypot(1,4/3),4);
 assert.match(exterior.answer,/\\pm\\frac\{4\}\{3\}/);
 const crossings=bySlug.get('derivative-applications').supplements.find(h=>h.id==='crossings');
 assert.match(crossings.text,/x\^3-48x\+128/);
 assert.match(crossings.text,/-8,4/);
 // Factoring is an identity. The equation must be visible before counting roots.
 assert.match(crossings.text,/\$f\(x\)=0\$[^。]*解/);
 assert.match(crossings.tex,/^f\(x\)=0\\iff\s*\(x-4\)\^2\(x\+8\)=0$/);
 const chapter=bySlug.get('chapter-six-check').supplements;
 for(const id of ['equations-and-inequalities','recall-equation-root-count']){
  const note=chapter.find(h=>h.id===id);
  assert.match(note.text,/\$f\(x\)=0\$.*\$y=f\(x\)\$.*共有点/,id);
 }
 const shared=bySlug.get('circle-common-chord').supplements.find(h=>h.id==='check-shared');
 assert.match(shared.text,/左辺が等しい.*一方.*両方/);
 assert.match(shared.text,/代入.*異なる実数解/);
 for(const x of [-8,4])assert.equal(x**3-48*x+128,0);
 assert.equal(3*4**2-48,0);
 // The follow-up uses derivative signs, and no factored form of g supplies its zeros.
 assert.match(crossings.check,/g\(x\)=x\^3\+3x\^2-24x-30/);
 assert.match(crossings.check,/g'\(x\)=3\(x\+4\)\(x-2\)/);
 const g=x=>x**3+3*x**2-24*x-30;
 for(const x of [-7,-4,2,5])assert.ok(crossings.answer.includes(`g(${x})=${g(x)}`));
 assert.match(crossings.answer,/増加、減少、増加.*符号.*\$3\$ 個/);
 // Neither review polynomial nor its factored form belongs in the reminder.
 assert.doesNotMatch(JSON.stringify(crossings),/x\^3-3x[+-]2(?!\d)|\(x[+-]1\)\^2\(x[+-]2\)/);
 for(const x of [-2,1])assert.equal(x**3-3*x+2,0);
 for(const x of [-2,4])assert.equal(x**3-12*x-16,0);
 const check=i=>exerciseById['chapter-two-check-'+i+'-v1'];
 assert.equal(check(4).correct,-1);
 const discriminant=(a,b,c)=>b*b-4*a*c;
 assert.ok(discriminant(2,-4,3)<0);
 assert.equal(check(7).correct,2);
 assert.equal(check(8).correct,12/3);
 assert.equal(check(10).correct,(-2)**3-2*(-2)+1);
 const polynomial=x=>x**3-3*x+2;
 assert.notEqual(polynomial(2),0);
 assert.equal(check(11).correct,1);
 assert.match(exerciseById['common-logarithm-practice-decimal-boundary-4-v1'].answer,/\$3\$/);
 assert.equal(Math.ceil(9*Math.log10(2)),3);
 const F=x=>x**3/3-x**2/2;
 const area=F(0)-F(1)+F(3)-F(1);
 assert.ok(Math.abs(area-29/6)<1e-10);
 assert.match(exerciseById['chapter-seven-check-practice-between-split-1-v1'].answer,/\\frac\{29\}\{6\}/);
 const signed=items.get('definite-integrals').filter(q=>q.family==='signed-value');
 assert.equal(signed.length,5);
 assert.ok(signed.every(q=>q.repair==='signed'));
});

test('the pictured and calculated coin experiment starts counting at the observed boundary',()=>{
 const {counts,trials}=coinSimulation;
 assert.deepEqual(counts,simulateFairCoins());
 assert.equal(counts.reduce((a,b)=>a+b,0),trials);
 assert.deepEqual(counts.slice(9),[99,11]);
 assert.equal(counts.slice(9).reduce((a,b)=>a+b,0),110);
 const tail=exercises.filter(q=>q.family.endsWith('simulation-tail'));
 assert.equal(tail.length,9);
 const observed=new Set();
 const [example,decision]=bySlug.get('m1-hypothesis-thinking').examples;
 const lower=counts.slice(0,3),totalBelow=lower.reduce((a,b)=>a+b,0);
 assert.match(example.prompt,/表が同じかさらに少ない/);
 assert.match(example.prompt,/表は \$2\$ 回/);
 assert.equal(example.steps[0].drawing.task.mode,"lower");
 assert.ok(example.prompt.includes(`\\text{組数}&${lower.join("&")}&${trials-totalBelow}`));
 assert.equal(example.steps[0].tex,`${lower.join("+")}=${totalBelow}`);
 assert.ok(example.steps.at(-1).tex.includes(`\\frac{${totalBelow}}{${trials}}`));
 assert.match(decision.prompt,/少ない側/);
 assert.ok(decision.prompt.includes(`$${totalBelow}$`));
 assert.ok(decision.steps[0].tex.endsWith(`${totalBelow/100}\\%>5\\%`));
 for(const q of tail){
  const n=Number(q.prompt.match(/実際には表が \$(\d+)\$ 回/)[1]);
  observed.add(n);
  const low=counts.slice(0,n).reduce((a,b)=>a+b,0);
  const high=counts.slice(n+1).reduce((a,b)=>a+b,0);
  const columns=[`0\\sim${n-1}`,n,...(n===10?[]:[n===9?10:`${n+1}\\sim10`])];
  const frequencies=n===10?[low,counts[n]]:[low,counts[n],high];
  assert.ok(q.prompt.includes(`\\text{回数}&${columns.join('&')}\\\\\\text{組数}&${frequencies.join('&')}\\end{array}`),q.id);
  const total=counts[n]+high;
  const result=`\\frac{${total}}{${trials}}`;
  assert.ok(q.steps.some(s=>s.text.includes(result)),q.id);
  assert.equal(q.answer,`$${result}=${total/100}\\%$。`,q.id);
  assert.equal(q.answerInSteps,true,q.id);
  assert.ok(q.steps.at(-1).text.includes(total/100+'\\%'),q.id);
  assert.match(q.steps.at(-1).text,/推定値/);
 }
 assert.deepEqual([...observed].sort((a,b)=>a-b),[4,5,6,7,8,10]);
 assert.equal(exercises.filter(q=>q.stage==='review'&&/-data-(count|order)-2-v1$/.test(q.id)).length,28);
});

test('a single conclusion keeps the comparison, the units and the limits of the inference',()=>{
 const families=new Map();
 for(const q of exercises){
  const {id,family,prompt,answer}=q;
  const end=q.steps.at(-1).text;
  let key;
  if((q.lesson==='jr-prime-factors'||q.lesson==='jr-numbers-check')&&/(^|-)gcd$/.test(family)){
   key='gcd';
   const [a,b]=[...prompt.matchAll(/\$(\d+)\$/g)].map(m=>+m[1]);
   const d=Array.from({length:Math.min(a,b)},(_,i)=>i+1).filter(n=>a%n===0&&b%n===0).at(-1);
   assert.ok(end.includes('$'+d+'$')&&end.includes('両方を割り切る')&&end.includes('最大'),id);
  }else if(family.endsWith('simulation-decision')&&prompt.includes('該当は')){
   key='decision';
   const [,total,count]=prompt.match(/\$(\d+)\$ 組中、該当は \$(\d+)\$/);
   const pct=100*count/total;
   assert.ok(end.includes(pct+'\\%'+(pct<=5?'\\le ':'>')+'5\\%'),id);
   assert.match(end,pct<=5?/偶然.*誤りとは断定できません/:/見逃す.*正しいとも断定できません/);
   assert.equal(answer,end,id);
  }else if(family.endsWith('opening-width')&&prompt.includes('$x=1$')){
   key='width';
   assert.equal(answer,end,id);
   assert.match(end,/x=1.*絶対値.*狭/);
  }else if(family.endsWith('shift-equation')&&prompt.includes('平行移動したグラフ')){
   key='shift';
   assert.doesNotMatch(end,/[xy]\+0/);
   assert.ok(answer.split('$').filter((_,i)=>i%2).every(tex=>end.includes('$'+tex+'$')),id);
  }else if(family.endsWith('rectangle-maximum')&&prompt.includes('辺の長さと最大面積')){
   key='area';
   assert.ok(answer.split('$').filter((_,i)=>i%2).every(tex=>end.includes('$'+tex+'$')),id);
   assert.match(end,/範囲内.*二辺.*最大/);
  }else if(family.endsWith('time-height')&&prompt.includes('教材用のモデル')){
   key='time';
   assert.ok(answer.split('$').filter((_,i)=>i%2).every(tex=>end.includes('$'+tex+'$')),id);
   assert.match(end,/期間内.*秒.*メートル/);
  }
  if(key){
   assert.equal(q.answerInSteps,true,id);
   families.set(key,(families.get(key)??0)+1);
  }
 }
 assert.deepEqual(Object.fromEntries(families),{decision:9,gcd:13,width:8,shift:12,area:8,time:8});
 // Here the interval was earlier in the working. Keep it with the model.
 const model=exerciseById['m1-quadratic-model-rectangle-model-1-v1'];
 assert.ok(!model.answerInSteps);
 assert.match(model.answer,/0<x<8/);
});

test('the diagram occupies one meaningful place and going back visits the same decision',async()=>{
 const {exampleFrame,illustratedStep}=await loadContent('../lib/example-diagram-order');
 const {distinctSteps}=await loadContent('../lib/step-heading');
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {default:Diagram}=await loadDisplay('ExampleDiagram');
 const {createElement}=await import('react');
 const {renderToStaticMarkup}=await import('react-dom/server');
 const {stepPicture,comparisonPictures}=await loadDisplay("StepPicture");
 let paired=0,attached=0;
 for(const {slug,examples} of lessons)for(const [index,e] of examples.entries()){
  const comparisons=comparisonPictures(e.steps,e.id??index);
  if(comparisons){
   attached++;
   paired++;
   const read=distinctSteps(e.steps);
   assert.equal(illustratedStep(slug,index),undefined,slug);
   assert.deepEqual([...comparisons.keys()],read.flatMap((s,i)=>s.drawing?[i]:[]),slug);
   for(const [i,node] of comparisons){
    const html=renderToStaticMarkup(node);
    assert.match(html,/<svg\b/,slug);
    assert.doesNotMatch(html,/math-error|katex-error/,slug);
    const f=exampleFrame(read.length,0,0,false,i+1);
    assert.equal(f.step,i);
    assert.equal(f.last,i===read.length-1);
    if(i)assert.equal(f.back,i);
   }
   continue;
  }
  const picture=stepPicture(e.steps,e.id??index);
  if(picture){
   attached++;
   assert.equal(illustratedStep(slug,index),undefined,slug+" has a second, obsolete diagram");
  }
  const after=picture?.after??illustratedStep(slug,index);
  if(after===undefined)continue;
  const label=slug+' #'+(index+1);
  const length=distinctSteps(e.steps).length;
  assert.ok(after>0&&after<=length,label);
  const html=renderToStaticMarkup(picture?.node??createElement(Diagram,{slug,index,exampleId:e.id}));
  assert.match(html,/<svg\b|<table\b|class="m1alg-number-lines"/,label);
  assert.doesNotMatch(html,/math-error|katex-error/,label);
  paired++;
  for(const combine of [true,false]){
   const frame=n=>exampleFrame(length,1,after,combine,n);
   const seen=[];
   for(let f=frame(1);;f=frame(f.forward)){
    assert.ok(f.current<=length+1,label);
    if(seen.length){
     const prev=seen.at(-1);
     assert.equal(f.back,prev.current,label);
     assert.ok(f.progress>prev.progress,label);
    }
    seen.push(f);
    if(f.last)break;
   }
   assert.deepEqual(seen.filter(f=>f.diagram===null).map(f=>f.step),Array.from({length},(_,i)=>i),label);
   assert.deepEqual(seen.filter(f=>f.paired||f.diagram!==null).map(f=>f.step),[after-1],label);
   assert.equal(seen.at(-1).progress,1,label);
   // A narrow-screen figure becomes part of the same step on rotation.
   if(combine)assert.deepEqual(frame(after+1),frame(after),label);
  }
 }
 assert.equal(attached,587);
 assert.equal(paired,656);
});

test('several consecutive visual steps are always distinct',async()=>{
 const {exampleFrame}=await loadContent('../lib/example-diagram-order');
 const frames=Array.from({length:6},(_,i)=>exampleFrame(3,3,1,true,i+1));
 assert.deepEqual(frames.map(f=>f.diagram),[null,0,1,2,null,null]);
 assert.deepEqual(frames.map(f=>f.step),[0,0,0,0,1,2]);
 assert.deepEqual(frames.map(f=>f.last),[false,false,false,false,false,true]);
});

test('a labelled result follows its calculation, while a construction can guide the first step',async()=>{
 const {illustratedStep}=await loadContent('../lib/example-diagram-order');
 const cases={
  'm3-domain-range':[null,1],           // attain height one even with one endpoint excluded
  'm3-composition-domain':[2,2],     // keep the domain when simplifying the formula
  'm3-inverse-functions':[3,3],       // points after reversing the two coordinates
  'm3-graph-equations':[null,null],      // the inequality has two successive views
  'm3-limit-and-value':[2,1],         // the plotted value five is the original one
  'm3-implicit-derivative':[3],        // evaluate −x/y at the point
  'm3-unknown-contact':[3],           // two tangent lines after finding t
  'm3-tangent-at-point':[3], 'm3-normal-line':[3,2],
  'm3-linear-approximation':[2],       // compare the tangent before squaring to check the error
  'm3-curve-sketch':[3,2],
  'm3-displacement-distance':[null,2],
  'm3-antiderivative-constant':[2], 'm3-integral-bounds':[2,2],
  'm3-parametric-derivative':[null,null], // the tangent is now constructed with the rates
  'circle-completing-square':[3,2], 'point-distance':[1,null], 'line-equations':[null,2], 'parallel-perpendicular':[2,null], 'm3-disk-volume':[null,1], 'm3-washer-volume':[null,1]
 };
 for(const [slug,positions] of Object.entries(cases)){
  for(const [index,n] of positions.entries()){
   assert.equal(illustratedStep(slug,index)??null,n,slug+' #'+(index+1));
  }
 }
 for(const [slug,mode,i] of [["m3-domain-range","domain",1],["m3-graph-equations","equation",2]]){
  const steps=lessons.find(l=>l.slug===slug).examples[0].steps;
  assert.equal(steps[i].drawing.kind,"root-graph");
  assert.equal(steps[i].drawing.task.mode,mode);
  assert.ok(steps.slice(0,i).every(s=>!s.drawing));
 }
 // Per-step diagrams accompany the decision. The quadrant has to be
 // identified before selecting a root, not after the answer is known.
 const {distinctSteps}=await loadContent('../lib/step-heading');
 for(const [i,e] of lessons.find(l=>l.slug==='mc-polar-equation').examples.entries()){
  const steps=distinctSteps(e.steps);
  assert.equal(steps[i].drawing.task.mode,i?'diameter':'abscissa');
  if(i){
   assert.match(steps[0].tex,/x-3/);
   assert.match(steps[2].text,/原点/);
  }
 }
 for(const e of lessons.find(l=>l.slug==='mc-hyperbola').examples){
  const steps=distinctSteps(e.steps);
  assert.deepEqual(steps.map(s=>s.drawing?.task.view),[undefined,'focus','lines']);
  assert.match(steps[1].tex,/sqrt/);
  assert.match(steps[2].tex,/pm.*frac/);
 }
 for(const e of lessons.find(l=>l.slug==='mc-ellipse').examples){
  const steps=distinctSteps(e.steps);
  assert.deepEqual(steps.map(s=>s.drawing?.task.mode),[undefined,'ellipse']);
  assert.match(steps[1].tex,/OF_2.*sqrt/);
 }
 for(const [slug,where] of Object.entries({'trig-double-half':[2,1],'trig-synthesis':[2,3,3]})){
  const exercises=lessons.find(l=>l.slug===slug).examples;
  assert.equal(exercises.length,where.length);
  for(const [i,expected] of where.entries()){
   assert.equal(illustratedStep(slug,i),undefined);
   const steps=distinctSteps(exercises[i].steps);
   assert.deepEqual(steps.flatMap((s,j)=>s.drawing?[j+1]:[]),[expected]);
   assert.ok(expected<steps.length);
  }
 }
 for(const [i,e] of lessons.find(l=>l.slug==='ma-power-of-point').examples.entries()){
  assert.equal(illustratedStep('ma-power-of-point',i),undefined);
  assert.equal(e.steps[0].drawing.kind,'power-of-point');
  assert.doesNotMatch(e.prompt,/PD=|PT=/);
 }
 assert.equal(illustratedStep('ma-inscribed-angle',0),undefined);
 const inscribed=lessons.find(l=>l.slug==='ma-inscribed-angle').examples[0];
 assert.doesNotMatch(inscribed.prompt,/62/);
 assert.equal(inscribed.steps[0].drawing.kind,'angle-arcs');
 for(const slug of ['ma-circle-tangent','ma-tangent-chord']){
  for(const [i,e] of lessons.find(l=>l.slug===slug).examples.entries()){
   assert.equal(illustratedStep(slug,i),undefined);
   assert.equal(e.steps[0].drawing.kind,'tangent-contact');
   assert.doesNotMatch(e.prompt,/PU=|116/);
  }
 }
});

test('continued chapter practice shows unseen questions first without transferring credit',()=>{
 const chapter='jr-numbers-check';
 const {practice}=path(chapter);
 const core=practiceForGroup(bySlug.get(chapter),'core',practice);
 const extra=practice.filter(q=>!core.includes(q));
 const seen=attempt('jr-signed-add-add-2-v1');
 const history=[seen,...core.map(q=>attempt(q.id))];
 assert.equal(extra[0].prompt,exerciseById[seen.exerciseId].prompt);
 const queue=chapterRemainder(practice,history,exerciseById);
 assert.equal(queue[0].id,extra[1].id);
 assert.ok(queue.indexOf(extra[0])>queue.indexOf(extra[1]));
 assert.deepEqual(ids(queue).sort(),ids(extra).sort());
 assert.equal(stateFor(extra[0].id,history).label,'未回答');
 const parent=extra[0];
 const alt=extra.find(q=>q.id!==parent.id&&q.family===parent.family&&sameReviewSkill(parent,q));
 assert.ok(alt);
 assert.equal(knownReviewOf(parent.id,alt,exercises),parent.id);
 const variant=attempt(alt.id,parent.id);
 const afterReview=chapterRemainder(extra,[variant],exerciseById);
 assert.ok(afterReview.includes(alt)&&!afterReview.includes(parent));
 assert.equal(afterReview.at(-1),alt);
 assert.equal(stateFor(alt.id,[variant]).label,'未回答');
 const base={...extra[0],id:'diagram-1',juniorDiagram:{kind:'circle',angle:65,side:'left'}};
 const other={...base,id:'diagram-2',juniorDiagram:{...base.juniorDiagram,angle:35}};
 const anotherKind={...base,id:'number',kind:'number'};
 const repeat={...base,id:'repeat'};
 assert.deepEqual(ids(chapterRemainder([repeat,other,anotherKind],[{exerciseId:base.id}],{[base.id]:base})),
  [other.id,anotherKind.id,repeat.id]);
 for(const l of lessons.filter(l=>firstPracticeGroup(l)==='core')){
  const bank=path(l.slug).practice;
  const attempts=bank.filter((_,i)=>i%3===0).map(q=>attempt(q.id));
  const original=ids(bank);
  const ordered=chapterRemainder(bank,attempts,exerciseById);
  assert.deepEqual(ids(ordered).sort(),ids(bank.filter((_,i)=>i%3)).sort(),l.slug);
  assert.deepEqual(ids(bank),original,l.slug+' keeps the authored order');
 }
});

test('a repeated calculation result costs no extra press and never swallows a unit or condition',async()=>{
 const {distinctSteps}=await loadContent('../lib/step-heading');
 const answer=(text)=>({title:'答え',text});
 const add={title:'足す',text:'$2+4=6$。'};
 const pure=answer('$6$。');
 assert.deepEqual(distinctSteps([add,pure]),[add]);
 for(const ending of ['です。',' です。',' となります。']){
  const spoken={...add,text:'和は $2+4=6$'+ending};
  assert.deepEqual(distinctSteps([spoken,pure]),[spoken]);
  const more=answer('$6$ 人。');
  assert.deepEqual(distinctSteps([spoken,more]),[spoken,more]);
  const different={...spoken,text:'$2+4=6$ ではありません。'};
  assert.deepEqual(distinctSteps([different,pure]),[different,pure]);
 }
 assert.deepEqual(distinctSteps([add,answer('$6$ 人。')]),[{...add,text:'$2+4=6$ 人。'}]);
 const count={title:'並べる',text:'異なる本です。',tex:'3!=6'};
 assert.deepEqual(distinctSteps([count,answer('$6$ 通り。')]),[{...count,tex:'3!=6\\;(\\text{通り})'}]);
 for(const conclusion of [answer('$16$。'),answer('$6$（$x>0$ のとき）。'),
  answer('$6$。どちらも満たすためです。'),answer('$\\frac{12}{2}$。'),
  answer('$6$ と $-6$。'),{...pure,title:'答えと確認'},{...pure,tex:'6'}]){
  assert.deepEqual(distinctSteps([add,conclusion]),[add,conclusion]);
 }
 for(const text of ['$4+2=6$ 人。','$4+2=6$ ではありません。','$x>=6$。','$x\\ne 6$。','$16$。','$6^2$。']){
  const first={...add,text};
  assert.deepEqual(distinctSteps([first,pure]),[first,pure]);
 }
 assert.deepEqual(distinctSteps([add,pure,{title:'検算',text:'$6-2=4$。'}]).length,3);
 let merged=0,units=0;
 for(const q of [...exercises,...lessons.flatMap(l=>l.examples)]){
  const out=distinctSteps(q.steps);
  assert.deepEqual(distinctSteps(out),out,q.id);
  const last=q.steps.at(-1),terminal=out.at(-1);
  if(q.steps.length<2||last.title!=='答え'||last===terminal||last.text===terminal.text)continue;
  const m=/^\$([^$]+)\$(?:\s*(人|通り|円|メートル))?。?$/.exec(last.text.trim());
  if(!m)continue;
  merged++;
  const text=terminal.text+(terminal.tex??'');
  assert.ok(text.includes(m[1]),q.id);
  if(m[2]){assert.ok(text.includes(m[2]),q.id);units++;}
  if(terminal.tex)katex.renderToString(terminal.tex,{throwOnError:true,strict:'ignore'});
 }
 assert.ok(merged>0&&units>0);
});

test('the difference of two displacements reaches the head of the first vector from the head of the second',()=>{
 const qs=exercises.filter(q=>q.lesson==='mc-vector-sum'||q.family.startsWith('mc-vector-sum-'))
  .filter(q=>q.prompt.includes('\\vec a-\\vec b'));
 assert.ok(qs.some(q=>q.lesson==='mc-vector-sum')&&qs.some(q=>q.lesson!=='mc-vector-sum'));
 for(const q of qs){
  const [a,b]=[...q.prompt.matchAll(/\((-?\d+),(-?\d+)\)/g)].map(m=>[+m[1],+m[2]]);
  const delta=`(${a[0]-b[0]},${a[1]-b[1]})`;
  assert.ok(q.answer.includes(delta),q.id);
  assert.ok(q.steps.some(s=>s.text.includes(delta)),q.id);
  assert.match(q.steps.map(s=>s.text).join(''),/\\vec b\$ の終点から \$\\vec a\$ の終点/);
 }
});

test('signed integrals and geometric areas sometimes agree and sometimes differ',()=>{
 const questions=items.get('definite-integrals').filter(q=>q.family==='signed-value');
 const signs=questions.filter(q=>q.prompt.includes('面積に等しいか'));
 assert.equal(signs.length,5);
 const positive=signs.find(q=>q.tex.includes('x+2'));
 assert.match(positive.answer,/どちらも.*\\frac52/);
 assert.equal((2+3)/2,5/2);
 const crossing=signs.find(q=>q.tex.includes('_{-1}^{1} x'));
 assert.match(crossing.answer,/定積分は \$0\$.*面積.*\$1\$/);
 for(const q of signs)assert.match(q.steps.at(-1).text,/下|上|負/);
 const points=x=>x-2*x*x;
 const primitive=x=>x*x/2-2*x*x*x/3;
 assert.ok(points(.25)>0&&points(.50)===0&&points(.75)<0);
 const left=primitive(.5)-primitive(0),right=primitive(.5)-primitive(1);
 const split=exerciseById['area-between-curves-guided-between-split-1-v1'];
 assert.match(split.prompt,/y=x.*y=2x\^2/);
 assert.equal(Math.round(24*left),1);
 assert.equal(Math.round(24*right),5);
 assert.ok(Math.abs(left+right-1/4)<1e-12);
 assert.match(split.answer,/S=\\frac14/);
 assert.match(split.steps[1].tex,/x-2x\^2.*2x\^2-x/);
});

test('rebuild side ratios and explain the limit of an average in practice and review',()=>{
 for(const stage of ['practice','review']){
  const shapes=items.get('m1-special-angles').filter(q=>q.stage===stage&&q.family==='derive-special');
  for(const shape of ['正三角形','正方形']){
   const q=shapes.find(q=>q.prompt.includes(shape));
   assert.ok(q);
   const side=Number(q.prompt.match(/一辺 \$(\d+)\$/)[1]);
   const equilateral=shape==='正三角形';
   const multiplier=equilateral?side/2:side;
   const radical=equilateral?3:2;
   assert.equal(multiplier**2*radical,equilateral?side**2-(side/2)**2:2*side**2);
   assert.ok(q.steps[0].text.includes(multiplier+'\\sqrt'+radical));
   assert.ok(q.answer.includes('\\frac{\\sqrt'+radical+'}{2}'));
   assert.doesNotMatch(q.prompt,/\\sqrt/);
  }
 }
 const short=exercises.filter(q=>q.family.endsWith('ftc')&&q.prompt.includes('短い区間の平均'));
 assert.equal(short.length,5);
 for(const q of short){
   const x=Number(q.prompt.match(/F'\((\d+)\)/)[1]);
   const [working,result]=q.steps;
   assert.match(working.text,/h\\ne0.*差商.*平均.*h<0/);
   assert.match(result.text,/連続.*平均/);
   const value=q.prompt.includes('\\cos')?'\\cos1':q.prompt.includes('e^')?String(Math.exp(x*x)):
      String(q.prompt.includes('3t')?3*x*x-1:x*x+1);
   assert.ok(result.text.includes("F'("+x+")="+value),q.id);
 }
});

test('an introductory note belongs to one passage and always travels with that passage',async()=>{
 const {readingPassages,readingReminders}=await loadContent('reading-passages');
 const {expectedIntroduction}=await import('../scripts/lesson-introduction.mjs');
 const f=lesson=>readingPassages(lesson.slug,lesson.introduction,lesson.rule);
 for(const lesson of lessons){
   const passages=f(lesson);
   assert.ok(passages.every(step=>step.text&&!step.text.includes('undefined')),lesson.slug);
   assert.ok(!passages.some(step=>/^このページの数値・調査例|^数値と調査例は教材用|^無限遠で使う/.test(step.text)),lesson.slug);
   const first=passages[0];
   assert.ok(first.text.length);
 }
 for(const [slug,rules] of Object.entries(readingReminders)){
   const lesson=bySlug.get(slug);
   const stages=f(lesson);
   assert.equal(expectedIntroduction(lesson,path(slug).basicsEntry).mode,'passage',slug+' has no isolated paragraphs');
   for(const item of rules){
     const matched=stages.filter(s=>s.text.startsWith(item.opening));
     assert.equal(matched.length,1,slug+' '+item.opening);
     assert.ok(item.context&&!matched[0].text.includes(item.context),slug);
     assert.equal(matched[0].context,item.context);
     for(const expr of item.context.matchAll(/\$([^$]+)\$/g))katex.renderToString(expr[1],{strict:'error',throwOnError:true});
   }
   assert.equal(stages.filter(s=>s.context).length,rules.length,slug);
   const reversed=readingPassages(slug,[...lesson.introduction].reverse(),lesson.rule);
   for(const p of stages)assert.equal(reversed.find(a=>a.text===p.text).context,p.context,slug);
 }
 const even=f(bySlug.get('m3-integral-symmetry'));
 assert.ok(!even[1].context&&even[1].text.includes('連続'));
 assert.match(even[2].context,/連続/);
 assert.equal(even[3].context,undefined);
 const mvt=f(bySlug.get('m3-mean-value-theorem'));
 assert.ok(!mvt[1].context&&mvt[1].text.includes('微分可能'));
 assert.match(mvt[2].text,/f\(b\)-f\(a\)/);
 assert.match(f(bySlug.get('jr-pythagoras'))[1].text,/a\^2\+b\^2=c\^2/);
 const sd=f(bySlug.get('m1-standard-deviation'))[0].text;
 assert.ok(sd.includes('\\sqrt{25}=5'));
 assert.doesNotMatch(sd,/\$9\$/);
});

test('the active explanation has its own preconditions, separate from folded notes',async()=>{
 const {expectedIntroduction,observedIntroduction,checkIntroductionStep}=await import('../scripts/lesson-introduction.mjs');
 const intro=slug=>expectedIntroduction(bySlug.get(slug),path(slug).basicsEntry);
 const digits=intro('ma-divisibility-digits');
 const last=digits.steps.at(-1);
 assert.match(last.context,/三桁/);
 const [number,divisor,hundreds,tail]=last.formulas[0].match(/\d+/g).map(Number);
 assert.equal(divisor,4);
 assert.ok(number>=100&&number<1000&&number===4*hundreds+tail&&number%100===tail);
 assert.equal(tail%4,0);
 const current={formulas:last.formulas,text:last.text.replace(/\s/g,''),question:'',context:last.context.replace(/\s/g,'')};
 assert.deepEqual(checkIntroductionStep(digits,digits.steps.length-1,current),[]);
 for(const [key,value]of [['context',''],['formulas',['1316=4\\times325+16']]]){
   const changed=checkIntroductionStep(digits,digits.steps.length-1,{...current,[key]:value});
   assert.deepEqual(changed.map(d=>d.type),['wrong-formula-'+key]);
 }
 const trig=intro('m3-trigonometric-limits');
 assert.equal(trig.mode,'formula');
 assert.ok(trig.steps[1].formulas.some(tex=>tex.includes('0<u<\\dfrac\\pi2')));
 const trials=intro('ma-repeated-trials').steps;
 assert.ok(trials.slice(0,-1).every(s=>!s.context));
 assert.match(trials.at(-1).context,/0<p<1.*正の整数.*k.*整数/);
 assert.match(intro('m3-parametric-derivative').steps[0].context,/注目点.*連続/);
 assert.match(intro('line-equations').steps[0].context,/横の変化.*傾き/);
 assert.ok(intro('local-extrema').steps.slice(0,2).every(s=>s.context.includes("f'(x)")));
 const inverse=intro('m3-inverse-derivative');
 assert.ok(inverse.steps.every(s=>s.context.includes("f'(a)\\ne0")));
 const ftc=intro('m3-integral-function');
 assert.match(ftc.steps[0].formulas[0],/F\(x\)=\\int/);
 assert.match(ftc.steps.at(-1).text,/連続.+内点/);
 assert.equal(intro('mb-sequences-check').mode,'example');
 assert.equal(intro('m3-integral-symmetry').mode,'passage');
 assert.equal(intro('mc-complex-rotation').mode,'visual');
 assert.equal(observedIntroduction({afterEntry:'example-0',states:[]}), 'example');
 assert.equal(observedIntroduction({afterEntry:'basics',states:[]}), 'missing');
 assert.equal(observedIntroduction({afterEntry:'basics',states:[
   {kind:'basics-0',reading:{}},{kind:'basics-1',formulaStep:{}},
 ]}), 'mixed');
});

const {afterRepair,lessonQueue}=await loadContent('../lib/lesson-layout');
const {subjectForChapter}=await loadContent('chapters');
const {returnToQuestion,reviewLesson}=await loadContent('../lib/return-to-question');

test('returning across a lesson boundary continues the exact queue, including moved warmups and chapter groups',t=>{
  const counts=new Map();
  for(const l of lessons){
    const p=path(l.slug),qs=items.get(l.slug);
    const run=(queue,q,attempts=[])=>afterRepair(l,qs,p,queue,q,attempts,exerciseById);
    function check(task,arr,group){
      const key=lessonQueue(task,group);
      const at=p.tasks.findIndex(t=>t.id===task);
      const following=task==='practice-extra'?'help':p.tasks[at+1].id;
      assert.ok(key&&arr.length);
      for(const [i,q] of arr.entries()){
        counts.set(task.split('-')[0],(counts.get(task.split('-')[0])??0)+1);
        const actual=run(key,q);
        assert.ok(actual,q.id+' '+key);
        assert.equal(actual.task,i+1<arr.length?task:following,q.id);
        assert.equal(actual.startAt,arr[i+1]?.id,q.id);
        if(i+1<arr.length)assert.equal(actual.group,group);
        assert.equal(run('practice:not-a-group',q),undefined);
        assert.equal(run(undefined,q),undefined);
      }
    }
    for(const task of p.tasks){
      const id=task.id;
      if(id==='warmup')check(id,p.warmup);
      if(id==='guided-all')check(id,qs.filter(q=>q.stage==='guided'));
      else if(id.startsWith('guided-'))check(id,p.pairs[Number(id.slice(7))]);
      if(id!=='practice')continue;
      check('practice',p.practice,'all');
      if(firstPracticeGroup(l)!=='core')continue;
      for(const name of ['core',...l.practiceGroups?.map(g=>g.id)??[]]){
        const group=practiceForGroup(l,name,p.practice);
        check('practice',group,name);
        const other=p.practice.find(q=>!group.includes(q));
        if(other)assert.equal(run(lessonQueue('practice',name),other),undefined);
      }
      const remaining=lessonQueue('practice','remaining');
      const order=chapterRemainder(p.practice,[],exerciseById);
      for(let i=0;i<order.length;i++){
        const history=order.slice(0,i+1).map(q=>({exerciseId:q.id}));
        const next=run(remaining,order[i],history);
        assert.equal(next.startAt,order[i+1]?.id,order[i].id);
        assert.equal(next.task,i+1<order.length?'practice':'help');
      }
    }
    const extra=qs.filter(q=>q.stage==='review');
    if(subjectForChapter(l.chapter)!=='数学II'&&extra.length)check('practice-extra',extra);
  }
  t.diagnostic(JSON.stringify(Object.fromEntries(counts)));
});
test('a retry in a lesson retains its source during nested review. Scheduled reviews never borrow it',()=>{
  const root=exerciseById['m3-sequence-radical-limit-5-v1'];
  const queue=lessonQueue('practice','all');
  const read=s=>new URL(s,'https://example.test/').searchParams;
  const outward=read(reviewLesson('m1-rationalizing',root,root,undefined,['conjugate'],queue));
  assert.equal(outward.get('queue'),queue);
  const incoming=read(returnToQuestion(root,undefined,undefined,undefined,outward.get('queue')));
  assert.equal(incoming.get('afterHelp'),'1');
  assert.equal(incoming.get('exercise'),root.id);
  assert.equal(incoming.get('queue'),queue);
  assert.ok(!read(returnToQuestion(root)).has('queue'));
  for(const link of [
    returnToQuestion(root,root.id,undefined,undefined,queue),
    reviewLesson('m1-rationalizing',root,root,root.id,['conjugate'],queue),
  ])assert.ok(!read(link).has('queue'));
});

const {readReviewQueue,expandQueue,startReviewQueue,finishReviewQueue}=await loadContent('../lib/review-session');
test('a separate, short-lived queue keeps later exercises and exact review attribution across a prerequisite',()=>{
  const storage=new Map();
  const store=()=>({getItem:key=>storage.get(key)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)});
  const fallback=()=>{throw Error("unavailable");};
  const original=exerciseById["m3-sequence-radical-limit-reciprocal-1-v1"];
  const alternate=reviewAlternateFor(original.id);
  assert.ok(sameReviewSkill(original,alternate));
  const second=exerciseById["m3-sequence-radical-limit-5-v1"];
  const next=exerciseById["m3-unknown-contact-guided-1-v1"];
  const bank=[{exercise:second},{exercise:alternate,reviewOf:original.id},{exercise:next}];
  const view={subject:"数学III",filter:"due",top:218,page:2};
  const subjects=["数学III"];
  for(const record of [false,true]){
    const key=startReviewQueue(record,bank,view,store);
    const route=record?"/record":"/review";
    const link=new URL(returnToQuestion(alternate,original.id,undefined,undefined,key),'https://example.test');
    assert.equal(link.pathname,route);
    const params=link.searchParams;
    assert.equal(params.get('queue'),key);
    const read=(st=store)=>readReviewQueue(record,params,subjects,st);
    const restored=read();
    assert.deepEqual(restored.view,view);
    assert.deepEqual(expandQueue(restored.session.items,exerciseById),[bank[0],{...bank[1],afterHelp:true},bank[2]]);
    assert.equal(restored.session.startAt,alternate.id);
    assert.equal(restored.session.queue,key);
    assert.ok(![...storage.values()][0].includes("outcome"));
    assert.ok(![...storage.values()][0].includes(original.prompt));
    assert.equal(readReviewQueue(!record,params,subjects,store),undefined);
    assert.equal(read(fallback).session.items.length,1);
    assert.equal(read(fallback).session.items[0].afterHelp,true);
    assert.equal(new URL(returnToQuestion(next,undefined,alternate,original.id,key),'https://example.test').pathname,"/learn/"+next.lesson);
    params.set('reviewOf',next.id);
    assert.equal(read(),undefined);
    params.set('reviewOf',original.id);
    const secondKey=startReviewQueue(record,[bank[0]],view,store);
    finishReviewQueue(key,store);
    assert.equal(storage.size,1);
    assert.equal(read().session.items.length,1);
    finishReviewQueue(secondKey,store);
    assert.equal(storage.size,0);
    assert.equal(read().session.items[0].reviewOf,original.id);
    assert.equal(startReviewQueue(record,bank,view,fallback),undefined);
  }
});
const {chooseFactors}=await loadContent('../lib/binomial-choice');
const {binomialItem}=await loadContent('binomial-exercises');
test('one row per choice of brackets and the coefficient agrees with polynomial multiplication',()=>{
  let pictured=0;
  for(const q of [...exercises,...lessons.flatMap(l=>l.examples)]){
    for(const {drawing} of q.steps){
      if(drawing?.kind!=='binomial')continue;
      pictured++;
      const {n,scale,constant,power}=drawing.task;
      const expected=binomialItem(n,scale,constant,power,q.prompt.includes('の項を')?'term':'coefficient');
      assert.equal(q.prompt,expected.prompt);
      if(q.id){
        assert.equal(q.answer,expected.answer,q.id);
        assert.equal(q.correct,expected.correct,q.id);
        assert.ok(q.answerInSteps);
      }
    }
  }
  assert.equal(pictured,18);
  for(let n=2;n<=5;n++)for(let scale=1;scale<=3;scale++)for(let constant=-4;constant<=4;constant++){
    if(!constant)continue;
    let p=[1];
    for(let i=0;i<n;i++){
      p=Array.from({length:p.length+1},(_,j)=>scale*(p[j-1]??0)+constant*(p[j]??0));
    }
    for(let power=1;power<n;power++){
      const {rows,count,one,total}=chooseFactors({n,scale,constant,power});
      assert.equal(total,p[power]);
      assert.equal(count*one,total);
      assert.equal(rows.length,count);
      assert.equal(new Set(rows.map(row=>row.join())).size,count);
      for(const row of rows){
        assert.equal(row.length,n);
        assert.equal(row.filter(isConstant=>!isConstant).length,power);
        assert.equal(row.reduce((y,isConstant)=>y*(isConstant?constant:scale),1),one);
      }
      assert.equal(binomialItem(n,scale,constant,power).correct,p[power]);
    }
  }
});

test('a unit product leaves the combination itself for the learner to find',async()=>{
  const {repairForStudent}=await loadContent('../lib/repair-reading');
  const source=bySlug.get('ma-combination').supplements.find(s=>s.id==='combination');
  // 4 choose 3 gives the coefficient of x³ in (x+1)⁴, but not that of x in (x+2)⁴.
  assert.match(source.check,/\$4\$ 冊.*\$3\$ 冊/);
  const first=repairForStudent(source,[exerciseById['binomial-meaning-4-v1']]);
  assert.equal(first.check,'');
  assert.equal(first.answer,'');
  assert.equal(first.text,source.text);
  const second=repairForStudent(source,[exerciseById['binomial-coefficient-4-v1']]);
  assert.equal(second.text,source.text.split('\n')[0]);
  assert.equal(second.answer,source.answer);
  const nonUnit=repairForStudent(source,[exerciseById['binomial-coefficient-5-v1']]);
  assert.equal(nonUnit.check,source.check);
  assert.equal(nonUnit.text,source.text);
});
test('selecting and leaving the same books cannot serve as consecutive checks',async()=>{
  const {repairForCheck}=await loadContent('targeted-repair');
  const probe=prerequisiteById.get('combination');
  const {repair,practice}=repairForCheck(probe,[exerciseById['binomial-meaning-4-v1']]);
  assert.equal(repair.answerExerciseId,'ma-combination-combination-2-v1');
  assert.deepEqual(practice.map(q=>q.id),['ma-combination-combination-4-v1','ma-combination-combination-6-v1']);
  // 8 choose 2 is genuinely different from 8 choose 3. It does not
  // reserve the latter, but the next exercise in this lesson does.
  const pending=exerciseById['ma-order-or-selection-choose-method-6-v1'];
  const next=exerciseById['ma-order-or-selection-choose-method-7-v1'];
  const isEightChooseThree=q=>q.id==='ma-combination-combination-6-v1';
  assert.ok(targetPractice(probe,[pending]).some(isEightChooseThree));
  assert.ok(!targetPractice(probe,[next]).some(isEightChooseThree));
  const fresh=repairForCheck(probe,[pending]);
  assert.deepEqual(fresh.practice.map(q=>q.id),['ma-combination-combination-4-v1']);
  assert.ok(!isEightChooseThree(fresh.answerQuestion));
  for(const [i,id] of [[2,2],[7,6]]){
    const pending=exerciseById[`ma-order-or-selection-choose-method-${i}-v1`];
    const view=repairForCheck(probe,[pending]);
    assert.ok(view.practice.length>0);
    assert.ok(!view.practice.some(q=>q.id===`ma-combination-combination-${id}-v1`));
    assert.notEqual(view.repair.answerExerciseId,`ma-combination-combination-${id}-v1`);
  }
});


test('every number line uses the bounds in its own question, including alternate chapter forms',async()=>{
  const {math1AlgebraAnswerCases:cases}=await loadContent('math1-algebra-answer-cases');
  const inside=(row,x)=>(row.points??[]).includes(x)||(row.ranges??[]).some(({from,to,openFrom,openTo})=>
    (from==null||x>from||(!openFrom&&x===from))&&(to==null||x<to||(!openTo&&x===to)));
  const compare=(a,op,b)=>({'>':a>b,'<':a<b,'\\ge':a>=b,'\\le':a<=b,'=':a===b})[op];
  const clean=text=>text.replace(/[\s。]/g,'');
  assert.equal(Object.keys(cases).length,56);
  for(const [id,{marks,min,max,rows,verification}] of Object.entries(cases)){
    const {prompt,answer}=exerciseById[id];
    const result=rows.at(-1),math=clean(result.label.replace(/^共通部分/,''));
    if(math==='なし')assert.match(answer,/ありません/,id);
    else assert.ok(clean(answer).includes(math),id);
    const {kind}=verification;
    let expected;
    if(kind==='absolute'){
      const [,offset,relation,r]=prompt.match(/\|x([+-]\d+)\|(=|<|\\le)(\d+)/);
      const c=-Number(offset)||0;
      assert.deepEqual(marks,[...new Set([c-Number(r),c,c+Number(r)])],id);
      assert.equal(result.radius,Number(r),id);
      expected=x=>[compare(Math.abs(x-c),relation,Number(r))];
    }else{
      const system=prompt.match(/2x\+1>(-?\d+)\\\\-x\+4\\ge(-?\d+)/);
      if(system)expected=x=>[2*x+1>Number(system[1]),4-x>=Number(system[2])];
      else if(prompt.startsWith('$2x\\ge4$ と $x+1\\le3$'))expected=x=>[2*x>=4,x+1<=3];
      else{
        const tests=Array.from(prompt.matchAll(/x(>|<|\\le|\\ge)(-?\d+)/g));
        assert.equal(tests.length,2,id);
        expected=x=>tests.map(([,op,n])=>compare(x,op,Number(n)));
      }
      for(const {ranges:[range]} of rows.slice(0,2)){
        for(const end of [range.from,range.to])if(end!==null)assert.ok(marks.includes(end),id);
      }
    }
    assert.ok(min<marks[0]&&max>marks.at(-1),id);
    // Boundaries are integers. A sample on each side detects swapped
    // directions, missed singletons, and mistaken closed/open endpoints.
    for(let x=min;x<=max;x+=0.5){
      const conditions=expected(x);
      assert.equal(inside(result,x),conditions.every(Boolean),id+' at '+x);
      if(kind==='intersection')assert.deepEqual(rows.slice(0,2).map(row=>inside(row,x)),conditions,id+' at '+x);
    }
  }
});

test('the interval, its endpoint heights and its conclusion survive chapter and supplement assembly',async()=>{
 const {endpoints,rangeFrame,firstRange}=await loadContent('../lib/affine-range');
 const cases=exercises.filter(q=>q.steps.some(st=>st.drawing?.kind==='affine'));
 assert.equal(cases.length,12);
 const given=new Set();
 for(const q of cases){
   const {task}=q.steps.at(-1).drawing;
   const [p,r]=endpoints(task);
   const format=(l,id,h,key)=>'$'+l[key]+(l.open?'<':'\\le')+' '+id+(h.open?'<':'\\le')+h[key]+'$';
   const [lo,hi]=p.y<r.y?[p,r]:[r,p];
   assert.ok(q.prompt.includes(format(p,'x',r,'x')),q.id);
   assert.equal(q.answer,format(lo,'y',hi,'y')+'。',q.id);
   assert.ok(q.answerInSteps&&q.steps.at(-1).text.includes(q.answer),q.id);
   assert.ok(q.steps.at(-1).text.includes(task.a<0?'減り':'増え'),q.id);
   given.add(task.open);
   const {position,x,y}=rangeFrame(task);
   for(const t of [0,.25,.5,.75,1]){
     const input=task.left*(1-t)+task.right*t;
     assert.deepEqual(position(t),{x:x(input),y:y(task.a*input+task.b)},q.id);
   }
 }
 assert.deepEqual(given,new Set([undefined,'left','right']));
 assert.deepEqual(endpoints(firstRange),[{x:0,y:2,open:false},{x:3,y:-1,open:true}]);
 const model=exerciseById['m1-domain-range-interval-range-2-v1'];
 const extras=lessons.flatMap(l=>l.supplements.flatMap(s=>s.additionalExamples??[])).filter(e=>e.title===model.prompt);
 assert.ok(extras.length>=2);
 for(const e of extras)assert.ok(e.text.includes(model.answer));
});

test('the conditional denominator is exactly the set of red outcomes, including in chapter questions',async()=>{
 const {posteriorFrame}=await loadContent('../lib/posterior');
 const {f}=await loadContent('matha-authoring');
 const items=exercises.filter(e=>e.family.endsWith('-boxes'))
   .concat(bySlug.get('ma-posterior-probability').examples.filter(e=>e.id.endsWith('-boxes')));
 assert.equal(items.length,26);
 for(const q of items){
   const step=q.steps.at(-1);
   assert.equal(step.drawing.kind,'posterior',q.id);
   const {task}=step.drawing;
   const {redA,redB,weightA,weightB}=task;
   const allBalls=redA+redB,units=weightA+weightB;
   const counts=[weightA*redA,weightB*redB],red=counts[0]+counts[1];
   const [stepA,stepB,both]=q.steps.slice(-4);
   const fraction=(a,b)=>String.raw`\frac{${a}}{${b}}`;
   const part=a=>fraction(a,units*allBalls);
   assert.ok(q.prompt.includes(`箱 $A$ には赤 $${redA}$ 個・青 $${redB}$ 個`),q.id);
   assert.ok(q.prompt.includes(`箱 $B$ には赤 $${redB}$ 個・青 $${redA}$ 個`),q.id);
   if(q.answer){
     for(const [i,k] of [weightA,weightB].entries()){
       const math=f(k,units)+'\\times'+fraction(i?redB:redA,allBalls)+'='+part(counts[i]);
       assert.equal([stepA,stepB][i].tex,math,q.id);
     }
     assert.equal(both.tex,part(counts[0])+'+'+part(counts[1])+'='+part(red),q.id);
   }else{
     assert.deepEqual([redA,redB,weightA,weightB],[2,1,1,q.id==="equal-boxes"?1:2]);
     assert.ok(step.tex.startsWith(String.raw`\dfrac{${counts[0]}}{${counts[0]}+${counts[1]}}`));
     if(q.id==="equal-boxes"){
       assert.equal(q.steps.length,1);
       assert.ok(q.prompt.includes("箱を等確率で選び"));
       assert.ok(step.text.includes(String.raw`\frac16`));
     }else{
       assert.equal(q.steps.length,2);
       assert.ok(q.prompt.includes(String.raw`箱 $A$ を $\frac13$、箱 $B$ を $\frac23$`));
       assert.ok(stepA.tex.includes(String.raw`\frac13\times\frac23=\frac29`));
       assert.ok(stepA.tex.includes(String.raw`\frac23\times\frac13=\frac29`));
       assert.ok(step.text.includes(String.raw`\frac19`));
     }
   }
   assert.ok(step.tex.endsWith(f(counts[0],red)),q.id);
   if(q.answer)assert.equal(q.answer,'$'+f(counts[0],red)+'$。',q.id);
   for(let i=0;i<=50;i++){
     const {rows,first,lastA}=posteriorFrame(task,i/50);
     const seen=rows.flatMap(row=>row.dots).filter(e=>e.opacity>0);
     assert.equal(seen.length,i<15?units*allBalls:red,q.id);
     for(const [j,u] of seen.entries()){
       assert.ok(u.x>=8&&u.x<=312&&u.y>=8&&u.y<=120,q.id);
       for(const v of seen.slice(0,j))assert.ok(Math.hypot(v.x-u.x,v.y-u.y)>=15,q.id);
     }
     if(i===50)rows.forEach((row,j)=>{
       assert.equal(row.dots.filter(p=>p.opacity&&p.isRed).length,counts[j]);
       for(const p of row.dots.filter(p=>p.isRed))assert.equal(p.x>=first-.01&&p.x<=lastA+.01,j===0,q.id);
     });
   }
 }
});

test('rendered walkthrough checking separates an extra illustration from a missing written step',async()=>{
 const {checkExampleReading}=await import('../scripts/example-reading.mjs');
 const question={title:'高さを比べる',prompt:'$f(1)$ の値は？',tex:'f(x)=2x'};
 const example={...question,steps:[
   {title:'着目する',text:'$x=1$ を代入します。'},
   {title:'計算',text:'2 倍します。',tex:'f(1)=2'},
 ]};
 const prompt={...question,prompt:'$f(1)$の値は？'};
 const first={...prompt,heading:'',text:'$x=1$を代入します。',formulas:[]};
 const last={...prompt,heading:'計算',text:'2倍します。',formulas:['f(1)=2']};
 assert.deepEqual(checkExampleReading(example,[first,last]),[]);
 assert.deepEqual(checkExampleReading(example,[first,{...prompt,title:'',diagram:true},last]),[]);
 const changes=(...frames)=>checkExampleReading(example,frames).map(f=>f.type);
 assert.deepEqual(changes(first,{...last,tex:'f(x)=3x'}),['example-tex']);
 assert.deepEqual(changes(first,{...last,formulas:['f(1)=3']}),['example-formulas']);
 assert.ok(changes(first).includes('example-step-count'));
 assert.ok(changes(first,first).includes('example-text'));
 assert.ok(changes(last,first).includes('example-heading'));
});

test('the axis locates both extreme values, including a tie and an endpoint at the vertex',()=>{
 const rows=exercises.filter(q=>/m1-interval-extrema-axis-(inside|outside)-\d+-v1$/.test(q.id)&&q.prompt.startsWith('$y='));
 assert.equal(rows.length,16);
 let tied=false,atEnd=false,outside=false;
 for(const q of rows){
  const {id,prompt,answer}=q;
  const [,factor,shift,constant,left,right]=prompt.match(/\$y=(-?\d*)(?:x|\(x([+-]\d+)\))\^2([+-]\d+)?\$（\$(-?\d+)\\le x\\le(-?\d+)\$/);
  const a=factor==='-'?-1:Number(factor||1),h=-Number(shift||0),k=Number(constant||0),l=+left,r=+right;
  const value=x=>a*(x-h)**2+k;
  // An independent check on these integer intervals. The axis is integral too.
  const xs=Array.from({length:r-l+1},(_,i)=>l+i);
  const end=q.steps.at(-1).text;
  assert.equal(q.answerInSteps,true,id);
  assert.ok(end.includes('$x='+h+'$')&&end.includes(a>0?'大きく':'小さく'),id);
  for(const [label,extreme]of [['最小値',Math.min],['最大値',Math.max]]){
   const y=extreme(...xs.map(value)),attain=xs.filter(x=>value(x)===y);
   const at='$x='+attain.join(',')+'$ で'+label+' $';
   assert.ok(answer.includes(at+y+'$'),id);
   const parts=end.split(at);
   assert.equal(parts.length,2,id);
   const evaluated=parts[1].split('$')[0];
   assert.equal(evaluated.split('=').at(-1),String(y),id);
   if(attain.length===2){
    tied=true;
    assert.ok(end.includes('両端')&&end.includes('距離はともに $'+(r-h)+'$'),id);
   }
  }
  if(h===l||h===r){
   atEnd=true;
   assert.ok(end.includes(h===l?'左端':'右端'),id);
  }
  if(h<l||h>r){
   outside=true;
   assert.ok(end.includes(h<l?'区間の左':'区間の右'),id);
  }
 }
 assert.ok(tied&&atEnd&&outside);
});

test('the expected net gain is compared with both outcomes after paying the fee',()=>{
 const rows=exercises.filter(q=>/ma-expected-profit-net-profit-\d+-v1$/.test(q.id)&&q.prompt.includes('損をする確率'));
 assert.equal(rows.length,11);
 let loss=false;
 for(const {id,prompt,steps,answerInSteps} of rows){
  const [,cost,a,b,prize]=prompt.match(/参加費 \$(\d+)\$ 円.*\\frac\{(\d+)\}\{(\d+)\}.*で \$(\d+)\$ 円/);
  const win=prize-cost,lose=-cost,mean=(win*a+lose*(b-a))/b;
  loss||=mean<0;
  assert.ok(lose<0&&win>0&&mean>lose&&mean<win,id);
  const text=steps.at(-1).text;
  assert.equal(answerInSteps,true,id);
  assert.ok(text.includes('$'+win+'$')&&text.includes('$'+lose+'$'),id);
  const [average,probability]=[...text.matchAll(/\$(-?\\frac\{\d+\}\{\d+\}|-?\d+)\$/g)].slice(-2).map(([,s])=>{
   const m=s.match(/^(-?)\\frac\{(\d+)\}\{(\d+)\}/);
   return m?Number(m[1]+m[2])/Number(m[3]):Number(s);
  });
  assert.equal(average,mean,id);
  assert.equal(probability,(b-a)/b,id);
  assert.match(text,/期待値.*違.*損.*外れ/);
 }
 assert.ok(loss);
});
