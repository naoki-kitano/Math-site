import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadContent} from '../scripts/content-module.mjs';
import {loadDisplay} from '../scripts/test-display-module.mjs';

const {lessons, exercises, exerciseById} = await loadContent('lessons');
const {lessonQuestionOrder} = await loadContent('lesson-question-order');
const {warmupRepairsM3Integrals: cards} = await loadContent('warmup-repairs-m3-integrals');
const {integralOperations: operations} = await loadDisplay('../content/operations-iii/integrals');
const units = lessons.filter(l => ['不定積分', '定積分', '積分の応用'].includes(l.chapter));
const unit = key => units.find(l => l.slug === 'm3-' + key);
const order = l => lessonQuestionOrder(l, exercises.filter(e => e.lesson === l.slug));
const question = key => exerciseById['m3-' + key + '-v1'];
const summary = (chapter, n) => question(chapter + '-check-practice-' + n);
const checkTex = tex => katex.renderToString(tex, {strict:'error', throwOnError:true, trust:false});

test('every pre-explanation exercise in III chapters 6–8 gets a different short check on the prerequisite', () => {
  const warmup = units.flatMap(l => order(l).warmup);
  assert.deepEqual(new Set(Object.keys(cards)), new Set(warmup.map(e => e.id)));
  for (const e of warmup) {
    const card = cards[e.id];
    assert.notEqual(card.check, e.prompt, e.id);
    for (const [field, value] of Object.entries(card)) {
      if (field === 'tex') {
        if (value) checkTex(value);
        continue;
      }
      assert.ok(value.trim(), e.id + ' ' + field);
      assert.equal(value.split('$').length % 2, 1, e.id);
      for (const [, tex] of value.matchAll(/\$([^$]+)\$/g)) checkTex(tex);
    }
  }
  for (const key of ['integral-bounds-ready-1', 'definite-integrals-check-ready-2', 'signed-area-ready-2', 'between-curves-ready-2', 'disk-volume-ready-2', 'rotation-direction-ready-1', 'graph-length-ready-2', 'parametric-length-ready-1', 'moving-endpoints-ready-1']) {
    assert.doesNotMatch(JSON.stringify(cards[question(key).id]), /\\\\int|積分|回転体|\\theta/);
  }
  const [parts] = order(unit('definite-parts')).warmup;
  assert.match(cards[parts.id].check, /原始関数/);
  assert.match(cards[parts.id].answer, /3e\^x/);
  assert.match(cards[question('parametric-length-ready-1').id].answer, /-2\\sin t/);
});

test('linear and radical warmups use known integrals and define no new substitution', () => {
  const [linear] = order(unit('linear-inner-integrals')).warmup;
  assert.match(linear.answer, /x\^2\+x\+C/);
  assert.doesNotMatch(JSON.stringify([linear, cards[linear.id]]), /中身の微分|\(2x\+1\)\^2/);
  assert.match(unit('linear-inner-integrals').introduction.join(''), /差は定数/);
  const [root] = order(unit('radical-substitution')).warmup;
  assert.ok(root.steps[0].text.includes(String.raw`x^{-\frac12}`));
  assert.doesNotMatch(JSON.stringify([root, cards[root.id]]), /置換|t=|dt/);
  const reverse = question('reverse-chain-integrals-practice-6');
  assert.match(reverse.hints[0], /u=x\^2\+1/);
  assert.match(reverse.steps[0].text, /u'=2x/);
});

test('the names even and odd occur in the definition and subsequent decisions only', () => {
  const l = unit('integral-symmetry'), {warmup, practice} = order(l);
  assert.deepEqual(warmup.map(e => e.id), ['m3-integral-symmetry-ready-1-v1']);
  assert.match(warmup[0].prompt, /f\(-x\).*f\(x\)/);
  assert.doesNotMatch(JSON.stringify([warmup, cards[warmup[0].id]]), /偶|奇/);
  assert.match(l.introduction[0], /f\(-x\)=f\(x\).*偶関数.*f\(-x\)=-f\(x\).*奇関数/);
  assert.match(practice[0].answer, /奇関数/);
  assert.match(practice[1].answer, /偶関数/);
  assert.match(question('integral-symmetry-practice-2').answer, /使えません/);
  assert.match(summary('definite-integrals', 15).answer, /^使えます/);
});

test('students choose a method before they see the reasoning', () => {
  const practice = order(unit('choose-integral')).practice;
  assert.equal(practice.length, 10);
  for (const e of [...practice, summary('indefinite-integrals', 24)]) {
    assert.doesNotMatch(e.hints[0], /部分積分|置換|展開すると|なので/);
    assert.ok(!e.answer.includes(e.hints[0]));
    assert.equal(e.steps[0].title, '方法を選ぶ');
    assert.ok(e.answer.startsWith(e.steps[0].text));
    assert.ok(e.steps.some(s => s.text.includes('検算')));
  }
  assert.match(summary('indefinite-integrals', 24).answer, /部分積分/);
});

test('chapter reviews retain the original decision but include conditions not rehearsed earlier', () => {
  for (const name of ['indefinite-integrals', 'definite-integrals', 'integral-applications']) {
    const l = unit(name + '-check');
    const earlier = units.filter(other => other.chapter === l.chapter && other !== l);
    const earlierPrompts = new Set(earlier.flatMap(t => order(t).practice.map(e => e.prompt)));
    const ownExamples = new Set(l.examples.map(ex => ex.prompt));
    const practice = order(l).practice;
    assert.ok(practice.filter(e => !earlierPrompts.has(e.prompt)).length >= 7, name);
    assert.ok(practice.every(e => !ownExamples.has(e.prompt)), name);
  }
  const q = n => summary('integral-applications', n);
  assert.match(q(5).answer, /分ける必要はなく/);
  assert.match(q(14).family, /washer-value$/);
  assert.match(q(14).answer, /4\\pi\}\{21/);
  assert.match(q(16).steps[0].text, /\\,dy/);
  assert.match(q(26).family, /shifted-value$/);
  assert.match(q(26).prompt, /y=-1/);
  assert.match(q(26).answer, /7\\pi\}\{15/);
  assert.match(summary('definite-integrals', 20).answer, /k-1/);
  assert.match(summary('definite-integrals', 26).answer, /等しくありません/);
});

test('isolated motion and cross-section questions include the units or axis being used', () => {
  for (const slug of ['displacement-distance', 'cross-section-volume', 'integral-applications-check']) {
    const l = unit(slug);
    const prompts = [...exercises.filter(e => e.lesson === l.slug), ...l.examples].map(e => e.prompt);
    const all = [...prompts, ...l.supplements.map(s => s.check)];
    for (const text of all) {
      if (/v\(t\)=/.test(text)) assert.match(text, /時刻 \$t\$ は秒、速度 \$v\$ はメートル毎秒/);
      if (/断面が|断面の面積が/.test(text)) {
        const vertical = /\\le y\\le/.test(text);
        assert.match(text, vertical ? /\$y\$ 軸に垂直な断面/ : /\$x\$ 軸に垂直な断面/);
      }
      assert.doesNotMatch(text, /垂直断面/);
    }
  }
  assert.match(summary('integral-applications', 23).answer, /\\dfrac32/);
  assert.match(summary('integral-applications', 24).answer, /\\dfrac52/);
});

test('trigonometric substitution separates integration, derivative and back-substitution', () => {
  const {steps} = unit('trig-substitution').examples[0];
  assert.equal(steps.length, 4);
  assert.match(steps[1].text, /\\dfrac14\\sin2\\theta/);
  assert.match(steps[2].text, /\\dfrac\{dF\}\{dx\}=\\cos\\theta/);
  assert.match(steps[3].text, /積分定数/);
});

test('partial integration uses a fixed rectangle and a point shared by both cuts', () => {
  for (const slug of ['m3-parts-introduction', 'm3-definite-parts']) {
    const scene = operations[slug];
    const end = slug === 'm3-definite-parts' ? '1' : 'x';
    assert.ok(scene.frames[1].includes('\\int_0^' + end + ' e^t'));
    assert.ok(scene.frames[2].includes('d(e^t)=e^t\\,dt'));
    assert.ok(scene.frames[2].includes('\\int_0^' + end + ' te^t'));
    const at = t => renderToStaticMarkup(scene.draw(t));
    const rect = at(0).match(/<rect [^>]+>/)[0];
    for (const t of [0.5, 1, 1.5, 2, 2.5, 3]) assert.ok(at(t).includes(rect));
    const spans = [1, 1.5, 2].map(t => {
      const html = at(t);
      assert.ok(html.includes('data-tex="t"') && html.includes('data-tex="e^t"'));
      const lines = [...html.matchAll(/<line x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"[^>]*stroke-width="4\.5"/g)]
        .map(m => m.slice(1).map(Number));
      const [[x, bottom, x2, y], [left, y2, right, y3]] = lines;
      assert.equal(x, x2);
      assert.equal(x, right);
      assert.equal(y, y2);
      assert.equal(y, y3);
      return [right - left, bottom - y];
    });
    const width = Number(rect.match(/width="([^"]+)"/)[1]);
    const height = Number(rect.match(/height="([^"]+)"/)[1]);
    for (const [w,h] of spans) {
      assert.ok(w > 0 && w < width);
      assert.ok(Math.abs(h / height - Math.exp(w / width - 1)) < 1e-10);
    }
  }
});

function checkTransfer(chapter, n, sourceKey) {
  const item = summary(chapter, n), source = question(sourceKey);
  const retry = question(chapter + '-check-review-' + n);
  const lesson = unit(chapter + '-check');
  assert.notEqual(item.prompt, source.prompt);
  assert.notEqual(item.answer, source.answer);
  assert.notEqual(item.hints[0], source.hints[0]);
  assert.ok(!exercises.some(q => q.lesson !== item.lesson && q.prompt === item.prompt));
  assert.equal(item.kind, source.kind);
  assert.equal(item.family, retry.family);
  assert.equal(item.repair, retry.repair);
  assert.notEqual(item.prompt, retry.prompt);
  const repair = lesson.supplements.find(s => s.id === item.repair);
  assert.ok(repair);
  assert.notEqual(repair.check, item.prompt);
  assert.notEqual(repair.check, retry.prompt);
  return {item, repair};
}

test('chapter 6 checks the derivative of a squared log argument on both sides of zero', () => {
  const {item, repair} = checkTransfer('indefinite-integrals', 23, 'parts-log-trig-practice-4');
  assert.equal(item.family, 'm3-parts-log-trig-parts-log');
  assert.match(item.prompt, /x\^2\\log\(x\^2\).*0.*含まない/);
  assert.doesNotMatch(item.hints[0], /\\dfrac|部分積分/);
  assert.ok(item.steps[0].text.includes(String.raw`\dfrac{2x}{x^2}=\dfrac2x`));
  assert.equal(item.steps[0].title, '方法を選ぶ');
  assert.ok(item.steps[1].text.includes(String.raw`\dfrac23\int x^2\,dx`));
  assert.match(item.steps[1].text, /検算/);
  assert.ok(item.answer.includes(String.raw`\dfrac{x^3}3\log(x^2)-\dfrac{2x^3}9+C`));
  assert.match(repair.check, /x>0.*\\log\(x\^3\)/);
  assert.ok(repair.answer.includes(String.raw`\dfrac{3x^2}4+C`));
  // The derivative of the product contributes +2x²/3, exactly cancelled by the second term.
  const F = x => x**3 * Math.log(x*x) / 3 - 2*x**3 / 9;
  const h = 1e-5;
  for (const x of [-3, -1, -0.25, 0.25, 1, 3]) {
    assert.ok(Math.abs((F(x+h)-F(x-h))/(2*h) - x*x*Math.log(x*x)) < 1e-7);
  }
});

test('chapter 8 changes the side of the axis but keeps the washer setup family', () => {
  const {item, repair} = checkTransfer('integral-applications', 13, 'washer-volume-practice-5');
  assert.equal(item.family, 'washer-volume-shifted-setup');
  assert.match(item.prompt, /y=-2.*積分で表し/);
  assert.doesNotMatch(item.hints[0], /x\+2|外半径は|内半径は/);
  assert.match(item.steps[0].text, /外半径.*x-\(-2\)=x\+2.*内半径.*0-\(-2\)=2/);
  assert.ok(item.answer.includes(String.raw`\pi\int_0^1\bigl((x+2)^2-4\bigr)\,dx`));
  assert.match(repair.check, /y=-3/);
  assert.match(repair.answer, /\(x\+3\)\^2-9/);
  for (const x of [0, 0.25, 0.5, 1]) {
    const radii = [0, x].map(y => Math.abs(y - (-2)));
    assert.equal(Math.max(...radii)**2 - Math.min(...radii)**2, (x+2)**2 - 4);
  }
});

test('chapter 8 distinguishes total path length from the length of a retraced segment', () => {
  const {item, repair} = checkTransfer('integral-applications', 20, 'parametric-length-practice-2');
  assert.equal(item.family, 'parametric-length-param-length');
  assert.match(item.prompt, /-1.*1.*3t\^2,4t\^2.*合計.*図形の長さ/);
  assert.doesNotMatch(item.hints[0], /往復|原点|速さ|10/);
  assert.match(item.steps[0].text, /10\|t\|.*\\int_0\^1 10t\\,dt=5/);
  assert.match(item.answer, /進んだ長さは \$10\$、図形の長さは \$5\$/);
  assert.match(repair.check, /t\^2,0/);
  assert.match(repair.answer, /2\|t\|.*進んだ長さは \$2\$、図形の長さは \$1\$/);
  const point = t => [3*t*t, 4*t*t];
  const length = (a,b) => Math.hypot(...point(a).map((x,i) => point(b)[i] - x));
  assert.equal(length(-1,1), 0);
  assert.equal(length(0,1), 5);
  assert.equal(length(-1,0) + length(0,1), 10);
  for (const t of [-1, -0.5, 0, 0.5, 1]) assert.equal(Math.hypot(6*t,8*t),10*Math.abs(t));
});

const {slices,cut,roundTrips,trace}=await loadContent("../lib/integral-pictures");

test("an area sweep keeps both endpoints on their own boundary at the same coordinate",()=>{
  assert.equal(Object.keys(slices).length,8);
  for(const [id,slice] of Object.entries(slices)){
    const q=exerciseById[id], {variable,from,to,gap}=slice;
    const vertical=variable==="x",i=vertical?0:1,j=1-i;
    assert.ok(q.prompt.includes((vertical?"y=x+":"x=y+")+gap));
    assert.ok(q.prompt.includes((vertical?"y=x":"x=y")+"$")||q.prompt.includes("x=y,"));
    assert.ok(q.prompt.includes(variable+"="+from)||q.prompt.includes(from+"\\le "+variable));
    assert.ok(q.prompt.includes(variable+"="+to)||q.prompt.includes(","+to)||q.prompt.includes("\\le"+to)||q.prompt.includes("\\le "+to));
    const setup=q.id.includes("practice-5");
    if(setup){
      assert.ok(q.answer.includes("d"+variable));
      assert.ok(q.answer.replaceAll(/[{}]/g,"").includes("int_"+from+"^"+to),id);
    }else assert.ok(q.answer.includes("$"+(to-from)*gap+"$"));
    for(let n=0;n<=128;n++){
      const {low,high}=cut(slice,n/128);
      assert.equal(low[i],high[i]);
      assert.equal(low[i],from+(to-from)*n/128);
      assert.equal(low[j],low[i]);
      assert.equal(high[j],low[i]+gap);
      assert.equal(Math.hypot(high[0]-low[0],high[1]-low[1]),gap);
    }
  }
});

test("the return doubles travel while leaving the length of the geometric segment unchanged",()=>{
  assert.equal(Object.keys(roundTrips).length,2);
  for(const [id,trip] of Object.entries(roundTrips)){
    const q=exerciseById[id],d=Math.hypot(trip.x,trip.y);
    assert.ok(q.prompt.includes(`(${trip.x}t^2,${trip.y}t^2)`));
    assert.ok(q.answer.includes("$"+d+"$")&&q.answer.includes("$"+2*d+"$"));
    let last=trace(trip,0),distance=0;
    for(let n=0;n<=128;n++){
      const f=n/128,current=trace(trip,f);
      distance+=Math.hypot(current.x-last.x,current.y-last.y);
      assert.equal(current.x,trace(trip,1-f).x);
      assert.equal(current.y,trace(trip,1-f).y);
      assert.equal(current.t,2*f-1);
      assert.equal(current.x,current.t**2*trip.x);
      assert.equal(current.y,current.t**2*trip.y);
      assert.ok(Math.abs(current.travelled-distance)<1e-10,id);
      assert.equal(current.covered,Math.min(d,current.travelled));
      if(f===.5)assert.equal(current.x+current.y,0);
      last=current;
    }
    assert.equal(last.covered,d);
    assert.equal(last.travelled,2*d);
  }
});
test('after the definition, distinguish the value of the integrand from the integral over a point',async()=>{
  const q=question('integral-function-ready-2');
  const other=exerciseById['review-'+q.id];
  const {lessonPath}=await loadContent('../lib/lesson-layout');
  const path=lessonPath(unit('integral-function'),exercises.filter(e=>e.lesson===q.lesson));
  assert.ok(path.practice.some(item=>item.id===q.id));
  assert.ok(!path.warmup.some(item=>item.id===q.id));
  assert.equal(other.pairedReviewOf,q.id);
  assert.ok(q.prompt.includes('f(3)=7')&&q.prompt.includes('F(3)'));
  assert.ok(other.prompt.includes('g(-2)<0')&&other.prompt.includes('G(-2)'));
  for(const [item,formula] of [[q,'F(3)=0'],[other,'G(-2)=0']]){
    assert.match(item.prompt,/理由/);
    const working=item.steps.map(s=>s.text).join(' ');
    assert.ok(working.includes(formula)&&working.includes('幅が $0$'),item.id);
    assert.ok(!item.hints.join('').includes(formula));
  }
});
test('the last line connects the calculation to the limits, sign or geometric length', () => {
  const solution = key => {
    const q = question(key);
    assert.ok(q.answerInSteps);
    assert.notEqual(q.steps.at(-1).text, q.answer, key);
    return q.steps.map(s => s.text).join(' ');
  };
  assert.match(solution('definite-substitution-practice-1'), /dt=2x.*x=0.*t=1.*x=1.*t=2.*\\int_1\^2.*\\log2/);
  assert.match(solution('definite-parts-practice-1'), /x>0.*\\frac1x.*x=1.*=e-\(e-1\)=1/);
  assert.match(solution('signed-area-guided-2'), /x=1.*左.*下.*定積分.*=0.*面積.*=1/);
  assert.match(solution('signed-area-review-2'), /-2\+\\frac12=-\\frac32.*2\+\\frac12=\\frac52/);
  assert.match(solution('disk-volume-practice-6'), /上端.*1.*断面積.*\\pi.*=2\\pi/);
  assert.match(solution('graph-length-guided-2'), /y'.*\\sqrt.*\\frac54.*=5/);
  assert.match(solution('parametric-length-practice-2'), /\\sqrt\{3\^2\+4\^2\}=5.*\\int_0\^1.*=5/);
  for (const slug of ['parametric-length', 'signed-area']) {
    const {steps} = unit(slug).examples[1];
    assert.equal(steps.length, 2);
    assert.match(steps[1].text, slug === 'parametric-length' ? /速さ.*\\sqrt.*=1.*\\int_0.*\\frac\\pi2/ : /定積分.*-\\frac12.*\\frac32.*面積.*\\frac52/);
  }
});
