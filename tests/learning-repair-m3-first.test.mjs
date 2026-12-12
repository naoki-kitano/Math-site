import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from 'katex';
import {loadContent} from '../scripts/content-module.mjs';

const {lessonQuestionOrder}=await loadContent('lesson-question-order');
const {warmupRepairsM3First:repairs}=await loadContent('warmup-repairs-m3-first');
const {math3CalculusCorrespondence}=await loadContent('math3-calculus-correspondence');
const {math3GeometryCorrespondence}=await loadContent('math3-geometry-correspondence');
const banks=[1,2,3].map(n=>JSON.parse(readFileSync(new URL('../app/content/math3-chapter'+n+'.json',import.meta.url),'utf8')));
for (const n of [4,5]) {
  const bank=await loadContent('math3-chapter'+n);
  banks.push({lessons:bank['math3Chapter'+n+'Lessons'],exercises:bank['math3Chapter'+n+'Exercises']});
}
const lessons=banks.flatMap(b=>b.lessons);
const exercises=banks.flatMap(b=>b.exercises);
const byId=new Map(exercises.map(q=>[q.id,q]));
const order=lesson=>lessonQuestionOrder(lesson,exercises.filter(q=>q.lesson===lesson.slug));
const strict=tex=>katex.renderToString(tex,{throwOnError:true,strict:'error',trust:false});

test('math III warmup repairs cover just the operations shown before the explanation',()=>{
  const warmup=lessons.flatMap(l=>order(l).warmup);
  assert.deepEqual(new Set(Object.keys(repairs)),new Set(warmup.map(q=>q.id)));
  for (const q of warmup) {
    const card=repairs[q.id];
    for(const field of ['title','text','check','answer']) {
      const value=card[field];
      assert.ok(value.trim(),q.id+' '+field);
      assert.equal(value.split('$').length%2,1,q.id+' '+field);
      for(const [,tex] of value.matchAll(/\$([^$]+)\$/g)) strict(tex);
    }
    if(card.tex) strict(card.tex);
    assert.notEqual(card.check,q.prompt,q.id);
  }
  for(const id of ['m3-limit-and-value-1-v1','m3-sequence-radical-limit-1-v1','m3-e-and-natural-log-1-v1']) {
    assert.doesNotMatch(JSON.stringify(repairs[id]),/極限|\\\\lim/);
  }
  for(const id of ['m3-derivative-meaning-ready-1-v1','m3-inverse-derivative-ready-1-v1','m3-implicit-derivative-ready-2-v1']) {
    assert.doesNotMatch(JSON.stringify(repairs[id]),/微分|変化率|傾き/);
  }
});

test('chapter checks use an unfamiliar question and never re-ask their own worked examples verbatim',()=>{
  for(const {lessons,exercises} of banks) {
    const lesson=lessons.find(l=>l.slug.endsWith('-check'));
    const {practice}=order(lesson);
    const examples=new Set(lesson.examples.map(ex=>ex.prompt));
    const earlier=new Set(exercises.filter(q=>q.lesson!==lesson.slug).map(q=>q.prompt));
    for(const q of practice)assert.ok(!examples.has(q.prompt),q.id);
    assert.ok(practice.some(q=>!earlier.has(q.prompt)),lesson.slug);
  }
  assert.match(byId.get('m3-sequences-check-5-v1').answer,/a_3=7.*S_3=12/);
  assert.match(byId.get('m3-sequences-check-8-v1').answer,/\$4\$/);
  assert.ok(byId.get('m3-function-limits-check-9-v1').answer.includes(String.raw`\frac{1}{6}`));
  const proof=byId.get('m3-function-limits-check-15-v1').steps.map(s=>s.text).join('');
  assert.match(proof,/連続.*f\(1\)=3.*f\(2\)=-5.*中間値/);
});

test('limit guidance shows the positive multiplier and preserves the half-angle coefficient',()=>{
  assert.ok(byId.get('m3-limit-and-value-10-v1').prompt.includes(String.raw`\lim_{x\to1}f(x)`));
  const proof=math3CalculusCorrespondence['m3-trigonometric-limits'].steps;
  const step=proof.find(s=>s.label==='両側からはさむ');
  assert.ok(step.formulas.includes(String.raw`u<\tan u=\frac{\sin u}{\cos u}`));
  assert.ok(step.text.includes(String.raw`正の $\frac{\cos u}{u}$`));
  for(const s of proof)for(const tex of s.formulas)strict(tex);
  assert.ok(byId.get('m3-trigonometric-limits-10-v1').hints[0].includes(String.raw`2\left(\frac{\sin x}{x}\right)^2`));
});

test('inverse derivatives and fence questions name the objects even when opened on their own',()=>{
  for(const key of ['practice-6','review-2']) {
    const q=byId.get('m3-inverse-derivative-'+key+'-v1');
    assert.match(q.prompt,/連続微分可能.*逆関数を \$g\$.*g'/);
  }
  const lesson=lessons.find(l=>l.slug==='m3-optimization-model');
  const target='m3-optimization-model-ready-2-v1';
  assert.ok(order(lesson).practice.some(q=>q.id===target));
  assert.ok(!repairs[target]);
  const tasks=['ready-2','guided-2','practice-4','practice-5','practice-parallel-side','review-2','review-endpoint'];
  const prompts=tasks.map(key=>byId.get('m3-optimization-model-'+key+'-v1').prompt);
  prompts.push(lesson.examples[1].prompt,math3GeometryCorrespondence[lesson.slug].steps[0].text);
  for(const prompt of prompts)assert.match(prompt,/壁を一辺とする長方形.*三辺.*\\mathrm m.*柵/);
});
