import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import {loadContent as get} from "../scripts/content-module.mjs";
const {juniorLessons:lessons,juniorExercises:exercises,juniorBanks:banks}=await get('junior');
const {foundationMap,foundationsFor,knownExercise,knownReviewOf}=await get('foundation-links');
// A dedicated tex field is rendered by Formula, so it has no inline
// delimiters. Treat its entire value as a single expression, including
// isolated variables, and apply exactly the same strict parser below.
function* strings(value,key=''){
 if(typeof value==='string'){
  if(key==='tex'||key==='workingTex'){
   assert.doesNotMatch(value,/\$/);
   yield '$'+value+'$';
  }else yield value;
 }else if(value&&typeof value==='object'){
  // Transfers and rearranged factors also go straight to Formula.
  const formula=Array.isArray(value.parts)&&typeof value.source==="string";
  const rearranged=Array.isArray(value)&&key==="term-list";
  for(const [k,v] of Object.entries(value)){
    const tex=rearranged||(formula&&["source","sourceBelow","template","target"].includes(k));
    if(value.kind==="term-groups"&&k==="task")yield* strings(v,"reordering");
    else if(key==="reordering"&&k==="terms")yield* strings(v,"term-list");
    else yield* strings(v,tex?"tex":k);
  }
 }
}
const qs=(slug,family)=>{const s=banks.find(b=>b.lesson.slug==='jr-'+slug).skills.find(s=>s.id===family);return [s.sample,...s.items];};
const ns=[3,1,2,4,5,6,7,8];
const chapterCases={
 'jr-numbers-check':[
  ['jr-order-powers-power',/括弧を一組/,/負の数どうし/],
  ['jr-ratio-percent-percent',/値引き前/,/div0.8/],
 ],
 'jr-algebra-check':[
  ['jr-like-terms-distribute',/正しい展開/,/定数の項/],
  ['jr-factorization-common',/いつも .*の倍数/,/も整数/],
 ],
 'jr-equations-check':[
  ['jr-linear-equation-linear',/変形は正しい/,/定数の項も/],
  ['jr-quadratic-equation-zero-product',/両辺を .*で割る/,/解 .*を落とします/],
 ],
 'jr-functions-check':[
  ['jr-proportion-direct',/増えますか/,/倍にすると/],
  ['jr-quadratic-function-rate',/両端の点の位置/,/対称.*=0\$/],
 ],
 'jr-geometry-check':[
  ['jr-angles-triangle',/対応する辺と/,/内角の和から/],
  ['jr-area-volume-volume',/同じ体積/,/倍にする/],
 ],
 'jr-data-check':[
  ['jr-frequency-quartiles-relative',/相対度数が大きい/,/割合で比べる/],
  ['jr-probability-count',/赤玉が出やすい/,/赤玉の割合/],
 ],
};

test('junior curriculum, stages, all alternates and chapter coverage',t=>{
 assert.equal(lessons.length,37);
 t.diagnostic(JSON.stringify({totalPages:lessons.length,examples:lessons.reduce((n,l)=>n+l.examples.length,0),questions:exercises.length,ordinaryQuestions:banks.reduce((n,b)=>n+b.exercises.length,0),supplements:lessons.reduce((n,l)=>n+l.supplements.length,0)}));
 assert.equal(new Set(exercises.map(e=>e.id)).size,exercises.length);
 for(const chapter of new Set(lessons.map(l=>l.chapter))){
  const ls=lessons.filter(l=>l.chapter===chapter),es=exercises.filter(e=>ls.some(l=>l.slug===e.lesson));
  t.diagnostic(JSON.stringify({chapter,pages:ls.length,examples:ls.reduce((n,l)=>n+l.examples.length,0),questions:es.length}));
 }
 for(const l of lessons){
  assert.equal(l.subject,'中学数学');const es=exercises.filter(e=>e.lesson===l.slug);
  assert.equal(es.filter(e=>e.stage==='ready').length,2,l.slug);
  assert.ok(es.filter(e=>e.stage==='practice').length>=6,l.slug);
  for(const ex of l.examples)assert.ok(ex.guidedIds.every(id=>es.some(e=>e.id===id&&e.stage==='guided')),l.slug);
  for(const e of es){
   assert.ok(e.hints[0]?.length>5,e.id);
   assert.ok(l.supplements.some(s=>s.id===e.repair),e.id);
   assert.ok(es.some(a=>a.id!==e.id&&a.family===e.family&&a.prompt!==e.prompt&&['practice','review'].includes(a.stage)),e.id);
  }
  for(const p of l.prerequisites??[])assert.ok(lessons.some(x=>x.slug===p.slug),p.slug);
 }
 for(const b of banks){
  const check=lessons.find(l=>l.chapter===b.lesson.chapter&&l.practiceGroups);
  for(const s of b.skills){
   assert.equal(new Set([s.sample,...s.items].map(q=>q.prompt)).size,s.items.length+1,b.lesson.slug+s.id);
   for(const e of b.exercises.filter(e=>e.stage==='practice'&&e.family===s.id)){
    const c=exercises.find(c=>c.id===check.slug+'-'+e.id);
    assert.ok(c&&c.lesson===check.slug&&c.stage==='practice'&&c.family===b.lesson.slug+'-'+s.id,'check loses '+e.id);
    if(chapterCases[check.slug].some(([family])=>e.id===family+'-2-v1')) assert.notEqual(c.prompt,e.prompt);
    else assert.equal(c.prompt,e.prompt);
   }
  }
 }
});
test('junior all formulas and captions use strict TeX and preserve notation',()=>{
 for(const text of strings({lessons,exercises})){
  assert.ok([...text].every(c=>c.charCodeAt(0)>=32||c==='\n'),'control character '+text);
  assert.equal((text.match(/\$/g)||[]).length%2,0,text);
  assert.doesNotMatch(text.replace(/\$[^$]*\$/g,'').replace(/数学[ABC]/g,'数学'),/\b[xyzrstijkABCOPFGHMN]\b|[₀-₉]/,'plain math '+text);
  for(const [,tex]of text.matchAll(/\$([^$]+)\$/g)){
   assert.doesNotMatch(tex,/\\binom|\//,tex);
   // Matrix row separators are valid; repeated TeX command escapes are not.
   assert.doesNotMatch(tex,/\\\\(?:frac|sqrt|vec|overline|cos|sin|pi)\b/,tex);
   katex.renderToString(tex,{throwOnError:true,strict:'error'});
  }
 }
});

test('foundation links stay narrow, ignore preparation and have an acyclic junior graph',()=>{
 for(const [source,targets]of Object.entries(foundationMap)){
  assert.ok(targets.length<=2);
  for(const target of targets){assert.ok(lessons.some(l=>l.slug===target),target);assert.notEqual(source,target);}
 }
 function visit(slug,path=[]){assert.ok(!path.includes(slug),'cycle '+path);for(const s of foundationMap[slug]??[])visit(s,[...path,slug]);}
 for(const slug of Object.keys(foundationMap))visit(slug);
 assert.deepEqual(foundationsFor({lesson:'mc-vector-length',family:'length',stage:'ready'}),[]);
 assert.deepEqual(foundationsFor({lesson:'mc-vectors-check',family:'mc-vector-length-length',stage:'practice'}),foundationMap['mc-vector-length']);
 assert.equal(knownExercise('constructor',exercises),undefined);
 assert.equal(knownExercise('https://example.com',exercises),undefined);
 assert.equal(knownExercise(exercises[0].id,exercises),exercises[0]);
 const q=exercises[0],other=exercises.find(e=>e.id!==q.id&&e.lesson===q.lesson&&e.family===q.family);
 assert.equal(knownReviewOf(other.id,q,exercises),other.id);
 assert.equal(knownReviewOf(q.id,q,exercises),undefined);
 assert.equal(knownReviewOf('constructor',q,exercises),undefined);
 assert.equal(knownReviewOf(exercises.find(e=>e.lesson!==q.lesson).id,q,exercises),undefined);
});
test('chapter checks retain zero, positive and negative square conditions and unbiased sampling',()=>{
 const squares=exercises.filter(q=>q.lesson==='jr-equations-check'&&q.stage==='practice'&&q.family.endsWith('-real-solutions'));
 assert.ok(squares.some(q=>q.prompt.includes('(x-1)^2=0')));
 assert.ok(squares.some(q=>q.prompt.includes('x^2=-4')));
 assert.ok(squares.some(q=>q.prompt.includes('x^2=4')));
 const sample=exercises.filter(q=>q.lesson==='jr-data-check'&&q.stage==='practice'&&q.family.endsWith('-bias'));
 assert.ok(sample.some(q=>q.answer.startsWith('無作為')));
 assert.ok(sample.some(q=>q.answer.startsWith('適切とは')));
});
test('signs, powers, roots and geometric lengths use independently checked answers',()=>{
 for(const [i,n] of ns.entries()){
  assert.equal(qs('signed-add','add')[i].answer,`$${n-5}$。`);
  assert.equal(qs('signed-add','subtract')[i].answer,`$${n+5}$。`);
  assert.equal(qs('substitution','square')[i].answer,`$${n*n}$。`);
  assert.equal(qs('square-roots','radical')[i].answer,`$${Math.sqrt(n*n)}$。`);
  const area=qs('similarity','area')[i];
  if(area.prompt.includes('小さい方の面積を求め')){
   const [,ratio,large]=area.prompt.match(/1:(\d+).*面積が \$(\d+)/).map(Number);
   assert.ok(area.answer.includes(`$${large/ratio**2}\\,\\mathrm{cm}^2$`));
  }else assert.equal(area.answer,`$${n*3*3}$。`);
  assert.equal(qs('averages','mean')[i].answer,`$${[n+5,n,n+2,n+1].reduce((s,x)=>s+x,0)/4}$。`);
 }
});

test('recover the sides from the named correspondence rather than the order of the requested lengths',()=>{
 const orders=new Set(),firstEnds=new Set();
 for(const item of qs('congruence','correspond')){
  const order=item.prompt.match(/equiv\\triangle ([DEF]{3})/)[1];
  orders.add(order);
  const [a,b]=item.prompt.match(/\d+/g).map(Number);
  const [left,right]=item.prompt.match(/\$([DEF]{2}),([DEF]{2})\$/).slice(1);
  const length=pair=>{
   const ends=pair.split('').map(x=>order.indexOf(x)).sort().join('');
   assert.ok(['01','12'].includes(ends));
   return ends==='01'?a:b;
  };
  assert.notEqual(length(left),length(right));
  firstEnds.add(length(left)===a?'AB':'BC');
  assert.equal(item.answer,`$${left}=${length(left)},${right}=${length(right)}$。`);
  assert.ok(item.working.includes('$'+left+'='));
  assert.ok(item.working.includes('$'+right+'='));
  assert.equal(item.answerInSteps,true);
 }
 assert.equal(orders.size,6);
 assert.equal(firstEnds.size,2);
});

test('distinguish included, non-included and computed angles, and use the actual correspondence',()=>{
 const tasks=qs('congruence','condition');
 assert.equal(new Set(tasks.map(q=>q.answer)).size,tasks.length);
 assert.ok(tasks[1].answer.includes('\\angle ABC=\\angle QPR'));
 assert.ok(tasks[2].answer.includes('その間の角')&&tasks[2].answer.includes('\\triangle ABC\\equiv\\triangle EFD'));
 assert.ok(tasks[3].answer.includes('三組の辺'));
 assert.ok(tasks[4].answer.includes('その両端の角'));
 assert.ok(tasks[5].answer.includes('使えません')&&tasks[5].answer.includes('\\angle A=\\angle D'));
 assert.ok(tasks[6].answer.includes('三組の辺')&&tasks[6].answer.includes('\\triangle ABC\\equiv\\triangle QRP'));
 assert.ok(tasks[7].answer.includes('=60^\\circ')&&tasks[7].answer.includes('その両端の角'));
});

test('the worked result includes the angle or unit, without a separate step just for the unit',()=>{
 for(const [topic,skill]of [['angles','straight'],['angles','triangle'],['circle-angles','inscribed'],['circle-angles','central'],['area-volume','area'],['area-volume','volume']]){
  const formulae=qs(topic,skill).filter(q=>q.answerInWorking);
  assert.ok(formulae.length>=5);
  for(const q of formulae){
   const [given]=q.prompt.match(/\d+/g).map(Number);
   const length=({straight:180-given,triangle:120-given,central:given*2,inscribed:given/2,area:given*3/2,volume:given*4/3})[skill];
   const unit=skill==='area'?'\\,\\mathrm{cm}^2':skill==='volume'?'\\,\\mathrm{cm}^3':'^\\circ';
   assert.equal(q.answer,'$'+length+unit+'$。');
   assert.ok(q.working.includes('='+length+unit+'$'),q.working);
   assert.equal(q.answerInSteps,true);
  }
 }
});

test('right triangle tasks distinguish the side, square root and non-integer lengths',()=>{
 const triangles=new Set(['3,4,5','5,12,13','8,15,17']);
 for(const skill of ['hypotenuse','leg']){
  const rows=qs('pythagoras',skill);
  for(const item of rows){
   const [a,b]=item.prompt.match(/\d+/g).map(Number);
   const square=skill==='leg'?a*a-b*b:a*a+b*b;
   assert.ok(square>0);
   const root=Math.sqrt(square);
   const expected=Number.isInteger(root)?String(root):'\\sqrt{'+square+'}';
   if(!Number.isInteger(root)){
    for(let n=2;n*n<=square;n++)assert.notEqual(square%(n*n),0);
   }
   const triangle=[a,b,root].sort((u,v)=>u-v).join(',');
   assert.ok(!triangles.has(triangle),triangle);
   triangles.add(triangle);
   assert.equal(item.answer,'$'+expected+'$。');
   assert.equal(item.answerInSteps,true);
   assert.ok(item.working.includes('='+a+'^2'+(skill==='leg'?'-':'+')+b+'^2='+square));
   assert.ok(item.working.includes('正なので $'+(skill==='leg'?'b':'c')+'='+expected+'$'));
  }
  for(const group of [rows.slice(2,6),rows.slice(6)]){
   assert.ok(group.some(q=>q.answer.includes('\\sqrt')));
   assert.ok(group.some(q=>!q.answer.includes('\\sqrt')));
  }
 }
});

test('Pythagoras area proof is taught before calculation and returns through chapter practice',()=>{
 const lesson=lessons.find(l=>l.slug==='jr-pythagoras');
 assert.deepEqual(lesson.examples.map(e=>e.id),['area-proof','hypotenuse','leg']);
 const guided=exercises.find(e=>e.id===lesson.examples[0].guidedIds[0]);
 assert.equal(guided.stage,'guided');
 assert.ok(guided.prompt.includes('$b^2$ を $a,c$ で'));
 assert.ok(guided.answer.includes('b^2=c^2-a^2'));
 assert.match(guided.answer,/同じ外枠から同じ4枚/);
 assert.match(guided.answer,/c\^2=a\^2\+b\^2/);
 const unit=exercises.find(q=>q.id==='jr-pythagoras-area-proof-2-v1');
 const copy=exercises.find(q=>q.id==='jr-geometry-check-jr-pythagoras-area-proof-2-v1');
 assert.match(unit.prompt,/外枠と三角形の面積から/);
 assert.match(unit.answer,/7\^2-4\\cdot5=29/);
 assert.equal(copy.prompt,unit.prompt);
 const check=lessons.find(l=>l.slug===copy.lesson);
 assert.ok(check.practiceGroups.some(group=>group.exerciseIds.includes(copy.id)));
 for(const [l,q] of [[lesson,unit],[check,copy]]){
  assert.equal(q.stage,'practice');
  assert.ok(l.supplements.find(s=>s.id===q.repair).text.includes('余白'));
  const revisit=exercises.find(e=>e.stage==='review'&&e.lesson===l.slug&&e.family===q.family&&e.juniorDiagram);
  assert.equal(revisit.juniorDiagram.kind,'square-gap');
  assert.ok(revisit.answer.includes('直角とは限りません'));
  assert.ok(revisit.answer.includes('c^2=a^2+b^2'));
 }
});

test('read the sign of a slope and compare opposite inputs without a second answer reveal',()=>{
 const slopes=new Set(),intercepts=new Set();
 for(const q of qs('linear-function','read')){
  const [,coefficient,constant]=q.prompt.match(/\$y=(-?\d*)x([+-]\d+)?\$/);
  const a=coefficient==='-'?-1:coefficient===''?1:Number(coefficient),b=Number(constant??0);
  assert.equal(q.answer,`傾き $${a}$、切片 $${b}$。点は $(0,${b})$。`);
  assert.ok(q.working.includes(a>0?'増えるので':'減るので'));
  assert.ok(q.working.includes('傾きは $'+a+'$'));
  assert.ok(q.working.includes('切片は $'+b+'$'));
  assert.ok(q.working.includes('$(0,'+b+')$'));
  assert.equal(q.answerInSteps,true);
  slopes.add(a);intercepts.add(b);
 }
 assert.ok(slopes.has(1)&&slopes.has(-1)&&slopes.size>=5);
 assert.ok(intercepts.has(0)&&Math.min(...intercepts)<0);
 for(const q of qs('quadratic-function','symmetry')){
  const [a,,x,v]=q.prompt.match(/-?\d+/g).map(Number);
  assert.equal(x,-v);
  assert.equal(q.answer,`どちらも $y=${a*x*x}$。二点は $y$ 軸について対称です。`);
  assert.ok(q.working.includes('='+a*x*x+'$'));
  assert.ok(q.working.includes('高さが同じ'));
  assert.equal(q.answerInSteps,true);
 }
});

test('check both equations with the stated values and retain both roots of a product',()=>{
 const secondAnswers=new Set();
 for(const skill of ['eliminate','substitute']){
  for(const q of qs('simultaneous',skill)){
   const [m,n]=q.prompt.match(/-?\d+/g).map(Number);
   const [x,y]=q.answer.match(/-?\d+/g).map(Number);
   if(skill==='eliminate'){
    assert.equal(x+y,m);assert.equal(x-y,n);secondAnswers.add(y);
   }else{
    assert.equal(y,m*x);assert.equal(x+y,n);
   }
   assert.ok(q.working.includes('x='+x+'$')&&q.working.includes('='+y+'$'));
   assert.equal(q.answerInSteps,true);
  }
 }
 assert.ok(secondAnswers.size>=5);
 for(const skill of ['zero-product','square']){
  for(const q of qs('quadratic-equation',skill)){
   assert.equal(q.answerInSteps,true);
   const [a,b]=q.prompt.match(/\d+/g).map(Number);
   const expected=skill==='square'?'x=\\pm'+Math.sqrt(b):'x='+a+',-'+b;
   assert.ok(q.working.includes(expected));
   assert.equal(q.answer,'$'+expected+'$。');
  }
 }
 const product=qs('expansion','product')[1];
 assert.match(product.working,/打ち消し合います。.*x\^2-x\+x-1=x\^2-1/);
 const square=qs('expansion','square')[1];
 assert.ok(square.working.includes('x^2+x+x+1=x^2+2x+1'));
});

test('quadratic rates distinguish vertical change from rate in practice and review',()=>{
 for(const question of qs('quadratic-function','rate')){
  const match=question.prompt.match(/が \$(-?\d+)\$ から \$(-?\d+)\$/);
  assert.ok(match,question.prompt);
  const [,from,to]=match.map(Number);
  assert.equal(question.answer,`$${(to*to-from*from)/(to-from)}$。`);
 }
 for(const lesson of ['jr-quadratic-function','jr-functions-check'])for(const stage of ['practice','review']){
  const rates=exercises.filter(e=>e.lesson===lesson&&e.stage===stage&&(e.family==='rate'||e.family.endsWith('-rate')));
  assert.ok(rates.some(e=>{const [,a,b]=e.prompt.match(/が \$(-?\d+)\$ から \$(-?\d+)\$/).map(Number);return b-a>1;}),lesson+' '+stage);
 }
 const interval=qs('quadratic-function','rate').find(q=>q.prompt.includes('が $2$ から $4$'));
 assert.equal(interval.answer,'$6$。');
});

test('completed-square answers keep both roots and simplify exact radicals',()=>{
 for(const question of qs('quadratic-equation','formula')){
  const constant=Number(question.prompt.match(/x\^2-2x-(\d+)/)[1]);
  const body=question.answer.slice(3,-2);
  let roots;
  if(body.includes('\\pm')){
   const match=body.match(/^1\\pm(\d*)\\sqrt\{(\d+)\}$/);assert.ok(match,body);
   const delta=Number(match[1]||1)*Math.sqrt(Number(match[2]));roots=[1+delta,1-delta];
  }else roots=body.split(',').map(Number);
  assert.equal(roots.length,2);assert.notEqual(roots[0],roots[1]);
  for(const x of roots)assert.ok(Math.abs(x*x-2*x-constant)<1e-10,question.answer);
 }
 const formulas=qs('quadratic-equation','formula');
 assert.equal(formulas.find(q=>q.prompt.includes('x^2-2x-3')).answer,'$x=3,-1$。');
 assert.equal(formulas.find(q=>q.prompt.includes('x^2-2x-7')).answer,'$x=1\\pm2\\sqrt{2}$。');
 assert.equal(formulas.find(q=>q.prompt.includes('x^2-2x-8')).answer,'$x=4,-2$。');
});

test('each junior chapter keeps new reasoning and a corresponding retry within the original family',()=>{
 for(const [slug,cases] of Object.entries(chapterCases)){
  const chapter=lessons.find(l=>l.slug===slug);
  const ordinary=exercises.filter(q=>q.lesson!==slug&&q.stage==='practice'&&lessons.find(l=>l.slug===q.lesson).chapter===chapter.chapter);
  assert.equal(cases.length,chapter.practiceGroups.length);
  for(const [i,[family,prompt,answer]] of cases.entries()){
   const group=chapter.practiceGroups[i];
   const variants=exercises.filter(q=>q.lesson===slug&&q.family===family&&['practice','review'].includes(q.stage)&&prompt.test(q.prompt));
   assert.deepEqual(variants.map(q=>q.stage),['practice','review'],slug);
   assert.notEqual(variants[0].prompt,variants[1].prompt);
   assert.equal(group.exerciseIds[0],variants[0].id);
   for(const variant of variants){
    assert.ok(!ordinary.some(q=>q.prompt===variant.prompt),variant.id);
    assert.equal(variant.repair,family);
    assert.match(variant.answer,answer);
    assert.equal(variant.steps.at(-1).text,variant.answer);
   }
   const qs=exercises.filter(q=>group.exerciseIds.includes(q.id));
   const width=new Set(qs.map(q=>q.family)).size;
   assert.equal(new Set(qs.slice(0,width).map(q=>q.family)).size,width,slug);
   assert.deepEqual(group.exerciseIds,qs.map(q=>q.id));
  }
 }
});

test('multiplication, division, distribution and factorization vary the sign and recompute each answer',()=>{
 for(const family of ['multiply','divide']){
  const items=qs('signed-product',family);
  const signs=items.map(item=>{
   const [a,b]=item.prompt.match(/-?\d+/g).map(Number);
   const value=family==='multiply'?a*b:a/b;
   assert.ok(item.answer.includes('='+value+'$'),item.prompt);
   return Math.sign(value);
  });
  assert.equal(new Set(signs.slice(2,6)).size,2);
  assert.equal(new Set(signs.slice(-2)).size,2);
 }
 for(const {prompt,answer} of qs('like-terms','distribute')){
  const [a,b]=prompt.match(/-?\d+/g).map(Number);
  assert.ok(answer.includes(`=${a}x${a*b<0?'':'+'}${a*b}$`),prompt);
 }
 const products=qs('factorization','product');
 for(const {prompt,answer} of products){
  const [,middle,constant]=prompt.match(/x\^2([+-]\d*)x([+-]\d+)/);
  const [a,other]=Array.from(answer.matchAll(/\(x([+-]\d+)\)/g),m=>Number(m[1]));
  const b=other??a;
  assert.equal(a+b,Number(middle.length===1?middle+'1':middle),prompt);
  assert.equal(a*b,Number(constant),prompt);
  assert.equal(other===undefined,answer.endsWith(')^2$。'),answer);
 }
 assert.ok(products.slice(2,6).some(q=>q.prompt.includes('x^2+x-6')));
});

test('root simplification and two-point decisions are verified from independent inputs',()=>{
 const roots=qs('square-roots','both');
 assert.ok(roots.slice(2,6).some(q=>q.answer.includes('$0$ だけ')));
 assert.ok(roots.slice(-2).some(q=>q.answer.includes('+0=-0=0')));
 const simplified=qs('root-calculation','simplify');
 for(const {prompt,answer} of simplified){
  const value=Number(prompt.match(/\d+/)[0]);
  const [,k,n]=answer.match(/=(\d+)\\sqrt\{(\d+)\}\$/).map(Number);
  assert.equal(k*k*n,value);
  for(let i=2;i*i<=n;i++)assert.notEqual(n%(i*i),0);
 }
 assert.ok(simplified.slice(2,6).some(q=>q.prompt.includes('45')));
 const on=lessons.find(l=>l.slug==='jr-coordinates').examples.find(e=>e.id==='on-graph');
 assert.equal(on.steps.length,1);
 assert.match(on.steps[0].text,/-2\\times\(-3\)=6.*2.*直線上にありません/);
 for(const family of ['direct','inverse']){
  const mixed=qs('proportion',family).filter(q=>q.prompt.includes('比例または反比例'));
  assert.equal(mixed.length,2);
  for(const q of mixed){
   const [x,y,u,v]=q.prompt.match(/\d+/g).map(Number);
   if(family==='direct'){
    assert.equal(y/x,v/u);
    assert.ok(q.answer.includes('y='+y/x+'x'));
   }else{
    assert.equal(x*y,u*v);
    assert.ok(q.answer.includes('y=\\frac{'+x*y+'}x'));
   }
  }
 }
 const slopes=qs('linear-function','slope').map(q=>{
  const [x,y,u,v]=q.prompt.match(/-?\d+/g).map(Number);
  const slope=(v-y)/(u-x);
  assert.ok(q.answer.includes('='+slope+'$'),q.prompt);
  return slope;
 });
 assert.ok(slopes.slice(2,6).some(s=>s<0));
 assert.ok(slopes.slice(-2).some(s=>s<0));
});

test('the median, quartiles and probabilities distinguish a changed condition from a changed count',()=>{
 const changed=qs('averages','median').filter(q=>q.prompt.includes('最大値'));
 assert.equal(changed.length,2);
 for(const {prompt,answer} of changed){
  const [a,b,c,d,e,last]=prompt.match(/\d+/g).map(Number);
  const median=[a,b,c,d,last].sort((x,y)=>x-y)[2];
  assert.ok(answer.includes('='+ (last-e)/5+'$'));
  assert.ok(answer.includes('中央値は $'+median+'$'));
 }
 const even=qs('frequency-quartiles','quartile').filter(q=>q.prompt.match(/\d+/g).length===8);
 assert.equal(even.length,3);
 for(const {prompt,answer} of even){
  const values=prompt.match(/\d+/g).map(Number),sorted=[...values].sort((a,b)=>a-b);
  assert.notDeepEqual(sorted,values);
  for(const start of [1,5])assert.ok(answer.includes('='+ (sorted[start]+sorted[start+1])/2+'$'));
 }
 const relative=qs('frequency-quartiles','relative');
 assert.equal(new Set(relative.slice(2,6).map(q=>q.answer)).size,4);
 assert.ok(relative.some(q=>q.answer.includes('\\frac{7}{20}')&&q.answer.includes('\\frac{7}{40}')));
 const probability=qs('probability','count');
 const twoColors=probability.slice(2,6).find(q=>q.prompt.includes('二色だから'));
 assert.ok(twoColors);
 const [red,white]=twoColors.prompt.match(/\d+/g).map(Number);
 assert.notEqual(red,white);
 assert.ok(twoColors.answer.includes('\\frac{'+red+'}{'+(red+white)+'}'));
 assert.ok(twoColors.answer.includes('同じ確率で選ばれるのは玉一つずつ'));
 assert.ok(probability.slice(-2).some(q=>q.answer.includes('理由は不十分')));
});

test('chapter examples come with their own question and leave the same skill and retry connected',()=>{
 const units=lessons.filter(l=>!l.slug.endsWith('-check'));
 const samples=new Set(units.flatMap(l=>l.examples.map(e=>e.prompt)));
 const guided=new Set(exercises.filter(q=>q.stage==='guided'&&!q.lesson.endsWith('-check')).map(q=>q.prompt));
 const chapters=lessons.filter(l=>l.slug.endsWith('-check'));
 assert.equal(chapters.length,6);
 for(const c of chapters){
  assert.equal(c.examples.length,2);
  for(const e of c.examples){
   assert.ok(!samples.has(e.prompt),c.slug+' '+e.id);
   assert.equal(e.guidedIds.length,1);
   const q=exercises.find(q=>q.id===e.guidedIds[0]);
   assert.equal(q.lesson,c.slug);
   assert.equal(q.stage,'guided');
   assert.ok(q.family.endsWith('-'+e.id));
   assert.equal(q.family,q.repair);
   assert.ok(!guided.has(q.prompt),q.id);
   assert.notEqual(q.prompt,e.prompt);
   assert.ok(exercises.some(r=>r.lesson===c.slug&&r.family===q.family&&r.stage==='review'&&r.prompt!==q.prompt));
  }
 }
 const guide=id=>exercises.find(e=>e.id==='jr-data-check-guided-'+id+'-v1');
 for(const id of [1,2])assert.match(guide(id).prompt,/2\$ を \$18/);
 assert.match(guide(1).answer,/9\$/);
 assert.match(guide(2).answer,/4,5,9,18.+7\$/);
});

test('a moving record changes the mean even when the middle stays fixed',async()=>{
 const {movingRecord,shareIncrease}=await get('../lib/data-motion');
 for(let frame=0;frame<=300;frame++){
  const t=frame/100;
  if(t<=2){
   const {points,mean,median}=movingRecord(t);
   assert.ok(Math.abs(mean-3-t)<1e-8);
   assert.ok(Math.abs(median-Math.max(3,Math.min(4,5*t-4)))<1e-8);
   for(const [index,p] of points.entries())for(const q of points.slice(index+1))
    assert.ok(Math.hypot((p.value-q.value)*25,p.lift-q.lift)>10);
  }
  const {first,extra,width,unit,x,y}=shareIncrease(t);
  assert.equal(first.reduce((s,v)=>s+v.height/unit,0),3);
  assert.equal(extra.reduce((s,v)=>s+v.height/unit,0),12);
  const pieces=[...first,...(t>1?extra:[]),...[5,3,5,4].map((h,i)=>({x:x(i),y:y(h),height:h*unit}))];
  for(const [index,a] of pieces.entries())for(const b of pieces.slice(index+1))
   assert.ok(Math.abs(a.x-b.x)>=width-1e-7||a.y+a.height<=b.y+1e-7||b.y+b.height<=a.y+1e-7);
  if(frame===100||frame===300)for(let i=0;i<4;i++){
   const sum=pieces.filter(p=>p.x===x(i)&&(frame===300||!extra.includes(p))).reduce((s,p)=>s+p.height/unit,0);
   assert.equal(sum,frame===300?8:5);
  }
 }
});
test('practice changes the data, even when the example would allow swapping operands',()=>{
 const sums=qs('fractions','add').slice(1);
 assert.ok(sums.some(q=>q.prompt.includes('{8}')));
 assert.ok(sums.some(q=>q.prompt.includes('{5}')));
 assert.ok(sums.every(q=>!q.prompt.includes('\\frac{1}{3}+\\frac12')));
 assert.equal(new Set(sums.map(q=>q.answer)).size,sums.length);
 const products=qs('signed-product','multiply');
 assert.match(products[2].answer,/異符号.*\(-3\)\\times4=-12/);
 assert.match(products[3].answer,/同符号.*\(-4\)\\times\(-3\)=12/);
 assert.ok(qs('factorization','product')[1].answer.includes('x^2+6x+5=(x+1)(x+5)'));
 assert.ok(qs('quadratic-function','symmetry')[1].working.includes('2^2=(-2)^2=4'));
 const relations=qs('proportion','inverse').map(q=>{
  const [x,y]=q.prompt.match(/\d+/g).map(Number);
  return x*y;
 });
 assert.equal(new Set(relations).size,relations.length);
 assert.ok(!relations.includes(12));
 const singles=qs('frequency-quartiles','relative').filter(q=>!q.prompt.includes('組'));
 const ratios=singles.map(q=>{
  const [total,k]=q.prompt.match(/\d+/g).map(Number);
  const [,a,b]=q.answer.match(/\\frac\{(\d+)\}\{(\d+)\}/).map(Number);
  assert.equal(k*b,total*a,q.prompt);
  return k/total;
 });
 assert.equal(new Set(ratios).size,6);
});
test('fractions, prime products and monomial quotients include the full result in the reasoning',()=>{
 for(const skill of ['add','divide']){
  for(const {prompt,answer,working,answerInSteps} of qs('fractions',skill)){
   assert.equal(answerInSteps,true,prompt);
   const [,n,d]=prompt.match(/\\frac\{(\d+)\}(?:\{(\d+)\}|3)/).map(Number);
   const expected=skill==='add'?2*n+d:5*n;
   const [,a,b]=answer.match(/\\frac\{(\d+)\}\{(\d+)\}/);
   assert.equal(Number(a)*(skill==='add'?2*d:6),Number(b)*expected,prompt);
   assert.ok(working.includes(answer.slice(1)),prompt);
   if(skill==='add'){
    const common=d%2===0?d:2*d, left=common*n/d;
    const part=x=>'\\frac{'+x+'}{'+common+'}';
    assert.ok(working.includes(part(1)));
    assert.ok(working.includes('$\\frac{'+n+'}{'+d+'}$ は $'+left+'$ 個分'));
    assert.ok(working.includes(part(left)+'+'+part(common/2)+'='+part(left+common/2)));
   }else{
    assert.ok(working.includes('\\frac25\\times\\frac52=1'));
    assert.ok(working.includes('\\frac{'+n+'}3\\times\\frac52'));
   }
  }
 }
 for(const {prompt,answer,working,answerInSteps} of qs('prime-factors','prime')){
  const n=Number(prompt.match(/\d+/)[0]),lines=working.split('$')[1].split('=');
  assert.equal(answerInSteps,true);
  assert.equal(lines[0],String(n));
  assert.equal(lines.at(-1),answer.split('$')[1]);
  assert.ok(lines.length>=3);
  for(const [j,line] of lines.entries()){
   const parts=line.split('\\times').map(Number);
   assert.equal(parts.length,j+1);
   assert.equal(parts.reduce((a,b)=>a*b),n);
   for(const p of j===lines.length-1?parts:parts.slice(0,-1)){
    assert.ok(p>1);
    for(let i=2;i*i<=p;i++)assert.notEqual(p%i,0);
   }
  }
 }
 for(const {prompt,answer,working,answerInSteps} of qs('monomials','divide')){
  const coeff=Number(prompt.match(/\d+/)[0])/3;
  assert.equal(answerInSteps,true);
  assert.ok(working.includes('3xy\\ne0'));
  for(const t of [answer,working]){
   assert.ok(t.includes('x\\ne0,y\\ne0'));
   assert.ok(t.includes(coeff+'x$'));
  }
 }
});

test('signed examples change direction and use the quotient as a count of steps',()=>{
 const [plus,minus]=lessons.find(l=>l.slug==='jr-signed-add').examples;
 const [times,divide]=lessons.find(l=>l.slug==='jr-signed-product').examples;
 for(const [example,answer] of [[plus,-5],[minus,3]]){
   const {start,term,subtract}=example.steps[0].drawing.task;
   assert.ok(example.prompt.includes(`${start}${subtract?'-':'+'}(${term})`));
   assert.equal(start+(subtract?-term:term),answer);
   assert.ok(example.steps[0].tex.endsWith('='+answer));
 }
 const product=times.steps[0].drawing.task,quotient=divide.steps[0].drawing.task;
 assert.equal(product.value*product.factor,10);
 assert.equal(quotient.whole/quotient.step,3);
 assert.match(divide.steps[0].text,/商は \$3\$/);
});

test('the worked groups, power scopes and measuring units match the problems',()=>{
 const [order,square]=lessons.find(l=>l.slug==='jr-order-powers').examples;
 const [sum,quotient]=lessons.find(l=>l.slug==='jr-fractions').examples;
 const {total,size,count}=order.steps[0].drawing.task;
 assert.equal(total-size*count,6);
 assert.equal(square.steps[0].drawing.task.n,3);
 assert.equal(sum.steps[0].drawing.task.mode,'sixths');
 assert.equal(quotient.steps[0].drawing.task.mode,'reciprocal');
 assert.match(sum.prompt,/\\dfrac\{2\}3\+\\dfrac12/);
 assert.match(quotient.prompt,/\\dfrac\{2\}3\\div\\dfrac25/);
 assert.match(sum.steps[0].tex,/\\dfrac76/);
 assert.match(quotient.steps[0].tex,/\\dfrac53/);
});

test('worked part counts, prices, prime factors and signed directions match their questions',()=>{
 const [shares,discount,factors,common]=["jr-ratio-percent","jr-prime-factors"].flatMap(k=>
   lessons.find(l=>l.slug===k).examples.map(e=>e.steps[0].drawing.task));
 assert.equal(shares.total/(shares.first+shares.second),4);
 assert.equal(discount.price*(100-discount.percent)/100,240);
 const product=arr=>arr.reduce((p,q)=>p*q);
 assert.equal(product(factors.leaves),60);
 assert.ok(factors.leaves.every(q=>[2,3,5].includes(q)));
 assert.equal(product(common.shared),12);
 assert.deepEqual(common.other.map(n=>n*product(common.shared)),[24,36]);
 const [left,right]=lessons.find(l=>l.slug==="jr-numbers-check").examples;
 for(const [i,q] of [left,right].entries()){
   assert.ok(q.prompt.includes(i?"右へ":"左へ"));
   const {start,term,subtract}=q.steps[0].drawing.task;
   assert.deepEqual([start,term,subtract],[-2,-4,i===1]);
   assert.ok(q.steps[0].text.includes(i?"=2$":"=-6$"));
 }
});

test('negative substitutions, complete terms and nonzero conditions stay in the worked form',()=>{
 const [linear,square,collect,distribute,product,cancel]=["jr-substitution","jr-like-terms","jr-monomials"]
   .flatMap(k=>lessons.find(l=>l.slug===k).examples.map(e=>e.steps[0]));
 for(const [s,n] of [[linear,-7],[square,8]]){
   assert.equal(s.transfer.parts[0].tex,"-3");
   assert.ok(s.tex.endsWith("="+n)&&s.transfer.target.endsWith("="+n));
 }
 assert.deepEqual(collect.drawing.task.terms,["2x","+5","+4x","-3"]);
 assert.equal(distribute.drawing.task.copies*distribute.drawing.task.constant,-9);
 assert.deepEqual(product.drawing.task.terms,["3","x","(-2)","x"]);
 assert.match(cancel.text,/x\\ne0.*y\\ne0/);
 assert.equal(cancel.tex.split("\\cancel{3xy}").length,3);
 assert.ok(cancel.tex.endsWith("=6x"));
});

test('cross products add, common factors regroup and a product alone does not choose a pair',()=>{
 const [multiply,square,common,pairs]=["jr-expansion","jr-factorization"]
   .flatMap(k=>lessons.find(l=>l.slug===k).examples.map(e=>e.steps[0]));
 for(const st of [multiply,square]){
   const [u,a,v,b]=st.drawing.task.factors;
   assert.equal(u,1);assert.equal(v,1);
   assert.equal(st.drawing.workingTex,st.tex.split("=")[1]);
   assert.equal(st.tex,`x^2+${b}x+${a}x+${a*b}=x^2+${a+b}x+${a*b}`);
 }
 const {copies,each}=common.drawing.task;
 assert.equal(copies*each,15);
 assert.ok(common.tex.endsWith(`=${copies}(x+${each})`));
 const {pairs:choices,sum}=pairs.drawing.task;
 assert.deepEqual(choices.map(([a,b])=>a*b),[6,6]);
 assert.deepEqual(choices.filter(([a,b])=>a+b===sum),[[2,3]]);
 assert.equal(pairs.tex,"x^2+5x+6=(x+2)(x+3)");
});

test('equation examples keep the operation on both sides and recover the other variable',()=>{
 const [base,fraction,system,substitution,formula,word]=["jr-linear-equation","jr-simultaneous","jr-formula-quantities"]
   .flatMap(k=>lessons.find(l=>l.slug===k).examples.map(e=>e.steps[0]));
 assert.deepEqual([base,fraction,system,formula,word].map(s=>s.drawing.task.mode),["remove","fraction","eliminate","isolate","cost"]);
 assert.ok(base.tex.endsWith("x=4")&&fraction.tex.endsWith("x=9"));
 assert.match(system.tex,/x=4.*y=3/);
 assert.equal(substitution.transfer.parts[0].tex,"2x");
 assert.match(substitution.tex,/x=3.*y=6/);
 assert.ok(formula.tex.endsWith("x=\\dfrac{y+5}{3}"));
 assert.ok(word.tex.endsWith("x=3"));
});

test('the radical sign selects one candidate, all square roots select both',()=>{
 const [first,second,split,bottom]=["jr-square-roots","jr-root-calculation"]
   .flatMap(k=>lessons.find(l=>l.slug===k).examples);
 for(const [e,action] of [[first,"radical"],[second,"both"]]){
   const {root,mode}=e.steps[0].drawing.task;
   assert.equal(mode,action);
   assert.ok(e.prompt.includes(String(root*root)));
   assert.ok(e.steps[0].tex.includes(String(root)));
 }
 assert.equal(split.steps[0].drawing.task.unit*9,18);
 assert.ok(split.steps[0].tex.endsWith("=3\\sqrt{2}"));
 assert.equal(bottom.steps[0].tex.split("\\textcolor").length,3);
 assert.ok(bottom.steps[0].tex.endsWith("=\\dfrac{\\sqrt3}{3}"));
});

test('a zero product, a zero square, and a positive square keep different solution counts',()=>{
 const [root,product,zero,formula]=lessons.find(l=>l.slug==="jr-quadratic-equation").examples;
 assert.equal(root.steps[0].tex,"x=\\pm\\sqrt5");
 assert.ok(product.steps[0].tex.endsWith("x=1,-4"));
 assert.equal(product.steps[0].drawing.task.mode,"zero-factors");
 assert.match(zero.prompt,/\(x-2\)\^2=0/);
 assert.equal(zero.steps[0].tex,"x-2=0,\\quad x=2");
 assert.equal(formula.steps[0].drawing.task.mode,"add-square");
 assert.ok(formula.steps[0].tex.includes("+1=4+1"));
 assert.ok(formula.steps[1].tex.endsWith("x=1\\pm\\sqrt5"));
});

test('same initial pair gives different results when the quotient or the product stays fixed',()=>{
 const [direct,inverse]=lessons.find(l=>l.slug==="jr-proportion").examples.map(e=>e.steps[0]);
 for(const [st,mode] of [[direct,"direct"],[inverse,"inverse"]]){
   assert.deepEqual(st.drawing.task,{mode,x:-2,y:6});
 }
 assert.ok(direct.tex.endsWith("y=-3x"));
 assert.ok(inverse.tex.endsWith("y=\\dfrac{-12}{x}\\quad(x\\ne0)"));
 assert.notEqual(-3*(-4),-12/(-4));
});

test('the straight angle and the triangle use the same total, with two different congruence decisions',()=>{
 const [straight,triangle,correspond,included]=["jr-angles","jr-congruence"]
   .flatMap(k=>lessons.find(l=>l.slug===k).examples.map(e=>e.steps[0]));
 const {a,b,cross}=triangle.drawing.task;
 assert.equal(cross,false);
 assert.equal(straight.drawing.task.angle,a);
 assert.equal(straight.drawing.task.side,"right");
 assert.ok(straight.tex.endsWith(`=${180-a}^\\circ`));
 assert.ok(triangle.tex.endsWith(`=${180-a-b}^\\circ`));
 assert.equal(correspond.drawing.task.mode,"correspond");
 assert.match(correspond.tex,/DE=AB=5.*EF=BC=6/);
 assert.equal(included.drawing.task.mode,"included");
 assert.match(included.text,/二組の辺とその間の角/);
});

test('similar lengths and areas use different powers, and the inscribed angle is one of two equal angles',()=>{
 const [length,area,inscribed,central]=["jr-similarity","jr-circle-angles"]
   .flatMap(k=>lessons.find(l=>l.slug===k).examples.map(e=>e.steps[0]));
 assert.equal(length.drawing.task.givenShort,true);
 assert.ok(length.tex.endsWith("=12"));
 assert.equal(area.drawing.task.mode,"area");
 assert.ok(area.tex.endsWith("=27"));
 for(const [step,type,value] of [[inscribed,"inscribed",55],[central,"central",46]]){
   assert.equal(step.drawing.task.mode,type);
   assert.equal(step.drawing.task.half*(type==="central"?2:1),value);
   assert.ok(step.tex.endsWith(`=${value}^\\circ`));
 }
});
