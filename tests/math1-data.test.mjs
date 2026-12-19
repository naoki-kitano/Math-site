import {loadContent as loadDecisions} from "../scripts/content-module.mjs";
const {standardSample,levelSquares,affineRecords,transformRecord}=await loadDecisions("../lib/data-motion");
const {mathOneDecisions: decisions}=await loadDecisions("math1-chapter-decisions");
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import ts from 'typescript';
import katex from 'katex';
function moduleURL(file){
 const code=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 return 'data:text/javascript;base64,'+Buffer.from(code.replace(/from\s+["']([^"']+)["']/g,(_,p)=>'from '+JSON.stringify(p.startsWith('.')?moduleURL(new URL(p+(existsSync(new URL(p+'.ts',file))?'.ts':'.tsx'),file)):import.meta.resolve(p)))).toString('base64');
}
const {math1Chapter5Topics:topics,math1Chapter5Lessons:lessons,math1Chapter5Exercises:exercises,math1DataCoverage:coverage,math1DataCheckLesson:check}=await import(moduleURL(new URL('../app/content/math1-chapter5.ts',import.meta.url)));
const {quartiles,median,variance,frac}=await import(moduleURL(new URL('../app/content/math1-data-authoring.ts',import.meta.url)));
const {histogramData}=await import(moduleURL(new URL('../app/content/math1-data-distributions.ts',import.meta.url)));
const {correlationCases,correlationParts}=await import(moduleURL(new URL('../app/content/math1-data-relationships.ts',import.meta.url)));
const {coinSimulation,simulateFairCoins}=await import(moduleURL(new URL('../app/content/math1-data-inference.ts',import.meta.url)));
const {mathOneDataFigures:figures}=await import(moduleURL(new URL('../app/components/MathOneDataDiagrams.tsx',import.meta.url)));
const {math1DataTables:tables}=await import(moduleURL(new URL('../app/content/math1-data-tables.ts',import.meta.url)));
test('data chapter has fourteen complete lessons and operation-specific repairs',()=>{
 assert.equal(topics.length,14);assert.equal(lessons.length,15);
 for(const{lesson,exercises:es}of topics){
  assert.equal(lesson.chapter,'データの分析');assert.match(lesson.introduction.join(''),/仮想/);
  assert.equal(es.filter(e=>e.stage==='ready').length,2);
  assert.ok(es.filter(e=>e.stage==='practice').length>=6,lesson.slug);
  assert.deepEqual(lesson.examples.flatMap(e=>e.guidedIds).sort(),es.filter(e=>e.stage==='guided').map(e=>e.id).sort());
 }
 assert.equal(new Set(exercises.map(e=>e.id)).size,exercises.length);
 for(const e of exercises){
  assert.ok(e.prompt&&e.answer&&e.hints[0]&&e.steps[0]?.text,e.id);
  assert.ok(lessons.find(l=>l.slug===e.lesson).supplements.some(s=>s.id===e.repair),e.id);
  assert.ok(exercises.some(a=>a.lesson===e.lesson&&a.family===e.family&&a.id!==e.id&&a.prompt!==e.prompt&&['practice','review'].includes(a.stage)),e.id);
 }
});
function walk(value,visit,path=''){
 if(typeof value==='string')visit(value,path);
 else if(Array.isArray(value))value.forEach((v,i)=>walk(v,visit,path+'/'+i));
 else if(value&&typeof value==='object')Object.entries(value).forEach(([k,v])=>walk(v,visit,path+'/'+k));
}
test('all data formulas use strict TeX and no accidental linebreaks',()=>{
 walk([lessons,exercises,figures,tables],(text,path)=>{
  assert.equal((text.match(/\$/g)||[]).length%2,0,path);
  assert.doesNotMatch(text,/\$\{/,path);
  assert.ok([...text].every(c=>c.charCodeAt(0)>=32||c==='\n'||c==='\r'||c==='\t'),path);
  const formulas=[...text.matchAll(/\$([^$]+)\$/g)].map(m=>m[1]);
  if(path.endsWith('/tex')&&text)formulas.push(text);
  for(const tex of formulas){
   // Only the row boundary of the two-row frequency table is intentional.
   const table=tex.startsWith(String.raw`\begin{array}`);
   if(table){
     assert.match(tex,/^\\begin\{array\}\{r\|c+\}\\text\{回数\}.+\\\\\\text\{組数\}.+\\end\{array\}$/);
     const [counts,groups]=tex.split(String.raw`\\`);
     assert.equal(counts.split('&').length,groups.split('&').length);
   }
   assert.doesNotMatch(table?tex.replace(String.raw`\\\text{組数}`,''):tex,/\/|\\binom|\\\\|\\sum/,tex);
   const html=katex.renderToString(tex,{strict:'error',throwOnError:true,output:'htmlAndMathml'});
   if(tex.includes('\\sqrt'))assert.match(html,/<msqrt>/,tex);
  }
 });
});
test('chapter check retains explicit decisions in its practice body',()=>{
 assert.equal(check.practiceGroups.length,4);
 const practice=exercises.filter(e=>e.lesson===check.slug&&e.stage==='practice');
 assert.deepEqual(check.practiceGroups.flatMap(g=>g.exerciseIds).sort(),practice.map(e=>e.id).sort());
 for(const{lesson,exercises:es}of topics)for(const family of new Set(es.map(e=>e.family))){
  const c=coverage.find(c=>c.lesson===lesson.slug&&c.family===family);assert.ok(c,lesson.slug+'/'+family);assert.ok(c.sourceIds.length>=2);
  const familyItems=practice.filter(e=>e.family===c.checkFamily);
  for(const [i,id] of c.sourceIds.entries()){
   const q=es.find(e=>e.id===id), replacement=i===0&&decisions[c.checkFamily];
   assert.equal(familyItems[i].prompt,replacement?replacement.prompt:q.prompt,id);
  }
 }
});
test('quartiles use sorted halves excluding an odd overall median',()=>{
 assert.equal(median([4,1,3,2]),2.5);
 assert.deepEqual(quartiles([7,1,3,5,9]),[1,2,5,8,9]);
 assert.deepEqual(quartiles([1,2,4,6,8,9]),[1,2,5,8,9]);
 assert.deepEqual(quartiles([0,1,2,3,4,5,6]),quartiles([0,1,1,3,4,5,6]));
});
test('worked deviations preserve record order and the introduction leaves the first SD problem open',()=>{
 const data=topics.find(t=>t.lesson.slug==="m1-data-variance").lesson.examples;
 for(const example of data){
  const {values}=example.steps[0].drawing.task;
  assert.deepEqual(values.map(x=>x-5),[0,-2,3,-1]);
  assert.equal(variance(values),3.5);
 }
 const sd=topics.find(t=>t.lesson.slug==="m1-standard-deviation");
 const [first]=sd.lesson.examples;
 assert.match(sd.lesson.introduction[0],/25/);
 assert.match(first.prompt,/12/);
 assert.match(sd.exercises.find(e=>e.id===first.guidedIds[0]).prompt,/\$9\$/);
});
test('the standard deviation scene preserves area and uses its own records',()=>{
 const {records,mean,area,gaps}=standardSample;
 assert.deepEqual(gaps,records.map(n=>Math.abs(n-mean)));
 assert.equal(variance(records),area);
 const sd=topics.find(t=>t.lesson.slug==="m1-standard-deviation");
 const items=sd.exercises.filter(e=>e.id.startsWith("m1-standard-deviation-standard-deviation-"));
 assert.equal(items.length,6);
 for(const item of items) for(const v of [25,area,12]) assert.equal(item.prompt.includes(`$${v}$`),false,item.id);
 for(const lengths of [gaps,[1,2,4,5]]){
  const total=lengths.reduce((a,b)=>a+b*b,0);
  for(let i=0;i<=100;i++){
   const {sides}=levelSquares(lengths,i/100);
   assert.ok(Math.abs(sides.reduce((a,b)=>a+b*b,0)-total)<1e-8);
   if(i===0) assert.deepEqual(sides,lengths);
   if(i===100) assert.ok(sides.every(s=>s===Math.sqrt(total/lengths.length)));
  }
 }
});
test('second moment, translation and scaling use the displayed samples',()=>{
 const get=slug=>topics.find(t=>t.lesson.slug===slug).lesson.examples.map(ex=>ex.steps.find(s=>s.drawing).drawing.task.values);
 const [xs,large]=get("m1-variance-calculation"),[small]=get("m1-data-transformation");
 assert.deepEqual(xs,get("m1-data-variance")[0]);
 assert.equal(variance(xs),3.5);
 assert.equal(variance(large),13);
 assert.equal(variance(large.map(n=>n-100)),13);
 assert.equal(small.reduce((a,x)=>a+2*x+3,0)/small.length,13);
 for(const [stage,[a,b]] of [[1,0],[1,4],[-2,0],[0,6]].entries()){
  assert.deepEqual(transformRecord(stage,0).values,affineRecords);
  assert.deepEqual(transformRecord(stage,1).values,affineRecords.map(x=>a*x+b));
  for(let i=0;i<=100;i++){
   const {values,mean}=transformRecord(stage,i/100);
   const k=1+(a-1)*i/100;
   assert.ok(Math.abs(mean-(3*k+b*i/100))<1e-8);
   assert.ok(Math.abs(variance(values)-k*k*variance(affineRecords))<1e-8);
  }
 }
});
test('the representative values separate rank, frequency and group size',()=>{
 const examples=topics.find(t=>t.lesson.slug==="m1-representative-values").lesson.examples;
 assert.deepEqual(examples.map(e=>e.steps.at(-1).drawing.task.mode),["mean","median","mode","pool"]);
 assert.equal(median([2,1,7,3,9,8]),5);
 assert.match(examples[2].steps[0].text,/出現回数は \$3\$ 回、最頻値は \$4\$/);
 assert.equal((2*4+6*8)/8,7);
});
test('the worked class intervals count both lower endpoints and repeat a midpoint per person',()=>{
 const [raw,estimate]=topics.find(t=>t.lesson.slug==="m1-histogram").lesson.examples;
 const xs=raw.steps[0].drawing.task.times;
 assert.deepEqual(xs.filter(x=>10<=x&&x<15),[10,10,11,14]);
 assert.equal(xs.length,10);
 assert.ok(xs.includes(15));
 const ns=estimate.steps[0].drawing.task.counts;
 assert.equal(ns.reduce((sum,n,i)=>sum+n*(10*i+5),0)/ns.reduce((a,b)=>a+b),20);
 assert.match(estimate.steps[1].text,/正確な平均とは限りません/);
});
test('histogram includes lower edges, excludes upper edges and conserves count',()=>{
 const {values,edges,counts}=histogramData;
 assert.deepEqual(edges.slice(0,-1).map((lo,i)=>values.filter(x=>lo<=x&&x<edges[i+1]).length),counts);
 assert.equal(counts.reduce((a,b)=>a+b,0),values.length);
});
test('a shift preserves each variance, while practice sets differ even after recentering',()=>{
 const qs=exercises.filter(q=>q.lesson==='m1-variance-calculation'&&q.family==='variance-shift-method');
 assert.equal(qs.length,6);
 const answers=new Set();
 for(const q of qs){
  const [,series,base]=q.prompt.match(/^\$([\d,]+)\$ .*?各値から \$(\d+)\$/);
  const xs=series.split(',').map(Number);
  const ys=xs.map(x=>x-Number(base));
  const avg=ys.reduce((a,b)=>a+b)/ys.length;
  const v=ys.reduce((s,y)=>s+(y-avg)**2,0)/ys.length;
  assert.equal(variance(xs),v);
  assert.ok(q.answer.startsWith('分散は $'+v+'$'),q.id);
  answers.add(v);
 }
 assert.equal(answers.size,qs.length);
});
test('population variance and affine transformation preserve squared deviations',()=>{
 assert.equal(variance([2,4,4,6]),2);assert.equal(variance([7,7,7]),0);
 const data=[[0,1,2,3],[-2,1,5],[2,2,3,7]];
 for(const xs of data)for(const a of [-3,-1,0,1,2])for(const b of [-4,0,8]){
  const ys=xs.map(x=>a*x+b);assert.ok(Math.abs(variance(ys)-a*a*variance(xs))<1e-10);
  assert.ok(Math.abs(Math.sqrt(variance(ys))-Math.abs(a)*Math.sqrt(variance(xs)))<1e-10);
 }
 assert.equal(frac(0,5),'0');assert.equal(frac(3,-6),'-\\frac{1}{2}');
});
test('paired products yield positive negative and zero correlations',()=>{
 const expected=[-0.6,-0.5,1,-1,0,0.8];
 correlationCases.forEach((pairs,i)=>{const p=correlationParts(pairs);assert.ok(p.xx>0&&p.yy>0);assert.ok(Math.abs(p.xy/Math.sqrt(p.xx*p.yy)-expected[i])<1e-12);});
});
test('simulation is reproducible and evaluates upper tails, not exact counts',()=>{
 assert.deepEqual(coinSimulation.counts,[11,105,428,1218,2037,2470,2012,1182,427,99,11]);
 assert.deepEqual(simulateFairCoins(),coinSimulation.counts);
 assert.equal(coinSimulation.counts.reduce((a,b)=>a+b,0),10000);
 assert.equal(coinSimulation.counts.slice(9).reduce((a,b)=>a+b,0),110);
 assert.notEqual(coinSimulation.counts[9],110);
 assert.match(topics.find(t=>t.lesson.slug==='m1-hypothesis-thinking').lesson.introduction.join(''),/互いに独立/);
});
test('review splits preserve the decision and every review has its own compatible alternate',()=>{
 const expected={
  'm1-distribution-comparison-boxplot-limits-4-v1':'median-ties',
  'm1-distribution-comparison-outlier-treatment-5-v1':'correct-record',
  'm1-distribution-comparison-outlier-treatment-4-v1':'outlier-summary',
  'm1-distribution-comparison-compare-distributions-4-v1':'iqr-from-quartiles',
  'm1-correlation-causality-fair-comparison-6-v1':'randomized-uncertainty',
  'm1-data-judgment-inference-design-1-v1':'independence-check',
  'm1-data-judgment-inference-design-5-v1':'conditional-probability-meaning',
  'm1-data-judgment-inference-design-6-v1':'nonrejection-limits',
  'm1-data-judgment-inference-design-4-v1':'predeclared-rule',
  'm1-data-judgment-data-conclusion-5-v1':'median-not-distribution',
  'm1-data-judgment-data-conclusion-6-v1':'mean-not-everyone',
 };
 for(const[id,family]of Object.entries(expected)){const e=exercises.find(e=>e.id===id);assert.equal(e.family,family);assert.equal(e.repair,family);}
 for(const e of exercises.filter(e=>e.stage==='review')){
  const alternates=exercises.filter(a=>a.lesson===e.lesson&&a.family===e.family&&a.id!==e.id&&a.prompt!==e.prompt&&['practice','review'].includes(a.stage));
  assert.ok(alternates.length,e.id);
 }
});
test('hypothesis questions and decision supplements are self-contained',()=>{
 const bank=topics.find(t=>t.lesson.slug==='m1-hypothesis-thinking');
 for(const e of bank.exercises.filter(e=>e.family.startsWith('simulation-'))){
  assert.match(e.prompt,/\\frac12/);assert.match(e.prompt,/互いに独立/);assert.match(e.prompt,/\$10\$/);
 }
 for(const s of bank.lesson.supplements.filter(s=>s.id.startsWith('simulation-'))){assert.match(s.text,/互いに独立/);assert.match(s.text,/\\frac12/);}
});
test('figures and tables match the exact data, axes and example positions',()=>{
 const anchors=Object.entries(figures).flatMap(([slug,list])=>list.flatMap((f,i)=>f?[slug+"/"+i]:[]));
 assert.deepEqual(anchors.sort(),[
   "m1-hypothesis-thinking/0"
 ].sort());
 for(const [slug,list]of Object.entries(figures))list.forEach((f,i)=>{
  if(!f)return;assert.ok(lessons.find(l=>l.slug===slug)?.examples[i]);
  assert.ok(f.xRange[0]<f.xRange[1]&&f.yMax>0);
  for(const b of f.bars??[]){assert.ok(b.lo>=f.xRange[0]&&b.hi<=f.xRange[1]);assert.ok(b.value>=0&&b.value<=f.yMax);}
  for(const[x,y]of f.points??[]){assert.ok(x>=f.xRange[0]&&x<=f.xRange[1]);assert.ok(y>=0&&y<=f.yMax);}
 });
 const drawings=slug=>topics.find(t=>t.lesson.slug===slug).lesson.examples.flatMap(e=>e.steps.flatMap(s=>s.drawing?[s.drawing.task.mode]:[]));
 assert.deepEqual(drawings("m1-boxplot"),["halves","span"]);
 assert.deepEqual(drawings("m1-distribution-comparison"),["compare","retain"]);
 assert.deepEqual(quartiles([1,3,5,6,8,9,11,14]),[1,4,7,10,14]);
 const before=[1,2,3,4,5,8,9],after=[1,2,3,4,7,8,9];
 assert.deepEqual(quartiles(before),quartiles(after));
 assert.equal(after.reduce((a,b)=>a+b)-before.reduce((a,b)=>a+b),2);
 assert.equal(figures['m1-hypothesis-thinking'][0].bars.filter(b=>b.highlight).reduce((a,b)=>a+b.value,0),110);
 for(const ts of Object.values(tables))for(const table of ts)for(const row of table.rows)assert.equal(row.length,table.headers.length);
});
test('example guidance, repair checks and variance method choice preserve their actual task',()=>{
 const distributions=topics.find(t=>t.lesson.slug==='m1-distribution-comparison');
 const example=distributions.lesson.examples.find(e=>e.id==='boxplot-limits');
 const guided=distributions.exercises.find(e=>e.id===example.guidedIds[0]);
 assert.equal(guided.family,'boxplot-limits');
 const repair=distributions.lesson.supplements.find(s=>s.id==='boxplot-limits');
 assert.match(repair.check,/分布に山/);assert.doesNotMatch(repair.check,/人数/);
 const methods=topics.find(t=>t.lesson.slug==='m1-variance-calculation').exercises.filter(e=>e.family==='variance-method-choice');
 assert.equal(methods.length,4);
 assert.ok(methods.every(q=>/理由/.test(q.prompt)&&/他の|別解/.test(q.answer+q.steps[0].text)));
 const c=coverage.find(c=>c.lesson==='m1-variance-calculation'&&c.family==='variance-method-choice');
 assert.equal(c.sourceIds.length,4);
});

test('the paired observations determine the trend, the nonzero product and the counterexample',()=>{
 const shown=slug=>lessons.find(l=>l.slug===slug).examples.flatMap(e=>e.steps.flatMap(s=>s.drawing?[s.drawing.task]:[]));
 const [plot,trend]=shown("m1-scatterplot");
 assert.deepEqual(plot.pairs,trend.pairs);
 assert.ok(trend.pairs[0][1]>trend.pairs[1][1]);
 assert.ok(correlationParts(trend.pairs).xy>0);
 const [product,magnitude,curve]=shown("m1-correlation-coefficient");
 assert.deepEqual(product.pairs.map(([x,y])=>(x-2)*(y-2)),[1,0,0]);
 assert.deepEqual(magnitude.coefficients,[-.9,.4]);
 assert.ok(Math.abs(magnitude.coefficients[0])>Math.abs(magnitude.coefficients[1]));
 const {xx,yy,xy}=correlationParts(curve.pairs);
 assert.ok(xx>0&&yy>0&&xy===0);
 assert.ok(curve.pairs.every(([x,y])=>x*x===y));
});
test('sorting just one column preserves both marginal distributions, but changes r',async()=>{
 const {exchangeRows,pairedRecords}=await loadDecisions('../lib/paired-records');
 const lesson=lessons.find(l=>l.slug==='m1-correlation-coefficient');
 assert.deepEqual(lesson.examples[0].steps[0].drawing.task.pairs,pairedRecords);
 const example=lesson.examples[0];
 for(const [x,y] of pairedRecords)assert.ok(example.prompt.includes(`(${x},${y})`));
 const {lessonPath}=await loadDecisions('../lib/lesson-layout');
 const path=lessonPath(lesson,exercises.filter(e=>e.lesson===lesson.slug),true);
 const ids=path.tasks.map(t=>t.id);
 const n=ids.indexOf('example-0');
 assert.deepEqual(ids.slice(n,n+4),['example-0','operation','guided-0','example-1']);
 assert.equal(ids.filter(id=>id==='operation').length,1);
 assert.equal(lesson.operationAt.example,example.id);
 for(const t of [0,1,2]){
  const records=exchangeRows(t).map(({row,y})=>[row,y]).sort((a,b)=>a[0]-b[0]);
  assert.deepEqual(records,t===1?[[1,1],[2,2],[3,3]]:pairedRecords);
  const {n,sx,sy,xx,yy,xy}=correlationParts(records);
  assert.deepEqual([sx/n,sy/n,xx/(n*n),yy/(n*n)],[2,2,2,2]);
  assert.equal(xy/Math.sqrt(xx*yy),t===1?1:0.5);
 }
 for(let i=0;i<=200;i++){
  const t=i/100;
  const [a,b,c]=exchangeRows(t);
  assert.equal(a.row,1);
  assert.ok(Math.hypot(c.offset-b.offset,(c.row-b.row)*37)>24);
  assert.ok(Math.abs(exchangeRows(2-t)[1].row-b.row)<1e-10);
 }
});

test('a fairer comparison changes who studies together, keeping the participants and the two sizes',async()=>{
 const {balanceExperience}=await import(moduleURL(new URL('../app/lib/paired-records.ts',import.meta.url)));
 const lesson=lessons.find(l=>l.slug==='m1-correlation-causality');
 const {lessonPath}=await loadDecisions('../lib/lesson-layout');
 const ids=lessonPath(lesson,exercises.filter(e=>e.lesson===lesson.slug),true).tasks.map(t=>t.id);
 const n=ids.indexOf('example-1');
 assert.deepEqual(ids.slice(n,n+3),['example-1','operation','guided-1']);
 for(let frame=0;frame<=200;frame++){
  const assignment=balanceExperience(frame/200);
  assert.deepEqual(assignment.map(p=>p.experienced),[true,true,false,false,true,true,false,false]);
  for(const [i,p] of assignment.entries())for(const other of assignment.slice(i+1)){
   assert.ok(Math.abs(other.x-p.x)>63||Math.abs(other.y-p.y)>27);
  }
  if(frame===0||frame===200){
   const groups=[true,false].map(left=>assignment.filter(p=>(p.x<160)===left));
   assert.deepEqual(groups.map(group=>group.length),[4,4]);
   assert.deepEqual(groups.map(group=>group.filter(p=>p.experienced).length),frame?[2,2]:[4,0]);
  }
 }
});
