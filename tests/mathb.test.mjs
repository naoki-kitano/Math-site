import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import {loadContent as get} from '../scripts/content-module.mjs';
const {mathBLessons:lessons,mathBExercises:exercises,mathBBanks:banks}=await get('mathb');
const {audit}=await get('mathb-authoring');
const strings=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(strings):x&&typeof x==='object'?Object.values(x).flatMap(strings):[];
test('math B coverage, separate review decisions, samples and chapter selection',t=>{
 assert.equal(lessons.length,44);
 assert.equal(new Set(exercises.map(e=>e.id)).size,exercises.length);
 for(const chapter of new Set(lessons.map(l=>l.chapter))){
  const ls=lessons.filter(l=>l.chapter===chapter),qs=exercises.filter(e=>ls.some(l=>l.slug===e.lesson));
  t.diagnostic(JSON.stringify({chapter,pages:ls.length,examples:ls.reduce((n,l)=>n+l.examples.length,0),questions:qs.length}));
 }
 for(const l of lessons){
  assert.equal(l.subject,'数学B');const qs=exercises.filter(e=>e.lesson===l.slug);
  assert.equal(qs.filter(e=>e.stage==='ready').length,2,l.slug);
  assert.ok(qs.filter(e=>e.stage==='practice').length>=6,l.slug);
  for(const ex of l.examples)assert.ok(ex.guidedIds.every(id=>qs.some(e=>e.id===id&&e.stage==='guided')),l.slug);
  for(const e of qs){
   assert.ok(e.hints[0]?.length>5,e.id);
   assert.ok(l.supplements.some(s=>s.id===e.repair),e.id);
   assert.ok(qs.some(a=>a.id!==e.id&&a.family===e.family&&a.prompt!==e.prompt&&['practice','review'].includes(a.stage)),e.id);
  }
 }
 for(const b of banks){
  const check=lessons.find(l=>l.chapter===b.lesson.chapter&&l.practiceGroups);
  for(const sk of b.skills){
   assert.equal(new Set(sk.items.map(x=>x.prompt)).size,sk.items.length,'repeated prompt '+b.lesson.slug+sk.id);
   assert.ok(!sk.items.some(x=>x.prompt===sk.sample.prompt),'sample repeated '+b.lesson.slug+sk.id);
   assert.ok(exercises.some(e=>e.lesson===check.slug&&e.stage==='practice'&&e.family===b.lesson.slug+'-'+sk.id),sk.id);
  }
 }
});
test('math B formulas are actual strict TeX with fractions and no control characters',()=>{
 for(const text of strings(banks.find(b=>b.lesson.slug==='mb-weighted-geometric'))){
  assert.doesNotMatch(text,/\b\d+2\^\{/,'numeric coefficient must not merge with base: '+text);
 }
 // Formula transfers render their source, target and template as display TeX too.
 // Treat them as math and validate the complete string in strict mode too.
 const data=JSON.parse(JSON.stringify({lessons,exercises},function(key,value){
  const transfer=Array.isArray(this?.parts)&&typeof this.source==="string"&&typeof this.target==="string";
  if(!value||!(key==="tex"||key==="workingTex"||(transfer&&["source","target","template"].includes(key))))return value;
  assert.equal(typeof value,"string");
  assert.ok(!value.includes("$"),"unexpected delimiter in display formula: "+value);
  return "$"+value+"$";
 }));
 for(const text of strings(data)){
  assert.ok([...text].every(c=>c.charCodeAt(0)>=32||c==='\n'||c==='\r'),'control character '+text);
  assert.equal((text.match(/\$/g)||[]).length%2,0,text);
  assert.doesNotMatch(text.replace(/\$[^$]*\$/g,''),/\b[nkXYS]\b|[₀-₉]/,'plain math variable: '+text);
  for(const [,tex]of text.matchAll(/\$([^$]+)\$/g)){
   // In aligned calculations, \\&= starts another equality on its own line.
   const body=/^\\begin\{aligned\}.*\\end\{aligned\}$/.test(tex)?tex.replaceAll(/\\\\(?=&=)/g,""):tex;
   assert.doesNotMatch(body,/\\\\|\\binom|\//,tex);
   katex.renderToString(tex,{throwOnError:true,strict:'error'});
  }
 }
});
const sum=(n,fn,start=1)=>Array.from({length:n-start+1},(_,i)=>fn(start+i)).reduce((a,b)=>a+b,0);
const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;};
test('math B numeric answers checked by direct enumeration, moments and recurrence',()=>{
 assert.ok(audit.length>300);
 for(const {kind,args:a,value}of audit){
  let v;
  switch(kind){
   case'term':v=a[1]*a[0]+a[2];break;case'term-next':v=a[1]*(a[0]+1)+a[2];break;
   case'arithmetic':v=a[0];for(let j=1;j<a[2];j++)v+=a[1];break;
   case'arithmetic-sum':v=sum(a[2],j=>a[0]+(j-1)*a[1]);break;
   case'difference':v=((a[0]+(a[3]-1)*a[1])-(a[0]+(a[2]-1)*a[1]))/(a[3]-a[2]);break;
   case'interval-sum':v=sum(a[1],j=>j,a[0]);break;
   case'geometric':v=a[0];for(let j=1;j<a[2];j++)v*=a[1];break;
   case'geometric-sum':v=sum(a[2],j=>a[0]*a[1]**(j-1));break;
   case'sigma':v=sum(a[0],j=>j,2);break;case'sigma-constant':v=sum(a[0],()=>3,2);break;
   case'square-sum':v=sum(a[0],j=>j*j);break;case'cube-sum':v=sum(a[0],j=>j**3);break;
   case'mixed-power':v=sum(a[0],j=>2*j*j-j);break;
   case'difference-even':case'difference-odd':v=a[1]+sum(a[0]-1,j=>2*j+a[2]);break;
   case'telescoping':v=sum(a[0],j=>1/(j*(j+1)));break;case'telescoping-wide':v=sum(a[0],j=>1/(j*(j+2)));break;
   case'weighted':v=sum(a[0],j=>j*2**j);break;case'weighted-half':v=sum(a[0],j=>j/2**j);break;
   case'recurrence-values':v=a[0];for(let j=0;j<3;j++)v=a[1]*v+a[2];break;
   case'dist-point':case'dist-cumulative':{
    const [n,boundary,...multiplicities]=a;
    assert.equal(multiplicities.length,3);
    assert.ok(multiplicities.every(w=>Number.isInteger(w)&&w>0));
    const cards=multiplicities.flatMap((w,i)=>Array(w).fill(i*n));
    v=cards.filter(x=>kind==='dist-point'?x===boundary:boundary?x<=n:x<n).length/cards.length;break;
   }
   case'expectation':case'second-moment':{
    const [n,...weights]=a;
    v=weights.reduce((total,w,i)=>total+w*(i*n)**(kind==='expectation'?1:2),0)/weights.reduce((x,y)=>x+y);
    break;
   }
   case'variance':case'sd':{
    const [n,count]=a;
    const cards=[-n,...Array(count-2).fill(0),n];
    v=cards.reduce((sum,x)=>sum+x*x,0)/cards.length;
    if(kind==='sd')v=Math.sqrt(v);
    break;
   }
   case'transform-mean':v=a[0]*a[2]+a[1];break;case'transform-var':v=a[0]**2*a[3];break;
   case'independent-var':v=a[0]+a[1];break;
   case'binomial':v=0;for(let mask=0;mask<2**a[0];mask++)if(mask.toString(2).replaceAll('0','').length===a[1])v+=1/2**a[0];break;
   case'binomial-tail':v=1-1/2**a[0];break;
   case'binomial-moments':{const [n,p]=a;const mean=n*p;v=sum(n,k=>(k-mean)**2*choose(n,k)*p**k*(1-p)**(n-k),0);break;}
   case'uniform':case'continuous-point':
    assert.ok(0<=a[1]&&a[1]<a[2]&&a[2]<=a[0]);
    v=(a[2]-a[1])/a[0];break;
   case'normal-middle':case'normal-tail':{const z=a[2],h=z/10000,area=sum(10000,j=>Math.exp(-(((j-.5)*h)**2)/2)/Math.sqrt(2*Math.PI))*h;v=kind==='normal-middle'?2*area:.5-area;assert.ok(Math.abs(value-v)<.00011,kind);continue;}
   case'normal-between':{const h=(a[2]-a[1])/10000;v=sum(10000,j=>Math.exp(-((a[1]+(j-.5)*h)**2)/2)/Math.sqrt(2*Math.PI))*h;assert.ok(Math.abs(value-v)<.00011);continue;}
   case'sample-var':v=a[1]/a[0];break;case'sample-sd':v=Math.sqrt(a[1]/a[0]);break;
   case'normal-approx':{
    const [trials,edge]=a;
    assert.ok(Number.isInteger(edge)&&edge>0&&edge<trials);
    // Integrate the normal upper tail from the actual (uncorrected) count.
    const z=(edge-trials/2)/Math.sqrt(trials/4), h=(9-z)/20000;
    v=sum(20000,j=>Math.exp(-((z+(j-.5)*h)**2)/2)/Math.sqrt(2*Math.PI))*h;
    assert.ok(Math.abs(value-v)<.000051);continue;
   }
   case'adjusted-boundary':{
    const [trials,bound,below]=a;
    const adjacent=bound+(below?1:-1),mid=(adjacent+bound)/2;
    v=(mid-trials*.5)/Math.sqrt(trials*.5*.5);break;
   }
   case'ci-known':case'ci-unknown':v=1.96*a[1]/Math.sqrt(a[2]);break;
   case'ci-proportion':v=1.96*Math.sqrt(a[0]*(1-a[0])/a[1]);break;
   case'sample-size-width':{
    const width=n=>2*1.96*Math.sqrt(.4*.6/n);
    v=width(a[1])/width(a[0]);break;
   }
   case'hypothesis':v=+(a[1]===0?Math.abs(a[0])>1.96:a[1]>0?a[0]>1.645:a[0]<-1.645);break;
   case'proportion-test':v=+(Math.abs((a[0]-.5*a[1])/Math.sqrt(.25*a[1]))>1.96);break;
   case'simple-interest':v=a[0]+a[2]*a[0]*a[1];break;
   case'compound-interest':v=a[0];for(let j=0;j<a[2];j++)v*=1+a[1];break;
   case'saving':case'loan':v=a[0];for(let j=0;j<a[3];j++)v=v*a[1]+a[2];assert.ok(v>0);break;
   case'fit-slope':case'fit-prediction':{
    const [x0,y0,x1,y1,x]=a;
    v=kind==='fit-slope'?(y1-y0)/(x1-x0):((x1-x)*y0+(x-x0)*y1)/(x1-x0);break;
   }
   case'residual':v=a[1];break;case'squared-errors':v=a[1]**2;break;
   case'frequency':v=a[0]/a[1];break;
   default:assert.fail('unchecked '+kind);
  }
  assert.ok(Math.abs(v-value)<1e-8*Math.max(1,Math.abs(value)),kind+' '+a+' '+value+' != '+v);
 }
});
test('statistics practice varies the decision after standardization and distinguishes an interval from a point',()=>{
 for(const [name,family,want] of [
  ['normal-distribution','middle',7],['normal-distribution','tail',7],
  ['normal-distribution','between',5],['binomial-normal','probability',5],
  ['random-transform','spread',4],['continuous-distribution','point',4],
 ]){
  const tasks=exercises.filter(q=>q.lesson==='mb-'+name&&q.family===family);
  assert.ok(new Set(tasks.map(q=>q.answer)).size>=want,name);
  if(family==='point')for(const q of tasks){
   assert.ok(q.prompt.includes('P(X=')&&q.prompt.includes('\\le X\\le'),q.id);
   assert.match(q.answer,/、\$0\$/);
   assert.ok(q.steps.some(s=>s.text.includes('幅')&&s.text.includes(')=0')),q.id);
  }
  if(family==='probability'){
   const work=tasks.map(q=>q.steps.map(s=>s.text).join(''));
   assert.ok(work.some(t=>t.includes('+0.5'))&&work.some(t=>t.includes('0.5-')));
  }
 }
});
test('inference conditions, two-sided and one-sided decisions and return links are retained',()=>{
 for(const slug of ['mb-mean-interval','mb-two-sided-test','mb-one-sided-test']){
  const qs=exercises.filter(e=>e.lesson===slug&&e.stage!=='ready'&&!e.family.startsWith('prep-'));
  assert.ok(qs.every(e=>e.prompt.includes('独立')),slug);
 }
 const qs=exercises.filter(e=>e.lesson==='mb-one-sided-test');
 for(const f of ['upper','lower']){
  assert.ok(qs.some(e=>e.family===f&&e.answer.includes('棄却します')));
  assert.ok(qs.some(e=>e.family===f&&e.answer.includes('棄却しません')));
 }
 assert.ok(lessons.find(l=>l.slug==='mb-sum-to-term').introduction.join('').includes('S_0'));
 assert.ok(lessons.find(l=>l.slug==='mb-geometric-sum').examples.some(e=>e.id==='one'));
 assert.ok(lessons.find(l=>l.slug==='mb-independent-sum').examples.some(e=>e.id==='dependent'));
 const check=exercises.filter(e=>e.lesson==='mb-inference-check'&&e.stage==='practice'&&e.family==='mb-one-sided-test-upper');
 assert.ok(check.some(e=>e.answer.includes('棄却します')));assert.ok(check.some(e=>e.answer.includes('棄却しません')));
 const residuals=exercises.filter(e=>e.lesson==='mb-society-check'&&e.stage==='practice'&&e.family==='mb-residuals-residual');
 for(const sign of ['残差 $0$','残差 $1$','残差 $-1$'])assert.ok(residuals.some(e=>e.answer.includes(sign)),sign);
});
test('all math B tables have strict math, and the simulation is reproducible',async()=>{
 const {mathBTables}=await get('mathb-tables');
 for(const tables of Object.values(mathBTables))for(const table of tables){
  for(const row of table.rows)assert.equal(row.length,table.headers.length);
  for(const text of strings(table))for(const [,tex]of text.matchAll(/\$([^$]+)\$/g))katex.renderToString(tex,{throwOnError:true,strict:'error'});
 }
 const {coinSample}=await get('../lib/mathb-simulation');
 assert.deepEqual(coinSample(20260923),coinSample(20260923));
 let seed=20260923,total=0;const counts=[];
 for(let i=0;i<10;i++){const r=coinSample(seed);assert.ok(r.heads>=0&&r.heads<=100);total+=r.heads;counts.push(r.heads);seed=r.seed;}
 assert.ok(new Set(counts).size>1);assert.ok(total>350&&total<650);
 assert.throws(()=>coinSample(1,0));
});

const item=id=>exercises.find(e=>e.id==='mb-'+id+'-v1');
const explanation=e=>e.steps.map(s=>s.text).join(' ');
test('math B practices and alternates make the tempting shortcut give a different answer',()=>{
 const q=item('sequence-terms-next-3');
 assert.match(q.prompt,/a_\{4\+1\}.*a_\{4\}\+1/);
 assert.match(explanation(q),/=1\$。.*=5\$。.*減るので、一致しません/);
 const same=item('sequence-terms-next-6');
 assert.match(explanation(same),/=12.*=12.*増えるので、一致します/);
 for(const e of exercises.filter(e=>e.lesson==='mb-sequence-terms'&&e.stage==='practice')){
  assert.ok(!e.prompt.includes('2n-1'),e.id);
 }
 for(const id of ['expand','constant']){
  const one=item('sigma-'+id+'-1'), value=id==='expand'?2:3;
  const help=lessons.find(l=>l.slug==='mb-sigma').supplements.find(h=>h.id===id);
  assert.match(one.answer,/k=2.*一項/);
  assert.ok(one.answer.includes('$'+value+'$'));
  assert.equal(help.answer,one.answer);
  assert.doesNotMatch(help.answer,/2=2|3=3/);
 }
 for(const [id,expected] of [
  ['random-variable-point-3',String.raw`\frac{1}{2}`],
  ['random-variable-cumulative-5',String.raw`\frac{1}{4}`],
  ['expectation-mean-2',String.raw`\frac{3}{2}`],
  ['continuous-distribution-interval-4',String.raw`\frac{1}{3}`],
  ['binomial-normal-boundary-5',String.raw`1+\frac1{70}`],
  ['mean-interval-known-5','[43.08,50.92]'],
  ['proportion-interval-size-5',String.raw`\frac1{3}`],
  ['data-function-slope-5','=-3'],
  ['data-function-predict-5','$9$ L'],
  ['residuals-limits-5','3.6x+33.8'],
 ]){
  const q=item(id);
  assert.equal(q.stage,'practice',id);
  assert.ok(q.answer.includes(expected)&&explanation(q).includes(expected),id);
 }
 assert.match(item('random-variable-cumulative-5').prompt,/X<7/);
 assert.match(item('expectation-mean-2').prompt,/\\frac12,\\frac14,\\frac14/);
 assert.match(explanation(item('continuous-distribution-interval-4')), /3-1=2/);
 assert.match(explanation(item('binomial-normal-boundary-5')), /右端.*2485\.5/);
 assert.match(explanation(item('mean-interval-known-5')), /\\sqrt\{25\}.*3\.92/);
 assert.match(item('proportion-interval-size-5').prompt,/400.*3600/);
 assert.match(item('data-function-slope-5').answer,/毎分.*3.*L.*減/);
 assert.match(item('residuals-limits-5').prompt,/y=2x\+1.*F=1\.8y\+32/);
 assert.match(item('binomial-normal-boundary-6').answer,/1\+\\frac/);
 assert.match(item('proportion-interval-size-6').answer,/=3\$\s*倍/);
});

test('math B first explanations supply the definitions and the variance identity used in examples',async()=>{
 const {mathBSequenceCorrespondence:seq}=await get('mathb-sequence-correspondence');
 const {mathBStatisticsCorrespondence:stats}=await get('mathb-statistics-correspondence');
 assert.match(seq['mb-arithmetic'].steps[0].text,/差.*一定.*公差 \$d\$/);
 assert.match(seq['mb-geometric'].steps[0].text,/掛ける.*公比 \$r\$/);
 const variance=stats['mb-variance'].steps;
 const {scoreModel:sample}=await get('mathb-scores');
 const {cards,mean,secondMoment}=sample;
 const average=ns=>ns.reduce((sum,n)=>sum+n,0)/cards.length;
 assert.equal(mean,average(cards));
 assert.equal(secondMoment,average(cards.map(x=>x*x)));
 const squares=cards.map(x=>(x-mean)**2);
 const v=average(squares);
 assert.equal(v,secondMoment-mean**2);
 assert.equal(sample.sd,Math.sqrt(v));
 assert.deepEqual(sample.areas,squares);
 assert.match(stats['mb-expectation'].steps[1].text,/期待値/);
 assert.ok(stats['mb-expectation'].steps[0].text.includes(cards.join(',')));
 assert.ok(stats['mb-variance'].steps[0].text.includes(cards.join(',')));
 const origin=variance.findIndex(s=>s.formulas.some(f=>f.includes(squares.join('+'))&&f.endsWith('='+v)));
 const moments=variance.findIndex(s=>s.formulas.includes(String.raw`V(X)=E(X^2)-\{E(X)\}^2`));
 assert.ok(origin>=0&&moments>origin);
 const lines=variance[moments].formulas;
 assert.ok(lines[0].startsWith('E(X^2)=')&&lines[0].endsWith('='+secondMoment));
 assert.equal(lines.at(-1),`V(X)=${secondMoment}-${mean**2}=${v}`);
 assert.match(stats['mb-distribution-conditions'].steps.map(s=>s.text).join(' '),/母集団.*値の平均が標本平均.*独立/);
 for(const prefix of ['', 'distributions-check-mb-']){
  assert.match(item(prefix+'distribution-conditions-normal-5').prompt,/母集団.*独立.*平均（標本平均）/);
 }
 for(const text of strings({seq,stats})){
  for(const [,tex] of text.matchAll(/\$([^$]+)\$/g))katex.renderToString(tex,{throwOnError:true,strict:'error'});
 }
});

test('each of the 15 math B group starters transfers a decision and has its own first review',async()=>{
 const {loadContent}=await import('../scripts/content-module.mjs');
 const {alternateFor}=await loadContent('../lib/progress');
 const checks=lessons.filter(l=>l.practiceGroups);
 assert.equal(checks.length,5);
 for(const check of checks){
  assert.equal(check.practiceGroups.length,3,check.slug);
  const earlier=new Set(exercises.filter(q=>q.lesson!==check.slug&&lessons.find(l=>l.slug===q.lesson)?.chapter===check.chapter).map(q=>q.prompt));
  for(const group of check.practiceGroups){
   const firstId=group.exerciseIds[0],practice=exercises.find(q=>q.id===firstId);
   assert.equal(practice.lesson,check.slug,firstId);
   assert.equal(practice.stage,'practice',firstId);
   const review=alternateFor(firstId);
   assert.equal(review.stage,'review',firstId);
   assert.equal(review.lesson,check.slug,firstId);
   assert.equal(review.family,practice.family,firstId);
   assert.notEqual(review.prompt,practice.prompt,firstId);
   for(const q of [practice,review]){
    assert.ok(!earlier.has(q.prompt),q.id);
    assert.ok(check.supplements.some(h=>h.id===q.repair),q.id);
    assert.equal(q.kind,'paper');
    assert.ok(q.answerInSteps&&q.steps.map(s=>s.text).join(' ')===q.answer,q.id);
   }
  }
 }
 const first=lessons.find(l=>l.slug==='mb-society-check').examples[0];
 assert.equal(first.steps.length,1);
 assert.match(first.steps[0].text,/20000.*0\.05=1000.*20000\+1000.*2=22000/);
});

test('math B chapter pictures keep the first example throughout the operation',async()=>{
 const {loadOperations}=await import('../scripts/test-display-module.mjs');
 const {renderToStaticMarkup}=await import('react-dom/server');
 const {lessonOperations}=await loadOperations();
 const frame=(chapter,t)=>renderToStaticMarkup(lessonOperations['mb-'+chapter+'-check'].draw(t));
 const tex=html=>Array.from(html.matchAll(/data-tex="([^"]+)"/g),m=>m[1]);
 {
  const chapter='sequences',terms=[1,4,7,10,13],jump='+3';
  const start=tex(frame(chapter,0)),end=tex(frame(chapter,1));
  assert.ok(start.includes(String(terms[0]))&&!start.includes(String(terms.at(-1))));
  assert.deepEqual(end.filter(t=>/^\d+$/.test(t)).map(Number),terms);
  assert.equal(end.filter(t=>t===jump).length,terms.length-1);
  assert.ok(end.includes('a_{'+terms.length+'}'));
 }
 const values=t=>tex(frame('recurrence',t)).filter(x=>/^\d+$/.test(x)).map(Number);
 assert.deepEqual(values(0),[3,8]);
 assert.deepEqual(values(.5),[3,8]);
 assert.deepEqual(values(1),[3,8,8+5,2*8+2]);
 const rules=tex(frame('recurrence',0));
 assert.ok(rules.includes('a_n+5')&&rules.includes('2a_n+2'));
 const cards=tex(frame('distributions',1));
 assert.deepEqual(cards.slice(0,4),['0','5','5','10']);
 assert.deepEqual(cards.slice(4).map(t=>t.match(/frac\{(\d+)\}4/)[1]),['1','2','1']);
 const classList=frame('inference',1);
 const roster=Array.from(classList.matchAll(/M([\d.]+) ([\d.]+)h\.01/g),m=>m[1]+','+m[2]);
 const marks=Array.from(classList.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g),m=>m[1]+','+m[2]);
 assert.equal(new Set(roster).size,500);
 assert.equal(new Set(marks.filter(p=>roster.includes(p))).size,50);
 assert.equal(new Set(marks.filter(p=>!roster.includes(p))).size,50);
 const firstYear=tex(frame('society',0)),lastYear=tex(frame('society',1));
 assert.deepEqual(firstYear.filter(t=>/^\d{4,}$/.test(t)),['20000','1000','1000','20000','1000']);
 assert.deepEqual(lastYear.filter(t=>/^\d{4,}$/.test(t)),['20000','1000','1000','20000','1000','1050']);
 for(const t of [0,.1,.5,.9,1]){
  // Only the compound bracket expands to include interest on the first year's interest.
  const ends=Array.from(frame('society',t).matchAll(/v5H([\d.]+)v-5/g),m=>Number(m[1]));
  assert.deepEqual(ends,t?[120,120+68*t]:[120]);
  assert.equal(tex(frame('society',t)).filter(x=>x==='\\times5\\%').length,t===1?2:1);
  assert.equal(tex(frame('society',t)).includes('1050'),t===1);
 }
});

test('math B moving SVG labels have explicit coordinates and no hidden or transformed group in WebKit',async()=>{
 const {loadDisplay,loadOperations}=await import('../scripts/test-display-module.mjs');
 const {renderToStaticMarkup}=await import('react-dom/server');
 const {createElement}=await import('react');
 const {lessonOperations}=await loadOperations();
 const check=(name,svg)=>{
  const groups=[];
  for(const [tag]of svg.matchAll(/<\/?g\b[^>]*>|<foreignObject\b[^>]*>/g)){
   if(tag.startsWith('</g'))groups.pop();
   else if(tag.startsWith('<g'))groups.push(tag);
   else assert.ok(!groups.some(g=>/transform[=:]|opacity[=:]/.test(g)),name+' '+groups.join(''));
  }
 };
 for(const [component,kinds] of [
  ['MathBStatisticsStructure',['mb-statistics-coins','mb-statistics-affine-distances','mb-statistics-standard','mb-statistics-correction']],
  ['MathBSocietyStructure',['mb-society-deposits','mb-society-trials']],
 ]){
  const {default:Shape}=await loadDisplay(component);
  for(const kind of kinds)for(const stage of kind.startsWith('mb-society')?[0,1,2]:[0,1]){
   const html=renderToStaticMarkup(createElement(Shape,{stage,kind,reduce:false}));
   check(kind,html);
   if(kind==='mb-statistics-standard'&&stage===0)assert.ok(!html.includes('data-tex="Z"'));
   if(kind==='mb-society-trials'&&stage===0)assert.equal((html.match(/data-tex=/g)??[]).length,1);
  }
 }
 for(const t of [0,.5,1]){
  const html=renderToStaticMarkup(lessonOperations['mb-independent-sum'].draw(t));
  check('independent products',html);
  const cells=Array.from(html.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g),m=>m.slice(1).map(Number));
  assert.equal(cells.length,4);
  for(const [i,[x,y,w,h]] of cells.entries())for(const [u,v,a,b] of cells.slice(i+1)){
   assert.ok(x+w<=u||u+a<=x||y+h<=v||v+b<=y,'product cards overlap at '+t);
  }
 }
});

test('the difference walk uses the given first term and stops before the requested index',async()=>{
 const {walk}=await get('difference-walk');
 const groups={odd:new Set(),even:new Set()};
 const questions=exercises.filter(e=>e.steps.some(s=>s.drawing?.kind==='difference-walk'));
 const examples=lessons.find(l=>l.slug==='mb-differences').examples;
 assert.ok(questions.length>=14&&questions.some(e=>e.lesson==='mb-sequences-check'));
 for(const q of [...examples,...questions]){
  const [step]=q.steps;
  const task=step.drawing.task,{deltas,values,total}=walk(task);
  const [,start,change='',index]=q.prompt.match(/a_1=(\d+).*a_k=2k([+-]\d+)?.*a_\{(\d+)\}/);
  assert.equal(values.length,Number(index));
  assert.equal(values[0],Number(start));
  assert.equal(deltas.length,values.length-1);
  for(let i=1;i<values.length;i++){
   assert.equal(deltas[i-1],2*i+Number(change));
   assert.equal(values[i]-values[i-1],deltas[i-1]);
  }
  if(+index>2)assert.ok(step.tex.includes('^{'+(Number(index)-1)+'}'));
  else assert.ok(step.tex.includes('2\\times1'));
  assert.ok(step.tex.endsWith('='+total));
  if(q.answer)assert.equal(q.answer,'$'+total+'$。');
  groups[change?'odd':'even'].add(Number(start));
 }
 assert.ok(groups.odd.size>=3&&groups.even.size>=3);
 // Earlier images retain every intermediate value. Do not let a student
 // read a later answer directly from the example or from a retry.
 const ordinary=[...examples,...questions.filter(q=>q.lesson==='mb-differences')];
 const seen=new Set();
 for(const q of ordinary){
  const {first,offset}=q.steps[0].drawing.task;
  const name=first+','+offset;
  assert.ok(!seen.has(name),'Repeated sequence '+name);
  seen.add(name);
 }
});
test('induction on a multiple may leave more than one copy of the divisor',()=>{
 const questions=exercises.filter(q=>q.id.includes('induction-properties-divisibility-'));
 assert.ok(questions.some(q=>q.lesson==='mb-recurrence-check'));
 for(const q of questions){
   const [,b,d]=q.prompt.match(/\$(\d+)\^n-1\$ が \$(\d+)\$/);
   assert.ok(+b>1&&+d>1);
   assert.notEqual(+b,4,'the introduction already proves the case 4');
   const copies=(b-1)/d;
   assert.ok(Number.isInteger(copies));
   const text=explanation(q);
   assert.ok(text.includes(`${b}^k-1=${d}t`));
   assert.ok(text.includes(`${b}(${b}^k-1)+${b-1}=${d}(${b}t+${copies})`));
   assert.ok(text.includes('も整数')&&text.includes('すべての正の整数'));
 }
});

test('use the rate, payment and starting balance in the prompt and round only once',async()=>{
 const {repaymentYear}=await get('balance');
 const requests=exercises.filter(q=>q.steps.some(s=>s.drawing?.kind==='balance'));
 const examples=lessons.find(l=>l.slug==='mb-balance-recurrence').examples;
 assert.ok(requests.length>=14&&requests.some(e=>e.lesson==='mb-society-check'));
 const sets={saving:new Set(),loan:new Set()};
 for(const q of [...examples,...requests]){
  const [initial,percent,amount,n]=[...q.prompt.matchAll(/\$(\d+)(?:\\%)?\$/g)].map(m=>Number(m[1]));
  const loan=q.prompt.includes('借入'),payment=loan?-amount:amount;
  const state=q.steps.find(s=>s.drawing);
  const {kind,task}=state.drawing;
  assert.equal(kind,'balance');
  assert.deepEqual(task,loan?{kind:'loan',initial,percent,payment:amount}:
    {kind:'saving',years:n,percent,payment:amount});
  const f=(100+percent)/100;
  assert.equal(q.steps[0].tex,`A_{k+1}=${f}A_k${loan?'-':'+'}${amount}`);
  const rule=q.steps.at(-2).tex;
  if(loan){
    const L=100*amount/percent;
    const year=repaymentYear(task);
    assert.equal(year.fixed,L);
    assert.equal(year.before,L-initial);
    assert.equal(year.after,L-year.end);
    assert.equal(100*year.after,(100+percent)*year.before);
    assert.equal(year.end,initial+percent*initial/100-amount);
    assert.equal(state.tex,`L-A_{k+1}=${f}(L-A_k)`);
    assert.equal(rule,`A_n=${L}-${L-initial}(${f})^n`);
  }else{
    assert.equal(initial,0);
    assert.equal(rule,String.raw`A_n=${amount}\dfrac{(${f})^n-1}{${percent/100}}`);
  }
  let numerator=BigInt(initial),denominator=1n;
  for(let i=0;i<n;i++){
   denominator*=100n;
   numerator=numerator*BigInt(100+percent)+BigInt(payment)*denominator;
   assert.ok(numerator>0n,'no payment after payoff');
  }
  const final=String((numerator+denominator/2n)/denominator);
  if(q.answer)assert.equal(q.answer,'$'+final+'$ 円。');
  const solution=q.steps.at(-1).text;
  assert.ok(solution.endsWith('$'+final+'$ 円です。'),solution);
  const whole=numerator/denominator;
  const cents=(numerator*100n/denominator)%100n;
  const exact=numerator*100n%denominator===0n;
  const show=exact?String(Number(whole)+Number(cents)/100):
    String(whole)+'.'+String(cents).padStart(2,'0')+'\\ldots';
  assert.ok(solution.includes('$'+show+'$'),solution);
  if(q.lesson==='mb-balance-recurrence'||examples.includes(q)){
    const name=initial+','+percent+','+amount;
    assert.ok(!sets[task.kind].has(name),'the model was already given, only the number of years changed');
    sets[task.kind].add(name);
  }
 }
 assert.equal(sets.loan.size,8);assert.equal(sets.saving.size,8);
});
test('worked spreads, standard errors and residuals finish with exact values',()=>{
 const task=id=>exercises.find(q=>q.id===`mb-${id}-v1`);
 const answer=(id,answer)=>{
  const q=task(id);
  assert.equal(q.answer,answer,id);
  assert.ok(q.steps.every(step=>step.title!=='答え'),id);
  return q.steps.map(step=>step.text).join(' ');
 };
 const spread=answer('variance-sd-1',String.raw`$\sqrt{2}$。`);
 assert.match(spread,/-2,0,0,2/);
 assert.ok(spread.includes(String.raw`\dfrac{(-2)^2+2^2}{4}=2`));
 assert.ok(spread.includes(String.raw`$\sqrt{2}$`));
 assert.ok(answer('sample-mean-variance-1','期待値 $50$、分散 $9$。').includes(String.raw`\frac{36}{4}=9`));
 assert.ok(answer('sample-mean-error-1','$3$。').includes(String.raw`\sqrt{9}=3`));
 const narrower=answer('variance-sd-5','$1$。');
 assert.match(narrower,/カード \$8\$ 枚.*\$0\$ が \$6\$ 枚/);
 for(const [i,value] of [2,3,4].entries()){
  const q=task(`variance-sd-${i+5}`);
  assert.deepEqual(q.steps[0].drawing,{kind:"score-cards",task:{mode:"eighths",value}});
  assert.ok(q.prompt.includes(`-${value},0,${value}`));
  assert.ok(q.prompt.includes(String.raw`\frac18,\frac34,\frac18`));
 }
 assert.ok(narrower.includes(String.raw`\dfrac{(-2)^2+2^2}{8}=1`));
 const residual=answer('residuals-squared-1','残差は $2-5=-3$。残差の二乗は $(-3)^2=9$。');
 const squares=exercises.filter(q=>q.lesson==='mb-residuals'&&q.family==='squared');
 assert.equal(new Set(squares.map(q=>{
  const [,x,y]=q.prompt.match(/\((\d+),(\d+)\)/);
  const prediction=2*Number(x)+1,difference=Number(y)-prediction;
  assert.ok(q.answer.includes(`${y}-${prediction}=${difference}`),q.id);
  assert.ok(q.answer.endsWith(`^2=${difference**2}$。`),q.id);
  return difference**2;
 })).size,7);
 assert.match(residual,/2-5=-3.*\(-3\)\^2=9/);
 for(let i=1;i<=7;i++){
  const given=(key)=>task(key+'-'+i).prompt.split('です。')[0];
  assert.notEqual(given('variance-variance'),given('variance-sd'));
  assert.notEqual(given('residuals-residual'),given('residuals-squared'));
 }
});
