import test from 'node:test';
import assert from 'node:assert/strict';
import {contentModule as moduleURL} from '../scripts/content-module.mjs';
import katex from 'katex';
const {mathAProbabilityTopics:topics,mathAChapter2Lessons:lessons,mathAChapter2Exercises:exercises}=await import(moduleURL(new URL('../app/content/matha-chapter2.ts',import.meta.url)));
const {probabilityAudit}=await import(moduleURL(new URL('../app/content/matha-probability-questions.ts',import.meta.url)));
test('probability covers fifteen lessons and every question has a matched alternate',t=>{
 assert.equal(topics.length,15);assert.equal(lessons.length,16);
 t.diagnostic(JSON.stringify({lessons:lessons.length,questions:exercises.length,examples:lessons.reduce((n,l)=>n+l.examples.length,0)}));
 for(const l of lessons){
  const qs=exercises.filter(e=>e.lesson===l.slug);
  assert.equal(qs.filter(e=>e.stage==='ready').length,2);
  for(const e of qs){
   assert.ok(e.hints[0]);assert.ok(l.supplements.some(s=>s.id===e.repair));
   assert.ok(qs.some(v=>v.id!==e.id&&v.family===e.family&&v.prompt!==e.prompt&&['practice','review'].includes(v.stage)),e.id);
  }
  for(const e of l.examples)assert.ok(qs.some(q=>e.guidedIds.includes(q.id)&&q.stage==='guided'));
 }
});
test('probability answers verified by elementary outcomes or weighted paths',()=>{
 const ints=n=>Array.from({length:n},(_,i)=>i+1);
 const binom=(n,r)=>{let x=1;for(let j=1;j<=r;j++)x=x*(n-j+1)/j;return x;};
 for(const {q,kind,args:a} of probabilityAudit){
  let v;
  switch(kind){
   case 'color':v=a[0]/(a[0]+a[1]);break;
   case 'sum':v=ints(6).flatMap(x=>ints(6).filter(y=>x+y===a[0])).length/36;break;
   case 'pair':{const n=a[0]+a[1];let good=0,total=0;for(let x=1;x<=n;x++)for(let y=x+1;y<=n;y++){total++;if(x<=a[0]&&y<=a[0])good++;}v=good/total;break;}
   case 'card':v=ints(a[0]).filter(x=>x%a[1]===0).length/a[0];break;
   case 'heads':v=1-0.5**a[0];break;
   case 'union':v=ints(a[0]).filter(x=>x%a[1]===0||x%a[2]===0).length/a[0];break;
   case 'successive':{const [r,b,replace,different]=a,n=r+b;let good=0,total=0;for(let x=1;x<=n;x++)for(let y=1;y<=n;y++){if(!replace&&x===y)continue;total++;if(different?(x<=r)!==(y<=r):x<=r&&y<=r)good++;}v=good/total;break;}
   case 'independent':v=ints(6).flatMap(x=>ints(6).filter(y=>x>=a[0]&&y%a[1]===0)).length/36;break;
   case 'repeated':{const [n,k,d]=a;v=0;for(let mask=0;mask<2**n;mask++){const count=mask.toString(2).replaceAll('0','').length;if(count===k)v+=(1/d)**k*(1-1/d)**(n-k);}assert.ok(binom(n,k)>0);break;}
   case 'conditional':{const [n,k,lower]=a,all=ints(n).filter(x=>lower?x>=k:x<=k);v=all.filter(x=>x%2===0).length/all.length;break;}
   case 'multiply':v=a[0]*a[2]/(a[1]*a[3]);break;
   case 'posterior':{const [r,b,w,t]=a,A=w/t*r/(r+b),B=(1-w/t)*b/(r+b);v=A/(A+B);break;}
   case 'expectation':v=(a[0]-a[3])*a[1]/a[2]+(-a[3])*(1-a[1]/a[2]);break;
   case 'three':v=a[0]/3+a[1]/6;break;
   default:throw Error(kind);
  }
  assert.ok(Math.abs(q.value-v)<1e-9,kind+JSON.stringify(a));
  if(!['expectation','three'].includes(kind))assert.ok(v>=0&&v<=1);
 }
});
test('all probability text has valid and unescaped TeX',()=>{
 const strings=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(strings):x&&typeof x==='object'?Object.values(x).flatMap(strings):[];
 for(const text of strings({lessons,exercises})){
  assert.equal((text.match(/\$/g)||[]).length%2,0,text);
  for(const [,tex] of text.matchAll(/\$([^$]+)\$/g)){
   assert.doesNotMatch(tex,/\\\\[a-zA-Z]|\\binom|[0-9]\/[0-9]/);
   katex.renderToString(tex,{throwOnError:true,strict:'error'});
  }
 }
});
test('check a different event and a different intersection in independent work',()=>{
 for(const q of exercises.filter(q=>q.family.endsWith("zero-one"))){
  assert.doesNotMatch(q.prompt,/\$7\$ (?:以上|未満)/);
  const [,k,op]=q.prompt.match(/目が \$(\d+)\$ (.*?)」/);
  const n=[1,2,3,4,5,6].filter(t=>op==="以上"?t>=+k:op==="以下"?t<=+k:op==="未満"?t<+k:t>+k).length;
  assert.ok(q.steps[0].text.includes(n===6?"=1$":n===0?"=0$":String.raw`\frac{1}{6}`),q.id);
 }
 for(const q of exercises.filter(q=>q.family.endsWith("disjoint")&&q.prompt.includes("倍数"))){
  const [,n,,a,b]=[...q.prompt.matchAll(/\$(\d+)\$/g)].map(m=>+m[1]);
  const overlap=Array.from({length:n},(_,i)=>i+1).filter(k=>!(k%a||k%b));
  assert.notDeepEqual(overlap,[6],q.id);
  assert.ok(q.steps[0].text.includes(overlap.length?`$${overlap.join(",")}$ が両方`:"排反です"),q.id);
 }
 const help=lessons.find(l=>l.slug==="ma-conditional-probability").supplements.find(h=>h.id==="zero-condition");
 assert.match(help.text,/分母が正で分子が \$0\$.*\\frac\{0\}\{1\}=0/s);
 assert.match(help.answer,/分母が \$0\$ になるため定義できません/);
});
test('test the denominator before deciding between undefined, zero and one',()=>{
 for(const chapter of [false,true]){
  const cases=exercises.filter(q=>q.family.endsWith("zero-condition")&&(q.lesson==="ma-probability-check")===chapter);
  const outcomes=new Set();
  for(const q of cases){
   const [n,k]=[...q.prompt.matchAll(/\$(\d+)\$/g)].map(m=>+m[1]).slice(-2);
   assert.ok(q.prompt.includes("等確率")&&q.steps.length===1,q.id);
   // Changing only the size of the deck must not leave exactly the
   // card already used to explain the zero numerator in the reminder.
   if(k<=n)assert.notEqual(k,3,q.id);
   const expected=k>n?"undefined":k%2?0:1;
   outcomes.add(expected);
   assert.ok(q.steps[0].text.includes(k>n?"分母が $0$":`\\frac{${expected}}{1}=${expected}`),q.id);
  }
  assert.ok(outcomes.has("undefined")&&outcomes.has(0));
  if(!chapter)assert.ok(outcomes.has(1));
 }
});
test('independence alone is insufficient and the expected value need not be paid',()=>{
 const series=exercises.filter(q=>q.family==="binomial-condition"&&q.prompt.includes("各袋"));
 assert.ok(series.length>=4);
 const answers=new Set();
 for(const q of series){
  const [a,b,c,d]=[...q.prompt.matchAll(/\$(\d+)\$/g)].map(m=>+m[1]);
  assert.ok(a+b!==c+d&&q.steps.length===1,q.id);
  const same=a*d===c*b;
  answers.add(same);
  assert.ok(q.steps[0].text.includes(same?"使えます":"使えません"),q.id);
 }
 assert.equal(answers.size,2);
 const outcomes=new Set();
 for(const q of exercises.filter(q=>q.family==="mean-not-guarantee")){
  const fixed=+q.prompt.match(/必ず \$(\d+)\$ 円/)[1],high=+q.prompt.match(/か \$(\d+)\$ 円/)[1];
  const sure=q.prompt.includes("$A$ は必ず")?"A":"B";
  outcomes.add(Math.sign(fixed-high/2));
  assert.ok(q.steps.length===1&&q.answer.includes(`=${high/2}$ 円`)&&q.answer.endsWith(`$${sure}$ だけです。`),q.id);
  assert.ok(q.answer.includes(fixed===high/2?"同じ":`$${fixed>high/2?sure:sure==="A"?"B":"A"}$ の方が大きく`),q.id);
 }
 assert.equal(outcomes.size,3);
});
test('chapter check retains formula boundaries, impossible condition and unequal box choice',()=>{
 const qs=exercises.filter(e=>e.lesson==='ma-probability-check'&&e.stage==='practice');
 for(const family of ['binomial-probability','binomial-condition','zero-condition','weighted-boxes','mean-not-guarantee','dependence','disjoint']){
  assert.ok(qs.some(e=>e.family.endsWith('-'+family)),family);
 }
 assert.ok(qs.some(e=>e.prompt.includes('ちょうど $0$ 回')));
 assert.ok(qs.some(e=>e.prompt.includes('ちょうど $4$ 回')));
});
