import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import {loadContent,contentModule} from '../scripts/content-module.mjs';
const {lessons,exercises,exerciseById}=await loadContent('lessons');
const {reviewChecks,lessonChecks,checksFor}=await loadContent('review-checks');
const {preparationChecks}=await loadContent('prerequisite-checks');
const {chapters,subjectForChapter}=await loadContent('chapters');
const {legacyReviewGroups,preferredReviewIds}=await loadContent('review-family-refinement');
const {parseBackup,stateFor,alternateFor,DAY}=await import(contentModule(new URL('../app/lib/progress.ts',import.meta.url)));
const strings=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(strings):x&&typeof x==='object'?Object.values(x).flatMap(strings):[];
test('short review checks have explicit answers, valid targets and strictly typeset formulas',()=>{
 assert.equal(new Set(reviewChecks.map(c=>c.id)).size,reviewChecks.length);
 assert.ok(reviewChecks.length>=30);
 for(const c of reviewChecks){
  assert.ok(lessons.some(l=>l.slug===c.lesson),c.id);
  assert.ok(c.correct>=0&&c.correct<c.options.length);
  assert.equal(new Set(c.options).size,c.options.length);
  assert.ok(c.explanation.length>20);
  for(const s of strings(c)){
   assert.ok([...s].every(c=>c.charCodeAt(0)>=32||c==='\n'));
   assert.equal((s.match(/\$/g)||[]).length%2,0,s);
   for(const [,tex]of s.matchAll(/\$([^$]+)\$/g)){assert.doesNotMatch(tex,/\/|\\binom|\\\\/);katex.renderToString(tex,{strict:'error',throwOnError:true});}
  }
 }
 assert.ok(reviewChecks.find(c=>c.id==='point').options[0].includes('\\cdot'));
 for(const slug of Object.keys(lessonChecks))assert.ok(lessons.some(l=>l.slug===slug),slug);
});
test('help is bounded, respects chapter source and does not turn conditions into calculation tasks',()=>{
 for(const q of exercises){
  const checks=checksFor(q);assert.ok(checks.length<=2,q.id);
  assert.ok(checks.every(c=>c.lesson!==q.lesson));
  if(q.stage==='ready'||q.family.startsWith('prep-'))assert.equal(checks.length,0,q.id);
 }
 for(const [lesson,family]of [['rational','domain'],['mc-vector-angle','angle-condition'],['mc-complex-polar','argument-existence'],['m3-reverse-chain-integrals','applicability'],['m1-set-operations','intersection'],['m1-set-operations','union']]){
  assert.deepEqual(checksFor({lesson,family,stage:'practice'}),[]);
 }
 const e=exercises.find(q=>q.lesson==='m3-partial-fractions'&&q.stage==='practice');
 assert.equal(checksFor(e)[0].lesson,'mb-partial-fractions');
 const chapter=exercises.find(q=>q.family==='mc-vector-angle-angle'&&q.lesson!=='mc-vector-angle');
 assert.deepEqual(checksFor(chapter).map(c=>c.id),checksFor({lesson:'mc-vector-angle',family:'angle',stage:'practice'}).map(c=>c.id));
 assert.equal(preparationChecks('mb-mean-interval')[0].id,'standard-error');
 assert.deepEqual(preparationChecks('jr-angles'),[]);
 assert.equal(checksFor({lesson:'m3-second-derivative',family:'second-derivative',stage:'practice'})[0].id,'derivative');
 const visit=(slug,path=[])=>{assert.ok(!path.includes(slug),'review cycle '+[...path,slug]);for(const c of preparationChecks(slug)){if(c.lesson!==slug)visit(c.lesson,[...path,slug]);}};
 for(const slug of Object.keys(lessonChecks))visit(slug);
});
test('entry checks refer back to lessons already taught within the subject',()=>{
 const preceding=new Set();
 const catalogOrder=chapters.flatMap(chapter=>lessons.filter(l=>l.chapter===chapter.name));
 assert.equal(catalogOrder.length,lessons.length);
 for(const lesson of catalogOrder){
  for(const check of preparationChecks(lesson.slug)){
   const source=lessons.find(l=>l.slug===check.lesson);
   assert.ok(source,check.lesson);
   if(subjectForChapter(source.chapter)===subjectForChapter(lesson.chapter))assert.ok(preceding.has(source.slug),`${lesson.slug}: ${check.id} needs ${source.slug}`);
  }
  preceding.add(lesson.slug);
 }
 const entryIds=slug=>preparationChecks(slug).map(c=>c.id);
 assert.deepEqual(entryIds('mb-arithmetic-sum'),['arithmetic-term']);
 assert.deepEqual(entryIds('mb-geometric-sum'),['geometric-term']);
 assert.deepEqual(entryIds('m1-necessary-sufficient'),['counterexample']);
 for(const slug of ['points','m1-graph-points','m1-substitution','ma-probability-count'])assert.deepEqual(entryIds(slug),[]);
 assert.deepEqual(entryIds('m3-parts-introduction'),['product-derivative']);
 assert.deepEqual(entryIds('m3-reverse-chain-integrals'),['chain','integral']);
 assert.deepEqual(entryIds('m3-quotient-derivative'),['product-derivative']);
 assert.deepEqual(entryIds('m3-geometric-series'),['exponent','geometric-sum']);
 assert.deepEqual(entryIds('m1-trig-relations'),['cosine-sign','root']);
 assert.deepEqual(entryIds('trig-equations'),['sine-pair']);
 assert.deepEqual(entryIds('ma-repeated-trials'),['independent-product']);
 assert.deepEqual(entryIds('mc-vector-angle'),['cosine-sign','dot-product']);
});
test('refined inference families cover chapter decisions and retain legacy backups without false mastery',()=>{
 const old=exercises.filter(e=>e.lesson==='mb-inference-meaning'&&legacyReviewGroups.has(e.id));
 for(const a of old)for(const b of old){
  if(a.id===b.id||legacyReviewGroups.get(a.id)!==legacyReviewGroups.get(b.id))continue;
  const record={id:'legacy',exerciseId:a.id,reviewOf:b.id,at:Date.now()-DAY,outcome:'independent',method:'self'};
  const parsed=parseBackup(JSON.stringify({version:1,attempts:[record]}));assert.deepEqual(parsed,[record]);
  if(a.family!==b.family)assert.equal(stateFor(b.id,parsed).needsHelp,true);
 }
 const lesson=lessons.find(l=>l.slug==='mb-inference-meaning');
 assert.equal(new Set(exercises.filter(e=>e.lesson===lesson.slug&&!e.family.startsWith('prep')).map(e=>e.family)).size,10);
 for(const q of exercises.filter(e=>e.lesson===lesson.slug&&!e.family.startsWith('prep'))){
  const alt=alternateFor(q.id);assert.equal(alt.family,q.family);
  assert.ok(exercises.some(c=>c.lesson==='mb-inference-check'&&c.stage==='practice'&&c.family===lesson.slug+'-'+q.family));
 }
 // A worked question may have a more specific title than the repair.
 // Both its guided item and the actual repair must target the same judgment.
 const repairs={interval:['interval-target','信頼区間が表すもの'],testing:['test-conclusion','棄却・非棄却の意味']};
 assert.deepEqual(lesson.examples.map(ex=>ex.id).sort(),Object.keys(repairs).sort());
 for(const ex of lesson.examples){
  const [id,title]=repairs[ex.id];
  assert.ok(ex.guidedIds.length);
  for(const key of ex.guidedIds){
   const guided=exerciseById[key],supplement=lesson.supplements.find(s=>s.id===guided.repair);
   assert.deepEqual([guided.lesson,guided.family,guided.repair,supplement?.title],[lesson.slug,id,id,title],key);
  }
 }
});
test('varied unit vectors and frequencies stay varied during later review, not only first practice',()=>{
 for(const [slug,family]of [['mc-vector-length','unit'],['mb-survey-simulation','frequency']]){
  const qs=exercises.filter(q=>q.lesson===slug&&q.family===family&&q.stage==='practice');
  assert.ok(qs.length>=4);assert.ok(new Set(qs.map(q=>q.answer)).size>=4);
  for(const source of qs){
   const history=[],answers=new Set();
   for(let i=0;i<4;i++){const alt=alternateFor(source.id,history);assert.ok(preferredReviewIds.has(alt.id));answers.add(alt.answer);history.push({id:'a'+i,exerciseId:alt.id,reviewOf:source.id,at:Date.now()-4*DAY+i*DAY,outcome:'independent',method:'self'});}
   assert.ok(answers.size>=2);
  }
 }
 // New exercises use independently checked directions, lengths, and ratios.
 for(const [i,[x,y,r]]of [[8,15,17],[-3,4,5],[0,-2,2],[5,12,13],[-4,-3,5],[1,0,1]].entries()){
  assert.equal(Math.hypot(x,y),r);assert.ok(Math.abs(Math.hypot(x/r,y/r)-1)<1e-12);
  const item=exerciseById[`mc-vector-length-unit-varied-${i+1}-v1`];
  assert.ok(item.prompt.includes(`(${x},${y})`));
  assert.ok(item.steps.some(s=>s.text.includes(`=${r}>0`)));
 }
});
test('endpoint angles and zero arguments occur in independent chapter practice as well as repair',()=>{
 const dot=lessons.find(l=>l.slug==='mc-vector-angle').introduction.join('');
 assert.ok(dot.includes('0\\leqq\\theta<\\frac\\pi2'));assert.ok(dot.includes('\\theta\\leqq\\pi'));
 for(const [chapter,family]of [['mc-vectors-check','mc-vector-angle-endpoint-angle'],['mc-complex-check','mc-complex-polar-argument-existence']]){
  const qs=exercises.filter(q=>q.lesson===chapter&&q.family===family&&q.stage==='practice');assert.ok(qs.length>=2);
  assert.ok(qs.every(q=>lessons.find(l=>l.slug===chapter).supplements.some(s=>s.id===q.repair)));
 }
 for(const slug of ['jr-linear-function','jr-quadratic-function','jr-proportion'])assert.ok(lessons.find(l=>l.slug===slug).introduction.join('').includes('a\\ne0'));
});

test('only prior knowledge can open a lesson, and deferred applications retain their original exercise IDs',async()=>{
 const {lessonQuestionOrder,prerequisiteWarmupIds,reviewOnlyReadyIds}=await loadContent('lesson-question-order');
 const catalog=new Set(),archived=new Set();
 for(const lesson of lessons){
  const items=exercises.filter(q=>q.lesson===lesson.slug);
  const {warmup,practice}=lessonQuestionOrder(lesson,items);
  const ordinary=items.filter(q=>q.stage==='practice'),ready=items.filter(q=>q.stage==='ready');
  assert.equal(new Set([...warmup,...practice]).size,warmup.length+practice.length,lesson.slug);
  for(const q of warmup)assert.equal(q.stage,'ready',q.id);
  for(const q of ordinary)assert.ok(practice.includes(q),q.id);
  for(const q of ready.filter(q=>prerequisiteWarmupIds.has(q.id))){
   assert.ok(warmup.includes(q),q.id);
   catalog.add(q.id);
  }
  if(['中学数学','数学B','数学C'].includes(lesson.subject)){
   assert.deepEqual(warmup,[],lesson.slug);assert.deepEqual(practice,ordinary,lesson.slug);
  }else if(lesson.warmupIds!==undefined){
   assert.deepEqual(warmup.map(q=>q.id),ready.filter(q=>lesson.warmupIds.includes(q.id)).map(q=>q.id),lesson.slug);
   assert.deepEqual(practice,ordinary,lesson.slug);
  }else{
   for(const q of ready){
    const inReview=reviewOnlyReadyIds.has(q.id);
    if(inReview)archived.add(q.id);
    assert.equal(Number(warmup.includes(q))+Number(practice.includes(q))+Number(inReview),1,q.id);
   }
  }
 }
 assert.deepEqual(catalog,prerequisiteWarmupIds);
 assert.deepEqual(archived,reviewOnlyReadyIds);
 const order=slug=>lessonQuestionOrder(lessons.find(l=>l.slug===slug),exercises.filter(q=>q.lesson===slug));
 const base=order('logarithm-base-change');
 assert.deepEqual(base.warmup,[]);
 assert.deepEqual(base.practice.slice(0,2).map(q=>q.id),['logarithm-base-change-ready-base-change-value-1-v1','logarithm-base-change-ready-base-change-product-1-v1']);
 const proof=order('m1-direct-proof');
 assert.equal(proof.warmup.length,0);
 assert.ok(proof.practice.some(q=>q.id==='m1-direct-proof-integer-form-1-v1'));
 const trig=order('m3-trigonometric-limits');
 assert.deepEqual(trig.warmup.map(q=>q.id),['m3-trigonometric-limits-2-v1']);
 assert.equal(trig.practice[0].id,'m3-trigonometric-limits-1-v1');
 assert.deepEqual(order('m3-monotonicity-extrema').warmup,[]);
 assert.deepEqual(order('m3-substitution-integrals').warmup,[]);
 assert.deepEqual(order('m3-integral-applications-check').warmup.map(q=>q.id),['m3-integral-applications-check-ready-1-v1']);
 assert.deepEqual(order('m3-chain-rule').warmup.map(q=>q.id),['m3-chain-rule-ready-1-v1','m3-chain-rule-ready-2-v1']);
 const fresh={...exerciseById['m3-trigonometric-limits-1-v1'],id:'new-untaught-operation'};
 assert.deepEqual(lessonQuestionOrder({slug:'new'},[fresh]),{warmup:[],practice:[fresh]});
});
