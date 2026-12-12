import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import {loadContent} from '../scripts/content-module.mjs';

const {lessons,exercises,exerciseById}=await loadContent('lessons');
const {lessonPath,firstPracticeGroup,practiceForGroup}=await loadContent('../lib/lesson-layout');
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
   assert.deepEqual(ids(path(l.slug,false).tasks),order.filter(id=>id!=='operation'));
   assert.ok(order.indexOf('practice')>order.lastIndexOf('operation'),l.slug);
   assert.ok(!practice.some(q=>warmup.includes(q)),l.slug);
   assert.equal(order.at(-1),'help');
   if(l.guidedAfterExamples)for(const [i,group] of pairs.entries()){
      if(group.length)assert.ok(order.indexOf('guided-'+i)>order.indexOf('example-'+i),l.slug);
   }
 }
 assert.equal(checks.length,131);
 assert.equal(warm.length,317);
 assert.deepEqual(new Set(ids(warm)),new Set(warmupRepairs.keys()));
 const base=path('logarithm-base-change');
 assert.equal(base.tasks[0].id,'basics');
 assert.equal(base.practice[0].id,'logarithm-base-change-ready-base-change-value-1-v1');
 assert.deepEqual(base.warmup,[]);
 assert.ok(!path('m1-grouping').warmup.some(q=>q.id==='m1-grouping-expand-1-v1'));
 assert.match(exerciseById['m1-inequality-modeling-words-1-v1'].prompt,/x\\ge0/);
 assert.deepEqual(ids(preparationChecks('section-points')),['divide-ratio','coordinate-change']);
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

test('past backup records survive, but a later application cannot prove a warm-up skill',()=>{
 const warm=[...warmupRepairs.keys()];
 const legacy=warm.find(id=>alternateFor(id)&&!reviewAlternateFor(id)&&exerciseById[id].kind===alternateFor(id).kind);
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
   if(!alt)continue;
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
 const args={width:320,height:280,size:18,axisX:120,axisY:140,horizontal:[{value:2,at:160}],vertical:[]};
 const below=coordinateTicks({...args,occupied:[]});
 const above=coordinateTicks({...args,occupied:[{left:152,right:168,top:152,bottom:168}]});
 assert.equal(above[0].x,below[0].x);
 assert.ok(above[0].y<140 && below[0].y>140);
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
 assert.match(crossings.text,/x\^3-3x\+2=0/);
 assert.match(crossings.text,/-2,1/);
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
 assert.equal(exercises.filter(q=>q.stage==='review'&&/-data-(count|order)-2-v1$/.test(q.id)).length,28);
});

test('the diagram occupies one meaningful place and going back visits the same decision',async()=>{
 const {exampleFrame,illustratedStep,calculusVisualAfter}=await loadContent('../lib/example-diagram-order');
 const {distinctSteps}=await loadContent('../lib/step-heading');
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {default:Diagram}=await loadDisplay('ExampleDiagram');
 const {createElement}=await import('react');
 const {renderToStaticMarkup}=await import('react-dom/server');
 let paired=0,standalone=0;
 for(const {slug,examples} of lessons)for(const [index,e] of examples.entries()){
  const together=illustratedStep(slug,index),after=together??calculusVisualAfter(slug,index);
  if(after===undefined)continue;
  const label=slug+' #'+(index+1);
  const length=distinctSteps(e.steps).length;
  assert.ok(after>0&&after<=length,label);
  const html=renderToStaticMarkup(createElement(Diagram,{slug,index,exampleId:e.id}));
  assert.match(html,/<svg\b|<table\b|class="m1alg-number-lines"/,label);
  assert.doesNotMatch(html,/math-error|katex-error/,label);
  if(together)paired++;else standalone++;
  for(const combine of together?[true,false]:[false]){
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
 assert.equal(paired,201);
 assert.equal(standalone,6);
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
 const {geometryFigure}=await loadContent('matha-geometry-figures');
 const cases={
  'ma-probability-tree':[null,3],     // sum the two paths
  'mc-ellipse':[3], 'mc-hyperbola':[3], // take the square root for the foci
  'mc-polar-equation':[null,3],       // read the center after completing the square
  'm3-implicit-derivative':[3],        // evaluate −x/y at the point
  'm3-unknown-contact':[3],           // two tangent lines after finding t
  'm3-linear-approximation':[3],       // 2.025
  'm3-curve-sketch':[3,2],
  'm3-displacement-distance':[null,2],
  'm3-antiderivative-constant':[2], 'm3-integral-bounds':[2,2],
  'm3-parametric-derivative':[null,3],
  'trig-double-half':[2,3],           // choose the sign from the quadrant
  'circle-tangents':[3,3],
  'ma-power-of-point':[1,1,2],       // leave the second length undetermined
  'point-distance':[1,1], 'm3-disk-volume':[1,1]
 };
 for(const [slug,positions] of Object.entries(cases)){
  for(const [index,n] of positions.entries()){
   assert.equal(illustratedStep(slug,index)??null,n,slug+' #'+(index+1));
  }
 }
 assert.doesNotMatch(geometryFigure('ma-power-of-point',0).caption,/4/);
 assert.doesNotMatch(geometryFigure('ma-power-of-point',1).caption,/12/);
 assert.doesNotMatch(geometryFigure('ma-inscribed-angle',0).caption,/25/);
 assert.doesNotMatch(geometryFigure('ma-circle-tangent',1).caption,/ともに三|PU=3/);
 for(const index of [0,1]){
  const fig=geometryFigure('ma-tangent-chord',index);
  assert.equal('S' in fig.points,index===1);
  assert.doesNotMatch(fig.caption,/130/);
  const {A,B,T}=fig.points;
  const angle=(P,Q)=>Math.atan2(Q[1]-P[1],Q[0]-P[0]);
  const degrees=Math.abs(angle(A,B)-angle(A,T))*180/Math.PI;
  assert.ok(Math.abs(degrees-50)<1e-9);
  assert.ok(fig.measures.some(m=>m[2]==='50^\\circ'));
 }
});
