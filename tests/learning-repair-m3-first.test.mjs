import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from 'katex';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadDisplay} from '../scripts/test-display-module.mjs';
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

test('math III chapters 1–5 keep targeted repairs for warmups and both retained derivative checks',()=>{
  const warmup=lessons.flatMap(l=>order(l).warmup);
  const retained=['m3-derivatives-check-ready-value-v1','m3-derivatives-check-ready-structure-v1'].map(id=>byId.get(id));
  for(const q of retained) assert.ok(!warmup.some(current=>current.id===q.id),q.id);
  const originals=[...warmup,...retained];
  assert.deepEqual(new Set(Object.keys(repairs)),new Set(originals.map(q=>q.id)));
  for (const q of originals) {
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
test('continuity separates a cancelled factor, a missing value and the one-sided limits',async()=>{
  const {loadDisplay}=await import('../scripts/test-display-module.mjs');
  const {limitFigures}=await loadDisplay('Math3LimitDiagrams');
  const {illustratedStep}=await loadContent('../lib/example-diagram-order');
  const slug='m3-continuity';
  const example=lessons.find(l=>l.slug===slug).examples[0];
  assert.equal(illustratedStep(slug,0),undefined);
  assert.equal(limitFigures[slug][0],undefined);
  assert.ok(example.steps[0].text.includes("x\\ne5"));
  assert.ok(example.steps.at(-1).text.includes("f(5)=10"));
  assert.deepEqual(example.steps.map(s=>s.drawing.kind),["limit-value","limit-value"]);
  assert.deepEqual(example.steps.map(s=>s.drawing.task.mode),["hole","fill"]);
  for(const x of [0,2,3,4.5,5.5,6,8])assert.equal(x+5,(x*x-25)/(x-5));
  const join=limitFigures[slug][1];
  assert.equal(join.curves[0].to,0);
  assert.equal(join.curves[1].from,0);
  assert.ok(join.curves.every(c=>c.value(0)===1));
  assert.equal(join.curves[0].value(-1),0);
  assert.equal(join.curves[1].value(1),3);
  assert.equal(join.points[0].y,1);
  for(const [id,x,result] of [[3,2,"4"],[5,0,"\\frac{1}{2}"],[7,0,"1"],[11,3,"6"],[14,4,"8"]]){
    const q=byId.get((id===14?'m3-function-limits-check':slug)+'-'+id+'-v1');
    assert.ok(q.prompt.includes('$x='+x+'$')&&q.prompt.includes('$f('+x+')$'),q.id);
    assert.equal(q.answer,'$f('+x+')='+result+'$');
    assert.ok(q.steps.at(-1).text.includes(q.answer),q.id);
    assert.notEqual(q.steps.at(-1).text,q.answer,q.id);
  }
  assert.ok(byId.get(slug+'-7-v1').prompt.includes("弧度法"));
  assert.ok(byId.get(slug+'-10-v1').steps[0].text.includes("右から"));
});
test('the approach direction, cancelled factors and value at the point survive the last reveal',()=>{
  const visible=(slug,n)=>{
    const item=byId.get('m3-'+slug+'-'+n+'-v1');
    assert.ok(item.answerInSteps);
    const last=item.steps.at(-1);
    assert.notEqual(last.text,item.answer,item.id);
    return item.steps.map(s=>s.text).join(' ');
  };
  const side=n=>visible('one-sided-limits',n);
  assert.match(side(3),/x-1<0.*-\(x-1\).*=-1/);
  assert.match(side(7),/x\+2>0.*\\frac\{x\+2\}\{x\+2\}=1/);
  assert.match(side(9),/x<3.*\|x-3\|=3-x.*左極限は \$1\$/);
  assert.match(side(9),/x>3.*\|x-3\|=x-3.*右極限は \$-1\$/);
  assert.match(side(11),/左[^。]*-1/);
  assert.match(side(11),/右[^。]*1/);
  for(const n of [9,11])assert.match(side(n),/両側の極限はありません/);
  assert.match(visible('factorization-limits',4),/x\\ne2.*左.*-\\infty.*右.*\+\\infty.*極限はありません/);
  assert.match(visible('factorization-limits',12),/3-x=-\(x-3\).*x\\ne3.*-\(x-3\)\\to0/);
  assert.match(visible('limit-and-value',4),/f\(2\)=0.*x\\ne2.*f\(x\)=4/);
  assert.match(visible('function-limits-check',5),/f\(4\).*未定義.*x\\ne4.*f\(x\)=8/);
  assert.match(visible('function-limits-check',16),/f\(2\)=0.*x\\ne2.*=5/);
  for(const n of [3,4,7,9,11,12]){
    const q=byId.get('m3-exponential-log-limits-'+n+'-v1');
    for(const s of q.steps)for(const [,tex] of s.text.matchAll(/\$([^$]+)\$/g))strict(tex);
  }
});
test('a term is distinct from a partial sum, and a convergent sequence need not give a convergent series',()=>{
  const q=(slug,n)=>byId.get('m3-'+slug+'-'+n+'-v1');
  const work=(slug,n)=>q(slug,n).steps.map(s=>s.text).join(' ');
  for(const item of [4,8,12].map(n=>q('sequence-basics',n)).concat(q('sequences-check',15))){
    const [derive,check]=item.steps;
    assert.match(derive.text,/n\\ge2.*S_\{n-1\}.*一項/);
    assert.match(derive.tex,/a_n&=S_n-S_\{n-1\}/);
    assert.ok(derive.tex.includes('&='+item.answer.slice(5,-1)),item.id);
    assert.match(check.text,/a_1=S_1=.*n=1.*初項/);
    assert.ok(check.tex.startsWith(item.answer.slice(1,-1)),item.id);
    assert.match(check.tex,/n\\ge1/);
    strict(derive.tex);strict(check.tex);
  }
  const doubling=q('geometric-sequence-limit',10);
  assert.match(doubling.prompt,/初項.*0.*直前の項.*2.*倍/);
  assert.doesNotMatch(doubling.prompt,/公比/);
  assert.match(work('geometric-sequence-limit',12),/-1<r\\le1/);
  assert.match(work('geometric-series',10),/r=1.*部分和.*-1<r<1/);
  assert.match(work('infinite-series-meaning',6),/S_N=.*\\to2/);
  assert.match(work('infinite-series-meaning',8),/a_N=S_N-S_\{N-1\}\\to S-S=0/);
  const harmonic=lessons.find(l=>l.slug==='m3-infinite-series-meaning').examples[1];
  assert.match(harmonic.steps.at(-1).text,/2\^\{j-1\}.*2\^j.*S_\{2\^m\}.*発散/);
  const split=q('telescoping-series',3);
  assert.match(split.steps[0].text,/2=\(k\+2\)-k/);
  assert.doesNotMatch(split.steps[0].text,/frac/);
  assert.match(split.steps.at(-1).text,/\\dfrac1k-\\dfrac1\{k\+2\}/);
  assert.match(work('telescoping-series',10),/2\(k\+1\)-1.*N\+1\$ 項.*含まれません.*-\\frac1\{2N\+1\}/);
  assert.match(work('sequences-check',20),/両端.*近づく.*a_n\\to6/);
  for(const item of [...banks[1].exercises,...banks[1].lessons.flatMap(l=>l.examples)]){
    for(const s of item.steps)for(const [,tex] of s.text.matchAll(/\$([^$]+)\$/g))strict(tex);
  }
});
test('a derivative at zero uses nearby nonzero increments and a parametric quotient checks its denominator',()=>{
  const final=id=>byId.get('m3-'+id+'-v1').steps.at(-1).text;
  assert.match(final('differentiability-review-2'),/h\\ne0.*f\(h\)-f\(0\).*h\\to0.*f'\(0\)=0/);
  assert.match(final('parametric-derivative-practice-2'),/dx.*dt.*=2t.*t>0.*\\frac\{dy\}\{dt\}\\div\\frac\{dx\}\{dt\}.*\\frac1\{2t\}/);
  assert.match(byId.get('m3-sequence-convergence-9-v1').steps[0].text,/ある項から先はすべて/);
});
test('inverse derivatives locate the input before taking a reciprocal, even when the hint is closed',()=>{
  const task=s=>byId.get('m3-inverse-derivative-'+s+'-v1');
  for(const [kind,input,output] of [
    ['guided-1',3,9],['guided-2',0,1],['practice-1',2,7],
    ['practice-2',2,8],['practice-3',1,0],['review-1',4,16],
  ]){
    const q=task(kind), work=q.steps[0].text;
    const from=work.indexOf("f'("+input+")");
    assert.ok(from>0 && work.slice(0,from).includes(String(output)),q.id);
    assert.ok(work.includes("g'("+output+")=\\frac1{f'("+input+")}"),q.id);
    assert.equal(q.steps.length,1);
  }
  const missing=task('practice-4');
  assert.match(missing.prompt,/f\(x\)=16.*すべて/);
  assert.match(missing.steps[0].text,/x\^2=16.*x=\\pm 4.*入力.*逆関数は存在しません/);
  const flat=task('practice-5');
  assert.match(flat.steps[0].text,/f'\(0\)=0.*逆数が取れません/);
  assert.match(flat.steps[1].text,/差商.*発散/);
  for(const code of ['minimum','endpoint']) {
    const q=byId.get('m3-optimization-model-review-'+code+'-v1');
    assert.equal(q.steps.length,1);
    if(code==='endpoint')assert.match(q.steps[0].text,/14-2x.*A=x\(14-2x\).*14-4x>0.*右端.*=20/);
    else assert.match(q.steps[0].text,/6-x.*0<x<6.*0.*最小値はありません/);
  }
});

test('the inverse graph reflects a tangent triangle with exchanged legs on the same scale',async()=>{
  const {derivativeOperations}=await loadDisplay('../content/operations-iii/derivatives');
  const panel=derivativeOperations['m3-inverse-derivative'];
  const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
  for(const t of [0,.125,.25,.5,.75,.875,1]){
    const html=renderToStaticMarkup(panel.draw(t));
    assert.doesNotMatch(html,/math-error|NaN|Infinity/);
    const [a,b]=[...html.matchAll(/data-tangent-length="(1|4)" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"/g)]
      .map(m=>m.slice(2).map(Number));
    close(a[2],b[0]);
    close(a[3],b[1]);
    const [,cx,cy]=html.match(/<circle cx="([^"]+)" cy="([^"]+)"/);
    close((cx-a[0])*(b[3]-a[1]),(cy-a[1])*(b[2]-a[0]));
    if(t===0||t===1){
      const x=+cx, y=+cy;
      close(x,26+27*(t?4:2)); close(y,155-27*(t?2:4));
      close(b[2]-a[0],27*(t?4:1)); close(a[1]-b[3],27*(t?1:4));
      const colors=[...html.matchAll(/\\color\{(#[a-f\d]{6})\}([14])/g)];
      assert.ok(colors.some(m=>m[1]==='#176c82'&&m[2]==='1'));
      assert.ok(colors.some(m=>m[1]==='#925d16'&&m[2]==='4'));
    }
  }
});

test('turning the tangent triangle preserves lengths and only the last position is the normal',async()=>{
  const {derivativeOperations}=await loadDisplay('../content/operations-iii/derivatives');
  const panel=derivativeOperations['m3-normal-line'];
  const lesson=lessons.find(l=>l.slug==='m3-normal-line');
  assert.equal(lesson.introduction.length,2);
  assert.ok(lesson.introduction[1].includes('(-m,1)'));
  assert.ok(lesson.rule.includes('m=0')&&lesson.rule.includes('x=a'));
  assert.ok(panel.frames[0].includes('\\dfrac32'));
  assert.ok(panel.frames[1].includes('-\\dfrac23'));
  const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);
  for(let i=0;i<=24;i++){
    const t=i/24,html=renderToStaticMarkup(panel.draw(t));
    assert.doesNotMatch(html,/math-error|NaN|Infinity/);
    const [,x,y,deg]=html.match(/transform="translate\(([\d.]+) ([\d.]+)\)"[\s\S]*?data-normal-turn="" transform="rotate\(([-.\d]+)\)"/);
    const [,dx,dy]=html.match(/data-normal-turn=""[\s\S]*?<line x2="([^"]+)" y2="([^"]+)"/);
    const angle=-Number(deg)*Math.PI/180;
    const a=dx*Math.cos(angle)+dy*Math.sin(angle);
    const b=dx*Math.sin(angle)-dy*Math.cos(angle);
    close(angle,t*Math.PI/2);
    close(a*a+b*b,30*30*13);
    assert.ok(+x+a>0&&+x+a<324&&y-b>0&&y-b<181);
    assert.equal(html.includes('data-normal-perpendicular'),i===24);
    assert.equal(html.includes('>法線<'),i===24);
    if(i===0||i===24){
      close(a,30*(i===0?2:-3));
      close(b,30*(i===0?3:2));
      assert.ok(html.includes('\\color{#176c82}+2'));
      assert.ok(html.includes('\\color{#925d16}'+(i===0?'+3':'-3')));
    }else{
      assert.ok(!html.includes('\\color{'),'no axis-aligned changes during the turn');
    }
  }
});

test('opening the domain drops a right endpoint but keeps a height attained elsewhere',async()=>{
  const {math3Figures}=await loadDisplay('Math3FunctionDiagrams');
  const e=lessons.find(l=>l.slug==='m3-domain-range').examples[1];
  const f=math3Figures['m3-domain-range'][1];
  assert.match(e.prompt,/-1<x<2/);
  assert.match(e.steps.at(-1).text,/0\\le y<4/);
  for(const p of f.points){
    assert.equal(f.curves[0].value(p.x),p.y);
    assert.equal(!!p.open,p.x===-1||p.x===2);
  }
  assert.deepEqual(f.points.filter(p=>p.y===1).map(p=>[p.x,!!p.open]),[[-1,true],[1,false]]);
  assert.deepEqual(f.segments[0].from,[-1,1]);
  assert.deepEqual(f.segments[0].to,[1,1]);
  assert.ok(f.points.some(p=>p.x===2&&p.y===4&&p.open));
  assert.ok(f.points.some(p=>p.x===0&&p.y===0&&!p.open));
});

test('a harder follow-up does not replace the first recovery question',()=>{
  const cases=[
    ['chain-rule','1-2x','2x+1'],
    ['parametric-derivative','1-t^2','x=t^2'],
    ['quotient-derivative',String.raw`\dfrac{x+1}{x}`,String.raw`\frac{x}{x+1}`],
    ['choose-derivative',String.raw`x^2\sin(3x)`,String.raw`x\sin(x^2)`],
  ];
  for(const [slug,extension,recovery] of cases){
    const l=lessons.find(l=>l.slug==='m3-'+slug);
    const card=l.supplements.find(s=>s.id==='method');
    assert.ok(l.examples[0].prompt.includes(extension),slug);
    assert.ok(card.check.includes(recovery),slug);
    assert.notEqual(card.check,l.examples[0].prompt);
  }
});

test('a horizontal line crossing both branches is justified by two finite comparisons',()=>{
  const roots=lessons.find(l=>l.slug==="m3-roots-existence-count");
  const step=roots.examples[1].steps;
  assert.match(step[0].text,/f\(x\)=e\^x-x/);
  assert.match(step[1].tex,/f\(-2\)=e\^\{-2\}\+2>2/);
  assert.match(step[1].tex,/f\(2\)=e\^2-2>2/);
  assert.match(step[2].text,/連続性.*狭義単調/);
  assert.doesNotMatch(JSON.stringify(step),/g\(x\)|infty/);
  assert.match(roots.supplements.find(s=>s.id==='two-roots').text,/g\(x\)/);
});

test('a slope with magnitude other than one and a non-midpoint tangent distinguish the rules',async()=>{
  const {math3ApplicationFigures:figures}=await loadDisplay('Math3ApplicationDiagrams');
  const [graph,tangent,normal]=figures['m3-normal-line'][0].curves;
  assert.equal(graph.value(0),tangent.value(0));
  assert.equal(normal.value(0),tangent.value(0));
  const slope=line=>line.value(2)-line.value(1);
  assert.equal(slope(tangent),-2);
  assert.equal(slope(tangent)*slope(normal),-1);
  const {chordComparison}=await loadDisplay("TangentChange");
  const {left,right,height}=chordComparison(0);
  assert.deepEqual([left,right,height(left),height(right)],[1,4,4,1]);
  const chordSlope=(height(right)-height(left))/(right-left);
  assert.equal(chordComparison(0).c,(left+right)/2);
  assert.equal(chordComparison(0).slope,-16/25);
  assert.equal(chordComparison(1).c,2);
  assert.equal(chordComparison(1).slope,chordSlope);
  for(let i=0;i<=100;i++){
    const {c,tangent,slope}=chordComparison(i/100);
    assert.ok(left<c&&c<right);
    assert.equal(tangent(c),height(c));
    assert.ok(Math.abs((tangent(2)-tangent(1))-(-4/c**2))<1e-12);
    assert.equal(slope===chordSlope,c===2);
  }
});

test("the chain rule keeps both factors and their product together, with separate reasoning for endpoints",()=>{
  const steps=id=>byId.get("m3-"+id+"-v1").steps;
  const one=id=>{
    const worked=steps(id);
    assert.equal(worked.length,1,id);
    return worked[0].text;
  };
  const power=one("chain-rule-guided-1");
  for(const part of [String.raw`\frac{dy}{du}=4u^3`,String.raw`\frac{du}{dx}=3`,
      String.raw`4(3x-1)^3\cdot3=12(3x-1)^3`])assert.ok(power.includes(part));
  assert.ok(one("chain-rule-practice-9").includes(String.raw`3(x^2+1)^2\cdot2x=6x(x^2+1)^2`));
  assert.ok(one("chain-rule-functions-guided-2").includes(String.raw`2\cos x\cdot(-\sin x)=-2\cos x\sin x`));
  const logarithm=one("chain-rule-functions-practice-9");
  for(const part of [String.raw`x\ne0`,String.raw`2\log x`,"負",String.raw`\frac{2x}{x^2}=\frac{2}{x}`])assert.ok(logarithm.includes(part));
  for(const [id,k] of [["practice-3",2],["review-3",3]]){
    const pair=steps("chain-rule-"+id);
    assert.equal(pair.length,2);
    assert.ok(pair[0].text.includes(`\\sqrt{${k}h}`));
    assert.match(pair[0].text,/発散/);
    assert.ok(pair[1].text.includes(`x>-\\frac{1}{${k}}`));
  }
  const twice=steps("second-derivative-guided-2");
  assert.equal(twice.length,2);
  assert.ok(twice[0].text.includes("y'=e^x+(x+1)e^x=e^x(x+2)"));
  assert.ok(twice[1].text.includes("y''=e^x(x+2)+e^x=e^x(x+3)"));
  for(const id of ["product-derivative-guided-1","product-derivative-practice-3",
    "product-derivative-review-2","choose-derivative-practice-2","power-derivatives-practice-7"]){
    const expression=byId.get("m3-"+id+"-v1").answer.split("=")[1].split("$")[0];
    assert.ok(one(id).includes("="+expression+"$"),id);
  }
});
