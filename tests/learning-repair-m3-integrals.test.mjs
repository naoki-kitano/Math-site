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

test('math III chapters 6–8 keep a distinct short check for each opening or retained warmup', () => {
  const warmup = units.flatMap(l => order(l).warmup);
  const retained = ['definite-integrals-check-ready-2','rotation-direction-ready-2','integral-applications-check-ready-2'].map(question);
  for (const e of retained) assert.ok(!warmup.some(current => current.id === e.id), e.id);
  const originals = [...warmup, ...retained];
  assert.deepEqual(new Set(Object.keys(cards)), new Set(originals.map(e => e.id)));
  for (const e of originals) {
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

test('the common factor alone does not determine the integration method', () => {
  const worked=unit('choose-integral').examples;
  const reasons=[/指数.*微分.*定数倍/,/多項式.*展開.*べき/,/指数.*微分.*そろいません.*部分積分/];
  assert.equal(worked.length,reasons.length);
  for(const [i,example] of worked.entries()){
    assert.match(example.prompt,/\\int \(x-2\).*積分法.*理由/);
    assert.match(example.steps[0].text,reasons[i]);
    assert.doesNotMatch(example.title,/置換|展開|部分積分/);
  }
  for(const course of ['parts-introduction','parts-log-trig']){
    const ex=unit(course).examples.find(item=>item.steps.some(step=>step.transfer));
    assert.equal(ex.steps[1].transfer.template.includes('-\\int'),true);
    assert.match(ex.steps.at(-1).tex,/\\cancel\{(.+?)\}.*-\\cancel\{\1\}/);
  }
});

test('students choose a method before they see the reasoning', () => {
  const practice = order(unit('choose-integral')).practice;
  assert.equal(practice.length, 10);
  for (const e of [...practice, summary('indefinite-integrals', 24)]) {
    assert.doesNotMatch(e.hints[0], /部分積分|置換|展開すると|なので/);
    assert.ok(!e.answer.includes(e.hints[0]));
    assert.equal(e.steps[0].title, '方法を選ぶ');
    assert.ok(e.answer.startsWith(e.steps[0].text));
    assert.equal(e.steps.at(-1).title, '微分して検算');
    assert.match(e.steps.at(-1).text, /'.*=/);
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
  assert.equal(steps.length, 5);
  assert.match(steps[0].text, /\|\\cos\\theta\|.*\\cos\\theta>0/);
  assert.match(steps[2].text, /\\dfrac14\\sin2\\theta/);
  assert.match(steps[3].text, /\\dfrac\{dF\}\{dx\}=\\cos\\theta/);
  assert.match(steps[4].text, /積分定数/);
  const [root,inverse]=unit('trig-substitution').examples.map(ex=>ex.steps[1]);
  assert.equal(root.transfer.source,inverse.transfer.source);
  assert.equal(root.tex,String.raw`\cos\theta\,\cos\theta\,d\theta`);
  assert.equal(inverse.tex,String.raw`\dfrac1{\cos\theta}\,\cos\theta\,d\theta`);
  assert.deepEqual(root.transfer.parts.map(p=>[p.tex,p.color]),inverse.transfer.parts.map(p=>[p.tex,p.color]));
  assert.match(unit('trig-substitution').examples[1].steps[2].tex,/\\cancel.*\\cancel.*=\\int 1/);
  assert.match(unit('radical-substitution').examples[1].steps[1].tex,/\\cancel\{t\}.*\\cancel\{t\}/);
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
  assert.equal(item.steps[2].title, '微分して検算');
  assert.match(item.steps[2].text, /'.*x\^2.*\\log\(x\^2\)/);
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
  assert.match(item.steps[0].text, /上端.*外.*下端.*穴/);
  assert.match(item.steps[0].tex, /R=x-\(-2\)=x\+2.*r=0-\(-2\)=2/);
  assert.deepEqual(item.steps[0].drawing.task,{axis:-2,lower:"zero"});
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
  const length = unit('parametric-length').examples[1].steps;
  const area = unit('signed-area').examples[1].steps;
  assert.equal(length.length, 3);
  assert.equal(area.length, 3);
  assert.match(length[1].text, /速さ.*\\sqrt.*=2.*\\int_0.*\\frac\\pi4.*\\frac\\pi2/);
  assert.match(length[2].text, /円周.*速さ.*時間は半分/);
  assert.match(area[1].text, /定積分.*\\frac12-2=-\\frac32.*面積.*\\frac52/);
  assert.match(area[2].text, /積分してから絶対値.*\\frac32.*\|1-x\|/);
});
test('the primitive precedes its derivative, even when the hint is never opened', () => {
  let printed=0;
  for (const l of units.filter(l => l.chapter === '不定積分')) {
    const rows = [...l.examples, ...exercises.filter(e=>e.lesson===l.slug)];
    for (const item of rows) {
      const {steps} = item;
      if (!item.prompt.includes('を求め、微分して確かめなさい。')) continue;
      if (l.slug==='m3-trig-substitution' && item === l.examples[0]) {
        // It is simpler to check F while it is still written in the angle.
        assert.match(steps[2].text,/F=.*\+C/);
        assert.match(steps[3].text,/dF.*dx/);
        continue;
      }
      if (l.slug==='m3-indefinite-integrals-check' && (item === l.examples[0] || item.id==='m3-indefinite-integrals-check-guided-1-v1')) {
        // Independently authored chapter questions integrate and differentiate in one proof.
        assert.ok(steps.some(s=>/微分|導関数/.test(s.text)),item.prompt);
        continue;
      }
      printed++;
      const why=steps.slice(0,-1).map(s=>s.text).join(' ');
      const verify=steps.at(-1);
      assert.equal(verify.title,'微分して検算',item.id??item.prompt);
      if (verify.tex) {
        // A separate display keeps the primitive and its derivative on short lines.
        const result=steps.at(-2);
        assert.equal(typeof result.text,'string',item.prompt);
        assert.match(result.text,/積分定数/,item.prompt);
        assert.match(result.tex,/^F\(x\)=.+\+C\}?$/,item.prompt);
        assert.match(verify.tex,/^F'\(x\)=.+/,item.prompt);
        checkTex(result.tex);
        checkTex(verify.tex);
      } else {
        assert.match(verify.text,/'.*=/,item.id??item.prompt);
        assert.match(why,/原始関数は .*積分定数/);
      }
      assert.doesNotMatch(why,/検算/);
      if ('answer' in item) {
        const result=steps[0].title==='方法を選ぶ'?item.answer.slice(steps[0].text.length+1):item.answer;
        assert.ok(why.includes(result),item.id);
      }
      for (const step of steps) {
        assert.equal(typeof step.text,'string',item.prompt);
        for (const [,tex] of step.text.matchAll(/\$([^$]+)\$/g)) checkTex(tex);
      }
      if (why.includes('dt')) {
        assert.ok(why.indexOf('t=')>=0 && why.indexOf('t=')<why.indexOf('dt'),item.id??item.prompt);
      }
    }
  }
  assert.equal(printed,256);
  const radical=question('radical-substitution-practice-2');
  assert.match(radical.steps[0].text,/t=\\sqrt\{x\}.*x=t\^2.*dx=2t.*2t\^2.*2t-2/);
  assert.match(radical.steps[1].text,/t\^2-2t.*log.*戻し.*原始関数/);
  assert.match(question('power-integrals-review-2').steps[0].text,/\\log\|x\|.*4/);
});
test('the measured change of width uses the same variables and the actual finite ratio', () => {
  for (const [lesson,input,output,start] of [
    ['reverse-chain-integrals','x','u',1],
    ['substitution-integrals','x','t',2],
    ['radical-substitution','t','x',1],
  ]) {
    const scene=operations['m3-'+lesson];
    const show = t => renderToStaticMarkup(scene.draw(t));
    const label = (html,tex) => assert.ok(html.includes('data-tex="'+tex+'"'), lesson+' '+tex);
    assert.equal(scene.frames.length,2);
    for (const t of [0,.1,.25,.5,.75,.9,1]) {
      const html=show(t);
      assert.doesNotMatch(html,/math-error|NaN|Infinity/);
      const lines=[...html.matchAll(/<line x1="([^"]+)" x2="([^"]+)"/g)];
      assert.equal(lines.length,2);
      const [h,delta]=lines.map(([,a,b])=>(Number(b)-Number(a))/49);
      assert.ok(Math.abs(h-(1-.8*t))<1e-10);
      assert.ok(Math.abs(delta-((1+h)**2-1))<1e-10);
      label(html,String.raw`\Delta ${output}=${Number((delta/h).toFixed(2))}\,\Delta ${input}`);
      for (const [,tex] of html.matchAll(/data-tex="([^"]+)"/g)) checkTex(tex);
    }
    const first=show(0), last=show(1);
    label(first,String(start+3));
    label(first,String.raw`\Delta ${input}=1`);
    label(first,String.raw`\Delta ${output}=3`);
    label(last,String.raw`\Delta ${input}=0.2`);
    label(last,String.raw`\Delta ${output}=0.44`);
    assert.match(scene.frames[1],/比は \$2\$ に近づきます/);
  }
  const definite=operations['m3-definite-substitution'];
  assert.ok(definite.frames[0].includes('t=x^2+1'));
  assert.ok(definite.frames[1].includes(String.raw`\int_1^2\sqrt t\,dt`));
  // The drawing illustrates the introduction. The independent exercise
  // requires transforming a different pair of endpoints.
  const transfer=question('definite-substitution-practice-4');
  assert.ok(transfer.prompt.includes(String.raw`\int_2^3\sqrt{x+1}`));
  assert.ok(transfer.answer.includes(String.raw`\int_3^4\sqrt t\,dt`));
  assert.ok(!definite.frames.join('').includes(transfer.answer.split('$')[1]));
  assert.match(transfer.steps[0].text,/x=2.*t=3.*x=3.*t=4.*dt=dx.*\\int_3\^4/);
  const html=renderToStaticMarkup(definite.draw(1));
  for(const endpoint of ['x','t','0','1','2']) assert.ok(html.includes('data-tex="'+endpoint+'"'));
  assert.equal((html.match(/data-tex="1"/g)??[]).length,2);
});

test('a parameter can leave the integral only if the differential is for the other variable', ()=>{
  const {steps}=unit("dummy-variable").examples[1];
  const [first,next]=steps.slice(1,3);
  assert.equal(first.transfer.parts[0].tex,'x');
  assert.equal(next.transfer.parts[0].tex,'t^3');
  assert.match(first.tex,/^x\\int.*t\^3.*dt$/);
  assert.match(next.tex,/^t\^3\\int.*x.*dx$/);
  assert.match(steps[3].tex,/dfrac x4.*dfrac\{t\^3\}2/);
});

test('substitution keeps the image of each end in its slot before reversing orientation', ()=>{
  for(const [i,ex] of unit("definite-substitution").examples.entries()){
    const {source,sourceBelow,parts}=ex.steps[1].transfer;
    const [lo,hi]=i===0?['-1','3']:['2','0'];
    assert.deepEqual(parts.map(p=>p.tex),[lo,hi]);
    assert.ok(source.includes(parts[1].color)&&sourceBelow.includes(parts[0].color));
    assert.ok(ex.steps[1].tex.startsWith((i?'-':'')+'\\int_{'+lo+'}^{'+hi+'}'));
  }
  assert.match(unit('definite-substitution').examples[1].steps[2].tex,/^-\\int_2\^0.*=\\int_0\^2/);
});

test('the missing factor and the derivative of the angle are explicit even without hints',()=>{
  const steps=unit('substitution-integrals').examples[0].steps;
  assert.match(steps[1].text,/dt=2x.*x\\,dx=\\frac12\\,dt.*\\frac12\\int/);
  assert.match(question('substitution-integrals-practice-2').steps[0].text,/dt=3x\^2.*x\^2\\,dx=\\frac13\\,dt/);
  assert.match(unit('trig-substitution').examples[1].steps.at(-1).text,/\\cos\\theta\\frac\{d\\theta\}\{dx\}=1/);
  assert.match(question('trig-substitution-practice-2').steps.at(-1).text,/2\\cos\\theta\\frac\{d\\theta\}\{dx\}=1/);
});
test('a substitution defines its variable and both endpoints before integration',()=>{
  for(const [key,definition,ends] of [
    ['guided-1',/t=x\^2\+1.*dt=2x/,/x=0.*t=1.*x=1.*t=2/],
    ['practice-3',/t=2x.*dt=2/,/x=0.*t=0.*x=1.*t=2/],
    ['practice-5',/t=\\sin x.*dt=\\cos x/,/x=0.*t=0.*x=\\frac\\pi2.*t=1/],
  ]){
    const item=question('definite-substitution-'+key);
    const work=item.steps.map(s=>s.text).join(' ');
    assert.match(work,definition);
    assert.match(work,ends);
    assert.ok(work.indexOf('\\int')>work.search(ends));
    for(const [,tex]of work.matchAll(/\$([^$]+)\$/g)) checkTex(tex);
  }
  for(const key of ['guided-2','practice-6','review-2']){
    const item=question('definite-substitution-'+key);
    assert.match(item.steps[0].text,/dt=-dx.*x=0.*t=\d.*-[\\]int.*=\\int/);
  }
});

test('counterexamples define the functions before evaluating their integrals',()=>{
  const practice=question('integral-bounds-practice-4');
  const retry=question('integral-bounds-review-4');
  for(const q of [practice,retry]){
    assert.match(q.steps[0].text,/f\(x\)=.*g\(x\)=.*f\(0\)=/);
    assert.match(q.steps[1].text,/\\int.*f\(x\).*\\int.*g\(x\).*いえません/);
  }
  assert.match(retry.steps[0].text,/=-1<0=g\(0\)/);
  assert.match(retry.steps[1].text,/-2>-4/);
  assert.match(question('integral-bounds-practice-6').prompt,/両辺を \$0\$ から \$1\$ まで積分/);
});

test('a moving lower bound removes an area while both limits increase',()=>{
  const lesson=unit('moving-endpoints');
  const draw=operations[lesson.slug];
  assert.ok(lesson.introduction.some(t=>t.includes(String.raw`\int_{h(x)}^{g(x)}f(t)\,dt`)));
  assert.match(draw.frames[0],/\\int_x\^\{x\^2\}t\\,dt/);
  assert.match(draw.frames[1],/両端とも右へ/);
  assert.match(draw.frames[2],/変化を .*\\Delta x.*で割り.*\\Delta x.*に近づける.*2x\^3-x/);
  for(const t of [0,.25,.5,1,1.25,1.5,1.75,2]){
    const html=renderToStaticMarkup(draw.draw(t));
    const sides=[...html.matchAll(/<line data-band="[^"]+" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"/g)]
      .map(m=>m.slice(1).map(Number));
    assert.equal(sides.length,2);
    const [lower,upper]=sides.map(([x,y,X,Y])=>{
      assert.equal(x,X);
      assert.ok(Math.abs((x-31)/68-(y-Y)/30)<1e-9);
      return (x-31)/68;
    });
    assert.ok(Math.abs(lower**2-upper)<1e-9);
    if(t>0) {
      assert.ok(lower>1.5 && upper>2.25);
      assert.ok(html.includes('data-tex="\\Delta x"')&&html.includes('data-tex="\\Delta(x^2)"'));
    }
  }
});
test('reconstruct the integration intervals before summing pieces, even in a standalone retry',()=>{
  const {steps}=question('area-splitting-review-2');
  assert.equal(steps.length,2);
  assert.match(steps[0].text,/x\(1-x\).*x=0,1.*符号が変わ/);
  assert.equal(steps[0].drawing.keepWithText,true);
  const {task}=steps[0].drawing;
  assert.deepEqual(task,{first:[0,1,0],second:[1,0,0],interval:[-1,2]});
  assert.match(steps[1].text,/\\int_\{-1\}\^0\(x\^2-x\).*\\int_0\^1\(x-x\^2\).*\\int_1\^2\(x\^2-x\).*\\dfrac\{11\}6/);
  const from=slug=>question(slug).steps.map(s=>s.text).join(" ");
  assert.match(from("signed-area-practice-4"),/\\pi.*-\\cos x.*定積分.*=0.*面積.*=4/);
  assert.match(from("horizontal-area-review-2"),/pm2.*横幅.*4-y\^2.*\\,dy.*\{32\}3/);
  assert.match(from("between-curves-practice-4"),/x=0,1.*高さ.*\\sqrt.*\\int_0\^1.*=\\dfrac16/);
});

test('measure both radii from the specified axis before integrating a washer',()=>{
  for(const [key,axis,volume] of [
    ['washer-volume-practice-6',2,5],['washer-volume-review-4',3,8],
  ]){
    const {steps}=question(key);
    const first=steps[0];
    assert.equal(first.drawing.task.axis,axis);
    assert.ok(first.tex.includes('R='+axis+'-0='+axis)&&first.tex.includes('r='+axis+'-x'));
    assert.match(first.text,/下端.*外.*上端.*穴/);
    assert.match(steps[1].text,/断面積/);
    assert.ok(steps.at(-1).text.includes('\\dfrac{'+volume+'\\pi}3'));
  }
  const vertical=question('rotation-direction-practice-4').steps[0].text;
  assert.match(vertical,/x=0.*右端.*外半径.*左端.*内半径.*1-y\^2.*\\,dy/);
  const area=question('cross-section-volume-practice-5');
  assert.ok(area.prompt.includes('\\int_a^b'));
  assert.match(area.steps[0].text,/\\mathrm\{cm\}\^2.*\\mathrm\{cm\}\^3.*立方センチメートル/);
});

test('distinguish the speed of a given parametrization from the shape of its path',()=>{
  const half=question('parametric-length-guided-2');
  assert.doesNotMatch(half.hints[0],/半円の速さは一定/);
  assert.match(half.steps[0].text,/x'=-2\\sin t.*y'=2\\cos t.*\\sqrt.*=2.*\\int.*=2\\pi/);
  const arc=question('graph-length-review-2');
  assert.match(arc.steps[0].text,/y'=.*1-x\^2.*\\int/);
  assert.match(arc.steps[1].text,/x=\\sin t.*dx=\\cos t.*\\cos t>0.*\\int.*=\\dfrac\\pi3/);
});

test('a distance or displacement calculation closes with a unit and preserves its sign convention',()=>{
  const motion=unit("displacement-distance");
  const examples=motion.examples;
  for(const it of [...examples,...exercises.filter(q=>q.lesson===motion.slug&&/^m3-displacement-distance-/.test(q.id))]){
    assert.ok(it.steps.at(-1).text.includes('メートル'),it.id??it.title);
  }
  assert.match(question("displacement-distance-practice-5").steps[0].text,/\\int_0\^4\(2-t\).*0\$ メートル/);
  assert.match(question("displacement-distance-practice-6").steps[0].text,/t=2.*速さ.*\\int_0\^2\(2-t\).*\\int_2\^4\(t-2\).*4\$ メートル/);
});
test('a shifted axis exchanges the near and far ends and preserves the two radii on rotation',async()=>{
  const {shiftedLabels,shiftedSection,sweepRing}=await loadContent("../lib/washer");
  const tasks=exercises.filter(q=>q.steps[0]?.drawing?.kind==="shifted-washer");
  const axes=new Set();
  for(const {prompt,steps} of tasks){
    const {task}=steps[0].drawing;
    const {axis,lower}=task;
    axes.add(axis);
    assert.ok(prompt.includes("y="+axis+"$"),prompt);
    assert.ok(prompt.includes(lower==="zero"?"0\\le y\\le x":"x^2\\le y\\le x"),prompt);
    const labels=shiftedLabels(task);
    assert.equal(labels.R,axis>0?""+axis:"x+"+(-axis));
    assert.equal(labels.r,axis>0?axis+"-x":axis===-1?"x^2+1":"2");
    for(let i=0;i<=50;i++){
      const x=i/50;
      const a=lower==="square"?x*x:0,b=x;
      const fromLower=Math.abs(a-axis),fromUpper=Math.abs(b-axis);
      const {outer,inner,far,near}=shiftedSection(task,x);
      assert.equal(outer,Math.max(fromLower,fromUpper));
      assert.equal(inner,Math.min(fromLower,fromUpper));
      assert.equal(far,axis>0?a:b);
      assert.equal(near,axis>0?b:a);
      const squared=axis>0?2*axis*x-x*x:axis===-2?x**2+4*x:2*x-x**2-x**4;
      assert.ok(Math.abs(outer**2-inner**2-squared)<1e-12);
      const {outerArc,innerArc}=sweepRing(outer,inner,1);
      for(const [path,r] of [[outerArc,outer],[innerArc,inner]]){
        for(const [u,v] of path)assert.ok(Math.abs(Math.hypot(u,v)-r)<1e-12);
      }
    }
  }
  assert.deepEqual([...axes].sort((a,b)=>a-b),[-2,-1,2,3]);
});

test('a worked example asks for a new decision after the animated calculation', () => {
  const example=(name,i=0)=>unit(name).examples[i];
  const work=e=>e.steps.map(step=>step.text).join(' ');
  const negative=example('power-integrals',1);
  assert.match(negative.prompt,/\\dfrac1\{-x\}.*x<0/);
  assert.match(work(negative),/-\\log\(-x\)\+C/);
  assert.match(work(example('indefinite-integrals-check')), /差は定数.*\\log 2/);
  assert.match(work(example('definite-meaning')), /0\$ です。.*1\+1=2/);
  assert.match(work(example('moving-endpoints')), /変化率.*2x\^3/);
  assert.doesNotMatch(work(example('moving-endpoints')),/速さ/);
  assert.match(work(example('riemann-sums')), /15\}\{32\}>\\frac13/);
  assert.match(work(example('riemann-sums',1)), /\\frac1n.*1\+x.*\\frac73/);
  const ring=example('washer-volume',1);
  assert.match(ring.prompt,/\\pi\(1-x\)\^2/);
  assert.match(work(ring),/\\frac\\pi4.*\\frac\{3\\pi\}4.*\\pi\(1-x\^2\).*\\frac\{2\\pi\}\{3\}/);
});

test('the same region gives a disk around the vertical axis and a washer around the horizontal axis', async () => {
  const {parabolaSection}=await loadContent('../lib/washer');
  const [first,second]=unit('rotation-direction').examples;
  for(const [task,axis] of [[first,'y'],[second,'x']]){
    assert.match(task.prompt,/-1\\le x\\le0.*x\^2\\le y\\le1/);
    assert.deepEqual(task.steps[0].drawing,{kind:'rotation-slice',task:axis});
  }
  for(let x=-1; x<=0; x+=1/16){
    const disk=parabolaSection('y',x),washer=parabolaSection('x',x);
    assert.deepEqual(disk.far,[x,x*x]);
    assert.deepEqual(washer.near,disk.far);
    assert.deepEqual(disk.foot,[0,x*x]);
    assert.deepEqual(disk.near,disk.foot);
    assert.deepEqual(washer.foot,[x,0]);
    assert.deepEqual(washer.far,[x,1]);
    assert.equal(disk.inner,0);
    assert.equal(disk.outer**2,x*x);
    assert.equal(washer.outer**2-washer.inner**2,1-x**4);
  }
  assert.match(first.steps[0].text,/x=-\\sqrt y/);
  assert.match(first.steps[1].text,/0-\(-\\sqrt y\)/);
  assert.match(first.steps.at(-1).text,/\\int_0\^1 y.*\\frac\\pi2/);
  assert.match(second.steps.at(-1).text,/\\int_\{-1\}\^0\(1-x\^4\).*\\frac\{4\\pi\}5/);
});

test('the worked diagrams have their own lengths, time labels and signed areas', async () => {
  const {math3IntegralApplicationFigures:f}=await loadDisplay('Math3IntegralApplicationDiagrams');
  const {rotationSlice}=await loadContent('../lib/washer');
  for(const [lesson,profile] of [['disk-volume','disk'],['washer-volume','ring']]){
    assert.deepEqual(unit(lesson).examples[0].steps[0].drawing,{kind:'rotation-slice',task:profile});
    const {foot,near,far,inner,outer}=rotationSlice(profile);
    const isDisk=profile==='disk',x=isDisk?3/4:1/2;
    assert.deepEqual(foot,[x,0]);
    assert.deepEqual(near,[x,isDisk?0:x]);
    assert.deepEqual(far,[x,isDisk?Math.sqrt(1-x):1]);
    const circles=f['m3-'+lesson][1].circles;
    assert.equal(outer,circles[0].r);
    assert.equal(inner,circles[1]?.r??0);
  }
  const [base,height]=f['m3-cross-section-volume'][0].segments;
  assert.equal(base.to[0]+height.to[1],1);
  assert.equal(base.to[0]*height.to[1],2/9);
  const quarter=f['m3-parametric-length'][0];
  assert.match(quarter.points[1].symbol,/\\pi\}\{4\}/);
  assert.equal(quarter.arcs[0].to,2*(Math.PI/4));
  const g=f['m3-displacement-distance'][1];
  const distances=g.areas.map(a=>(a.to-a.from)*(a.upper((a.to+a.from)/2)-a.lower((a.to+a.from)/2)));
  assert.deepEqual(distances,[1,4]);
  assert.deepEqual([0,1,3].map(g.curves[0].value),[2,0,-4]);
  const [displacement,distance]=unit('displacement-distance').examples;
  assert.match(displacement.steps.at(-1).text,/-3\$ メートル/);
  assert.match(distance.steps.at(-1).text,/1\+4=5\$ メートル/);
});
