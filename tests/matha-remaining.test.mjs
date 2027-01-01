import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadContent as get} from '../scripts/content-module.mjs';
import katex from 'katex';
const g=await get('matha-chapter3'),s=await get('matha-chapter4'),i=await get('matha-chapter5'),p=await get('matha-chapter2');
const banks=[...p.mathAProbabilityTopics,...g.mathAGeometryTopics,...s.mathASpaceTopics,...i.mathAIntegerTopics];
const lessons=[...p.mathAChapter2Lessons,...g.mathAChapter3Lessons,...s.mathAChapter4Lessons,...i.mathAChapter5Lessons];
const exercises=[...p.mathAChapter2Exercises,...g.mathAChapter3Exercises,...s.mathAChapter4Exercises,...i.mathAChapter5Exercises];
const strings=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(strings):x&&typeof x==='object'?Object.values(x).flatMap(strings):[];

test('distinguish adjacent angles, opposite angles and the perpendicular boundary',()=>{
 const group=id=>exercises.filter(q=>q.family===id);
 const pairs=group("crossing-angles").filter(q=>q.prompt.includes("判定できますか"));
 assert.equal(pairs.length,3);
 for(const q of pairs){
  const [a,b]=q.prompt.match(/\d+/g).map(Number);
  assert.ok(a===b||a+b===180);
  assert.ok(q.answer.includes(a===b?(a===90?"位置は決まりません":"対頂角です"):"隣り合います"),q.id);
 }
 const checks=group("cyclic-judgment");
 assert.ok(checks.some(q=>q.prompt.includes("angle B")));
 for(const q of checks){
  const [a,b]=q.prompt.match(/\d+/g).map(Number);
  if(q.prompt.includes("angle B")){
   assert.equal(a+b,180);assert.notEqual(a+a,180);
   assert.ok(q.answer.includes("平行四辺形")&&q.answer.includes(`=${a+a}^`),q.id);
  }else assert.ok(q.answer.includes(a+b===180?"逆から円に内接します":"内接しません"),q.id);
 }
});
test('use the endpoints to locate every maximum and the shared vertex of a pair of sides',()=>{
 const sizes=new Set();
 for(const q of exercises.filter(q=>q.family==="opposite-angle")){
  const sides=q.prompt.match(/\d+/g).map(Number);
  const max=Math.max(...sides);
  assert.ok(2*max<sides.reduce((a,b)=>a+b),q.id);
  const names=["C","A","B"].filter((_,i)=>sides[i]===max);
  sizes.add(names.length);
  assert.deepEqual([...q.answer.matchAll(/\\angle ([ABC])/g)].map(m=>m[1]),names,q.id);
 }
 assert.equal(sizes.size,3);
 const hinges=exercises.filter(q=>q.family==="congruence-condition"&&q.prompt.includes("どの角どうし"));
 assert.equal(hinges.length,6);
 assert.equal(new Set(hinges.map(q=>q.answer.split("なので、").at(-1))).size,hinges.length);
 for(const q of hinges){
  const [,a,b,c,d]=q.prompt.match(/([ABC]{2})=([PQR]{2})=\d+,([ABC]{2})=([PQR]{2})=/);
  const common=(x,y)=>[...x].find(t=>y.includes(t));
  assert.ok(q.answer.includes(`\\angle ${common(a,c)}=\\angle ${common(b,d)}`),q.id);
 }
});
test('compare tangent segments for one and two exterior points and recover a share from the total',()=>{
 const cases=new Set();
 for(const q of exercises.filter(q=>q.family==="equal-tangents")){
  const [a,b]=q.prompt.match(/\d+/g).map(Number);
  if(q.prompt.includes("OQ=")){
   cases.add("different");
   assert.ok(q.answer.includes(a>b?"$PT$ の方":"$QU$ の方"),q.id);
  }else if(q.prompt.includes("PT+PU")){
   cases.add("sum");
   assert.ok(q.answer.includes(`PU=${a}\\div 2=${a/2}`),q.id);
  }else{
   cases.add("same");
   assert.ok(q.answer.includes(`PU=PT=${a}`),q.id);
  }
 }
 assert.equal(cases.size,3);
 for(const q of exercises.filter(q=>q.family==="ratio-prep")){
  const [n,a,b]=q.prompt.match(/\d+/g).map(Number);
  const unit=n/(a+b);
  assert.equal(q.steps.length,1,q.id);
  for(const k of [a,b])assert.ok(q.answer.includes(`$${k}$ 個分は $${k*unit}$`),q.id);
 }
});
test('give two sets of values satisfying the same conditions when a ratio or angle is undetermined',()=>{
 const ratios=exercises.filter(q=>q.family==="part-whole"&&q.prompt.includes("二通り"));
 assert.equal(ratios.length,3);
 for(const q of ratios){
  const [,n,a,b]=q.prompt.match(/AC=(\d+).*AE=(\d+).*AE=(\d+)/).map(Number);
  assert.ok(0<a&&a<b&&b<n,q.id);
  const results=[...q.answer.matchAll(/AE:EC=(\d+):(\d+)/g)];
  assert.equal(results.length,2);
  for(const [i,x] of [a,b].entries())assert.equal(results[i][1]*(n-x),results[i][2]*x,q.id);
  assert.match(q.answer,/決まりません/);
 }
 for(const q of exercises.filter(q=>q.family==="parallel-condition"&&q.prompt.includes("一例"))){
  const a=+q.prompt.match(/\d+/)[0];
  const [x,y]=q.answer.match(/\d+/g).map(Number);
  assert.ok(x===a&&y!==a&&y>0&&y<180,q.id);
 }
});
test('the longest-side example places the three given lengths on the corresponding sides',async()=>{
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {sideShape}=await loadDisplay('TriangleSides');
 const {mathAGeometryCorrespondence}=await get('matha-geometry-correspondence');
 const steps=mathAGeometryCorrespondence['ma-triangle-sides-angles'].steps;
 assert.match(steps.at(-2).text,/AB=3,BC=4,CA=5/);
 assert.ok(steps.at(-1).text.includes(String.raw`最大の角は $\angle B$`));
 assert.deepEqual(steps.at(-1).formulas,['AB<BC<CA',String.raw`\angle C<\angle A<\angle B`]);
 const example=lessons.find(l=>l.slug==="ma-triangle-sides-angles").examples[1];
 assert.match(example.prompt,/AB=9,AC=15,BC=16/);
 assert.equal(example.steps[0].drawing.task.mode,'opposite');
 assert.ok(example.steps[0].text.includes(String.raw`最大は $\angle A$`));
 const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b);
 for(const outside of [false,true]){
   const {A,B,C,X}=sideShape(outside),unit=distance(B,C)/16;
   for(const [p,q,len] of [[A,B,9],[A,C,15],[B,X,outside?24:6],[C,X,outside?40:10]]){
     assert.ok(Math.abs(distance(p,q)/unit-len)<1e-9);
   }
   assert.equal(X[1],B[1]);
   assert.equal(X[0]<B[0],outside);
   const cos=([x,y])=>((x-A[0])*(X[0]-A[0])+(y-A[1])*(X[1]-A[1]))/(distance(A,[x,y])*distance(A,X));
   assert.ok(Math.abs(cos(B)-(outside?-1:1)*cos(C))<1e-9);
 }
});

test('internal division diagram uses the proof points and preserves the required ratios',async()=>{
 const {spaceFigure}=await get('../../tests/fixtures/space-figures');
 const figure=spaceFigure('ma-construction-division',1),{A,B,C,D,P}=figure.points;
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 assert.equal(distance(A,D)/distance(A,C),2/5);
 assert.equal(distance(A,P)/distance(A,B),2/5);
 assert.ok(Math.abs(distance(A,P)/distance(P,B)-2/3)<1e-12);
 assert.ok(Math.abs((P[0]-D[0])*(B[1]-C[1])-(P[1]-D[1])*(B[0]-C[0]))<1e-12);
 assert.ok(figure.dashed.some(([a,b])=>a==='D'&&b==='P'));
 for(const index of [0,1]){
  const drawing=spaceFigure('ma-construction-division',index);
  const labeled=Object.entries(drawing.points).filter(([name])=>drawing.labels?.[name]!=='');
  assert.equal(new Set(labeled.map(([,point])=>point.join(','))).size,labeled.length,'distinct names must not overlap at the same point');
 }
});
test('math A chapters 2–5 preserve all planned pages and every review decision',t=>{
 assert.deepEqual([p.mathAProbabilityTopics.length,g.mathAGeometryTopics.length,s.mathASpaceTopics.length,i.mathAIntegerTopics.length],[15,18,9,14]);
 for(const chapter of new Set(lessons.map(l=>l.chapter))){
  const ls=lessons.filter(l=>l.chapter===chapter),qs=exercises.filter(e=>ls.some(l=>l.slug===e.lesson));
  t.diagnostic(JSON.stringify({chapter,lessons:ls.length,examples:ls.reduce((n,l)=>n+l.examples.length,0),questions:qs.length,supplements:ls.reduce((n,l)=>n+l.supplements.length,0)}));
 }
 assert.equal(new Set(exercises.map(e=>e.id)).size,exercises.length);
 for(const l of lessons){
  const qs=exercises.filter(e=>e.lesson===l.slug);
  assert.ok(qs.filter(e=>e.stage==='practice').length>=6,l.slug);
  assert.equal(qs.filter(e=>e.stage==='ready').length,2,l.slug);
  for(const example of l.examples)assert.ok(example.guidedIds.every(id=>qs.some(e=>e.id===id&&e.stage==='guided')),l.slug);
  for(const e of qs){
   assert.ok(e.hints[0].length>5,e.id);
   assert.ok(e.steps.length>0,e.id);
   if(e.steps.length===1){
    const text=e.steps[0].text;
    assert.ok(e.answerInSteps&&text.length>12,e.id);
    // A self-contained calculation can give a short answer in context.
    // Check every listed plane/axis and the explicit negative case too.
    if(e.answer==="どれにも属しません。")assert.match(text,/どの座標(?:軸|平面)にも属しません/,e.id);
    // For counted solids, read each result from the equality before its unit.
    else if(/(?:prism|pyramid)-count$/.test(e.family)){
     const result=[...text.matchAll(/=(\d+)\$ (個|本|枚)/g)].map(v=>v[1]);
     assert.deepEqual(result,e.answer.split("。")[0].match(/\d+/g),e.id);
    }else if(e.family.endsWith("euler-count"))assert.ok(text.endsWith("="+e.answer.slice(1,-1)+"です。"),e.id);
    else if(e.family.endsWith("given-remainder-square"))assert.ok(text.includes(e.answer.split("。")[0]),e.id);
    else for(const answer of e.answer.replace(/。$/,"").split("、"))assert.ok(text.includes(answer),e.id+" "+answer);
   }
   assert.ok(l.supplements.some(h=>h.id===e.repair),e.id);
   assert.ok(qs.some(v=>v.id!==e.id&&v.family===e.family&&v.prompt!==e.prompt&&['practice','review'].includes(v.stage)),e.id);
  }
 }
 for(const b of banks){
  const check=lessons.find(l=>l.chapter===b.lesson.chapter&&l.practiceGroups);
  for(const sk of b.skills)assert.ok(exercises.some(e=>e.lesson===check.slug&&e.stage==='practice'&&e.family===b.lesson.slug+'-'+sk.id),b.lesson.slug+sk.id);
 }
});
test('all new formulas and captions are strict and preserve literal TeX commands',async()=>{
 const space=await get('../../tests/fixtures/space-figures');
 const diagrams=banks.flatMap(b=>b.lesson.examples.flatMap((_,j)=>[space.spaceFigure(b.lesson.slug,j)]).filter(Boolean));
 for(const text of strings({lessons,exercises,diagrams})){
  assert.ok([...text].every(c=>c.charCodeAt(0)>=32||c==='\n'||c==='\r'),'lost command '+text);
  assert.equal((text.match(/\$/g)||[]).length%2,0,text);
  for(const [,tex] of text.matchAll(/\$([^$]+)\$/g)){
   assert.doesNotMatch(tex,/\\\\[a-zA-Z]|\\binom|[0-9]\/[0-9]/);
   katex.renderToString(tex,{throwOnError:true,strict:'error'});
  }
 }
});
test('integer diagrams come from the actual worked step, with typeset quantities and a reading alternative',async()=>{
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {createElement}=await import('react');
 const {renderToStaticMarkup}=await import('react-dom/server');
 const {picture}=await loadDisplay('StepPicture');
 const {StillIllustrations}=await loadDisplay('DiagramLayout');
 const {illustratedStep}=await get('../lib/example-diagram-order');
 const diagrams=new Set();
 for(const lesson of i.mathAChapter5Lessons)for(const [index,example] of lesson.examples.entries()){
  assert.equal(illustratedStep(lesson.slug,index),undefined);
  for(const {drawing} of example.steps){
   if(!drawing)continue;
   const svg=renderToStaticMarkup(createElement(StillIllustrations.Provider,{value:true},picture(drawing,'integer')));
   assert.match(svg,/<svg [^>]*aria-label="[^"]+"/,lesson.slug);
   assert.match(svg,/<math /,lesson.slug);
   assert.doesNotMatch(svg,/math-error|katex-error/);
   diagrams.add(drawing.kind);
  }
 }
 for(const kind of ['euclidean-cut','coordinate-planes','integer-activity'])assert.ok(diagrams.has(kind),kind);
});
test('geometry answers retain feasible triangles, inner/outer ratios and positive lengths',async()=>{
 const {geoAudit}=await get('matha-geometry-questions');
 for(const {q,kind,args:a} of geoAudit){
  let v;
  switch(kind){
   case 'angle':assert.ok(a[0]>0&&a[1]>0&&a[0]+a[1]<180);v=180-a[0]-a[1];break;
   case 'similar':v=a[2]/a[0]*a[1];break;
   case 'parallel':v=a[0]/(a[0]+a[1])*a[2];break;
   case 'area':v=(a[0]/a[1])**(a[2]?2:1);break;
   case 'exists':v=+(a[0]+a[1]>a[2]&&a[0]+a[2]>a[1]&&a[1]+a[2]>a[0]);break;
   case 'bisector':assert.ok(a[0]+a[1]>a[2]&&a[0]+a[2]>a[1]&&a[1]+a[2]>a[0]);if(a[3])assert.ok(a[1]>a[0]);v=a[0]/a[1];break;
   case 'cevian':v=1/(a[0]/a[1]*a[2]/a[3]);if(a[4])assert.ok(v>1);break;
   case 'tangent':assert.ok(a[0]>a[1]);v=Math.sqrt((a[0]-a[1])*(a[0]+a[1]));break;
   case 'power':{const product=a[0]*(a[3]?a[0]+a[1]:a[1]);v=a[4]?Math.sqrt(product):product/a[2];if(a[3]&&!a[4])assert.ok(v>a[2]);break;}
   case 'common':{const leg=a[3]?a[0]+a[1]:a[0]-a[1];v=Math.sqrt(a[2]*a[2]-leg*leg);assert.ok(v>0);break;}
   default:throw Error(kind);
  }
  assert.ok(Math.abs(q.value-v)<1e-9,kind+JSON.stringify(a));
 }
});
test('the intercepted arcs, opposite vertices and the failed cyclicity test have the stated angles',async()=>{
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {angleShape}=await loadDisplay('AngleArcs');
 const len=([x,y],[u,v])=>Math.hypot(x-u,y-v);
 const deg=(P,Q,R)=>Math.acos((len(P,Q)**2+len(Q,R)**2-len(P,R)**2)/(2*len(P,Q)*len(Q,R)))*180/Math.PI;
 const ex=lessons.filter(l=>['ma-inscribed-angle','ma-cyclic-quadrilateral'].includes(l.slug)).flatMap(l=>l.examples);
 assert.equal(ex.length,4);
 for(const [i,[mode,upper,lower]] of [['center',62,124],['opposite',62,118],['cyclic',68,112],['test',68,86]].entries()){
  const {O,L,R,U,V,r}=angleShape(mode);
  assert.equal(ex[i].steps[0].drawing.task.mode,mode);
  for(const P of [U,L,R])assert.ok(Math.abs(len(P,O)-r)<1e-8);
  assert.ok(Math.abs(deg(L,U,R)-upper)<1e-8);
  assert.ok(Math.abs(deg(L,mode==='center'?O:V,R)-lower)<1e-8);
  assert.ok(U[1]<L[1]&&V[1]>L[1]);
  assert.ok(mode==='test'?len(V,O)>r:Math.abs(len(V,O)-r)<1e-8);
  assert.ok(ex[i].prompt.includes((i?upper:lower)+'^\\circ'));
  assert.ok(ex[i].steps.at(-1).text.includes((i?i===3?upper+lower:lower:upper)+'^\\circ'));
 }
});
test('the two tangents, both angles on the chord and their supplement match their given sides',async()=>{
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {tangentShape,chordShape}=await loadDisplay('TangentContact');
 const len=([x,y],[u,v])=>Math.hypot(x-u,y-v);
 const deg=(P,Q,R)=>Math.acos((len(P,Q)**2+len(Q,R)**2-len(P,R)**2)/(2*len(P,Q)*len(Q,R)))*180/Math.PI;
 const ex=lessons.filter(l=>['ma-circle-tangent','ma-tangent-chord'].includes(l.slug)).flatMap(l=>l.examples);
 assert.deepEqual(ex.map(e=>e.steps[0].drawing.task.mode),['leg','reflect','chord','straight']);
 assert.match(ex[0].prompt,/OP=15.*OT=12/);
 assert.match(ex[0].steps[0].text,/15\^2-12\^2\}=9/);
 assert.match(ex[1].prompt,/PT=12/);
 assert.match(ex[1].steps[0].text,/PU=PT=12/);
 const check=(v,n)=>assert.ok(Math.abs(v-n)<1e-9);
 for(const fold of [false,true]){
  const {O,P,T,U,r}=tangentShape(fold);
  for(const H of [T,U]){
   check(len(O,H),r);
   check(deg(O,H,P),90);
   check(15*len(P,H)/len(O,P),fold?12:9);
  }
  check(T[1]+U[1],2*O[1]);
 }
 const {O,r,A,B,C,S,T}=chordShape();
 for(const p of [A,B,C])check(len(p,O),r);
 check(deg(O,A,T),90);
 check(deg(T,A,B),64);
 check(deg(A,C,B),64);
 check(deg(S,A,B),116);
 const side=P=>(B[0]-A[0])*(P[1]-A[1])-(B[1]-A[1])*(P[0]-A[0]);
 assert.ok(side(T)*side(C)<0&&side(S)*side(C)>0);
 assert.ok(ex[2].prompt.includes("反対側")&&ex[3].prompt.includes("この順"));
 assert.ok(ex[2].steps[0].text.includes("64^")&&ex[3].steps[0].text.includes("116^"));
});
test('a secant sweeps into the tangent without changing the product of the two distances',async()=>{
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {crossingChords,outsideSecant}=await loadDisplay('PowerOfPoint');
 const len=([x,y],[u,v])=>Math.hypot(x-u,y-v);
 const close=(v,n)=>assert.ok(Math.abs(v-n)<1e-8);
 const ex=lessons.find(l=>l.slug==='ma-power-of-point').examples;
 assert.deepEqual(ex.map(e=>e.steps[0].drawing.task.mode),['inside','outside','tangent']);
 assert.match(ex[0].prompt,/PA=6,PB=10,PC=5/);
 assert.match(ex[0].steps[0].text,/PD=12/);
 assert.match(ex[1].prompt,/PA=4,AB=6,PC=5/);
 assert.match(ex[1].steps[0].text,/PD=8/);
 assert.match(ex[2].prompt,/PA=4,AB=6/);
 assert.match(ex[2].steps[0].text,/2\\sqrt\{10\}/);
 for(let i=-2;i<=100;i++){
  const {O,r,P,A,B,C,D,s}=i===-2?crossingChords():outsideSecant(i>=0,i/100);
  for(const M of [A,B,C,D])close(len(M,O),r);
  const d=[A,B,C,D].map(M=>len(P,M)/s);
  const [a,b,c,k]=d;
  close(a*b,c*k);
  if(i<0){
   const basis=i===-2?[6,10,5,12]:[4,10,5,8];
   d.forEach((v,j)=>close(v,basis[j]));
   close(len(A,B)/s,i===-2?a+b:b-a);
   close(len(C,D)/s,i===-2?c+k:k-c);
  }else if(i<100)assert.ok(c<k);
  else{
   close(c,k);close(c,2*Math.sqrt(10));
   close(len(P,O)**2,len(P,C)**2+r**2);
  }
 }
});
test('one shared point splits into two and translating the common tangent exposes the sum or difference',async()=>{
 const {loadDisplay}=await import('../scripts/test-display-module.mjs');
 const {twoCircles,translatedTangent}=await loadDisplay('TwoCircles');
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
 const close=(v,n)=>assert.ok(Math.abs(v-n)<1e-8);
 const ex=lessons.filter(l=>['ma-two-circles','ma-common-tangents'].includes(l.slug)).flatMap(l=>l.examples);
 assert.deepEqual(ex.map(e=>e.steps[0].drawing.task.mode),['touch','cross','same','opposite']);
 assert.match(ex[0].prompt,/5,3.*OP=2/);
 assert.match(ex[1].prompt,/5,3.*OP=6/);
 for(const inner of [false,true])for(let i=0;i<=100;i++){
  const p=i/100;
  const z=twoCircles(inner,p);
  for(const M of [z.A,z.B]){
   close(distance(z.O,M)/z.s,5);close(distance(z.P,M)/z.s,3);
  }
  close(distance(z.O,z.P)/z.s,inner?6-4*p:2+4*p);
  assert.equal(distance(z.A,z.B)<1e-8,inner?p===1:p===0);
  const {O,P,T,U,H,V,W,s}=translatedTangent(inner,p);
  close(distance(O,P)/s,10);close(distance(O,T)/s,5);close(distance(P,U)/s,3);
  for(const vector of [sub(T,O),sub(U,P)])close(dot(vector,sub(U,T)),0);
  close(distance(T,U)/s,inner?6:4*Math.sqrt(6));
  close(distance(O,H)/s,inner?8:2);
  close(distance(sub(V,W),sub(T,U)),0);close(distance(sub(T,V),sub(U,W)),0);
  close(distance(W,P)/s,(1-p)*3);close(distance(H,V)/s,(1-p)*3);
 }
});
test('integer arithmetic agrees with independent enumeration and modular checks',async()=>{
 const {integerAudit}=await get('matha-integer-questions');
 const gcd=(a,b)=>{while(b){const t=a%b;a=b;b=t;}return a;};
 for(const {q,kind,args:a} of integerAudit){
  let v;
  switch(kind){
   case 'divisors':case 'factor-count':v=Array.from({length:a[0]},(_,j)=>j+1).filter(d=>a[0]%d===0).length;break;
   case 'prime':v=+(a[0]>1&&!Array.from({length:a[0]-2},(_,j)=>j+2).some(d=>a[0]%d===0));break;
   case 'square-factor':v=1;while(!Number.isInteger(Math.sqrt(a[0]*v)))v++;break;
   case 'gcd':v=a[2]?a[0]*a[1]/gcd(a[0],a[1]):gcd(a[0],a[1]);break;
   case 'division':v=((a[0]%a[1])+a[1])%a[1];break;
   case 'digit-rule':v=+(a[0]%a[1]===0);break;
   case 'euclid':v=gcd(...a);break;
   case 'solutions':{const [aa,b,c,x0,y0,A,B]=a;assert.equal(aa*x0+b*y0,c);assert.equal(aa*B-b*A,0);for(let x=-20;x<=20;x++)for(let y=-20;y<=20;y++)if(aa*x+b*y===c){assert.ok(Number.isInteger((x-x0)/B));assert.equal(y,y0-A*(x-x0)/B);}continue;}
   case 'count-solutions':{const [aa,b,c,positive]=a;v=0;for(let x=positive;x<=c;x++)for(let y=positive;y<=c;y++)if(aa*x+b*y===c)v++;break;}
   case 'decimal':{let d=a[1]/gcd(...a);while(d%2===0)d/=2;while(d%5===0)d/=5;v=+(d===1);break;}
   case 'binary-encode':case 'binary-decode':v=parseInt(a[0].toString(2),2);break;
   case 'binary-add':v=a[0]+a[1];break;
   case 'tiling':v=a[0]*a[1]/gcd(...a)**2;break;
   default:throw Error(kind);
  }
  assert.equal(q.value,v,kind+JSON.stringify(a));
 }
});
test('include the square root itself when a chapter question asks for primality',()=>{
 const q=exercises.find(t=>t.id==="ma-integers-check-ma-divisors-primes-prime-judgment-1-v1");
 assert.match(q.prompt,/^\$49\$/);
 assert.ok(q.steps[0].text.includes(String.raw`49=7\times7`));
 const review=exercises.find(t=>t.id==="ma-integers-check-ma-divisors-primes-prime-judgment-7-v1");
 assert.match(review.prompt,/^\$53\$/);
 assert.match(review.answer,/2,3,5,7.*素数です/);
 for(const item of [q,review])assert.ok(!exercises.some(t=>t.lesson!==item.lesson&&t.prompt===item.prompt));
});
test('check divisibility against actual witnesses, including negative and zero coordinates',()=>{
 const common=(a,b)=>b?common(b,a%b):a;
 for(const chapter of [false,true]){
  const answers=new Set();
  const cases=exercises.filter(q=>q.family.endsWith("no-integer-solutions")&&(q.lesson==="ma-integers-check")===chapter);
  for(const q of cases){
   const [a,b,c]=q.prompt.match(/\d+/g).map(Number);
   const possible=c%common(a,b)===0;
   answers.add(possible);
   assert.equal(q.steps.length,1);
   assert.doesNotMatch(q.steps[0].title,/解なし/);
   if(!possible){
    assert.ok(q.answer.includes(`$${common(a,b)}$ の倍数ではない`),q.id);
    assert.match(q.answer,/整数解はありません/);
   }else{
    const [,x,y]=q.answer.match(/\(x,y\)=\((-?\d+),(-?\d+)\)/);
    assert.equal(a*Number(x)+b*Number(y),c,q.id);
   }
  }
  assert.equal(answers.size,2);
 }
});
test('distinguish an example from exclusion of every possible remainder',async()=>{
 const {reviewAlternateFor}=await get("../lib/progress");
 for(const prefix of ["","ma-integers-check-"]){
  const id=prefix+"ma-remainder-classification-all-square-remainders-";
  const one=exercises.find(q=>q.id===id+"3-v1"),other=reviewAlternateFor(one.id);
  assert.equal(other.id,id+"4-v1");
  assert.match(one.answer,/1\^2\+3\^2=10/);
  const possible=new Set(Array.from({length:16},(_,i)=>(Math.floor(i/4)**2+(i%4)**2)%4));
  assert.deepEqual([...possible].sort(),[0,1,2]);
  assert.equal(other.steps.length,2);
  assert.match(other.steps[1].text,/余りが \$3\$ になることはありません/);
 }
});
test('chapter checks retain negative remainder, zero choices, nonexistence and geometry conditions',()=>{
 const practiced=exercises.filter(e=>e.stage==='practice'&&lessons.find(l=>l.slug===e.lesson)?.practiceGroups);
 for(const fragment of ['negative-remainder','no-integer-solutions','positive-solutions','nonnegative-solutions','coordinate-plane','converse-ceva','converse-menelaus','external-bisector','external-power','line-plane','construct-tangent-from']){
  assert.ok(practiced.some(e=>e.family.endsWith('-'+fragment)),fragment);
 }
 assert.ok(practiced.some(e=>e.prompt.includes('$(0,0,0)$')));
});
test('mixed practice alternates decisions and repairs include changed conditions',()=>{
 for(const bank of banks){
  const qs=bank.exercises.filter(e=>e.stage==='practice');
  assert.notEqual(qs[0].family,qs[1].family,bank.lesson.slug);
 }
 for(const [slug,family,needed] of [
  ['ma-independent-trials','dependence',['戻しません','独立ではありません',String.raw`\frac{1}{2}`,String.raw`\frac{3}{4}`]],
  ['ma-parallel-ratios','part-whole',['平行であるかは分かりません','決められません']],
  ['ma-divisors-primes','prime-judgment',['$1$ は素数ですか','素数ではありません','正の約数が一つ']],
  ['ma-divisors-primes','prime-judgment',['$21$ は素数ですか',String.raw`21=3\times7`,'素数ではありません']],
  ['ma-linear-diophantine','all-integer-solutions',['au+bv=1','互いに素']],
  ['ma-coordinates-space','coordinate-axis',['$(0,0,0)$','$x=y=z=0$','$x$ 軸、$y$ 軸、$z$ 軸のすべて']]]){
  const help=lessons.find(l=>l.slug===slug).supplements.find(s=>s.id===family);
  const passages=[help.text,...(help.additionalExamples??[]).map(example=>example.text)];
  assert.ok(passages.some(text=>needed.every(part=>text.includes(part))),slug+' must retain the changed condition and its conclusion in the same example');
 }
});
test('subject descriptions and browser metadata describe the completed subjects',()=>{
 const home=readFileSync(new URL('../app/components/Home.tsx',import.meta.url),'utf8');
 assert.ok(home.includes('数と式、集合と命題、二次関数、図形と計量、データの分析'));
 assert.ok(home.includes('場合の数と確率、図形の性質と作図、整数と数学の活用'));
 assert.ok(!home.includes('数と式・平方根・不等式の基礎'));
 for(const route of ['math-one','math-two','math-three','math-a']){
  const source=readFileSync(new URL(`../app/${route}/page.tsx`,import.meta.url),'utf8');
  assert.ok(!source.includes('| MathCanvas'),'layout owns the title suffix');
 }
});

test('the triangular prism reference has the correct vertices, edges and faces',async()=>{
 const {spaceFigure}=await get('../../tests/fixtures/space-figures');
 const fig=spaceFigure('ma-polyhedron-counts',2);
 const vertices=Object.keys(fig.points),edges=[...fig.edges,...fig.dashed??[]];
 const uniqueEdges=new Set(edges.map(e=>[...e].sort().join('/')));
 assert.equal(vertices.length,6);
 assert.equal(uniqueEdges.size,9);
 assert.equal(2-vertices.length+uniqueEdges.size,5);
 assert.equal(edges.length,uniqueEdges.size);
 for(const edge of edges)assert.ok(edge.every(v=>vertices.includes(v)));
});
test("counting solids and squaring residues reach a justified answer in the working",()=>{
 const tasks=exercises.filter(q=>/(?:^|-)(?:prism-count|pyramid-count|euler-count|given-remainder-square)$/.test(q.family));
 assert.ok(tasks.length>=32);
 for(const q of tasks){
  const [a,b]=q.prompt.match(/\d+/g).map(Number);
  const proof=q.steps.map(s=>[s.text,s.tex].join(" ")).join(" ");
  assert.ok(q.steps.every(s=>s.title!=="答え"),q.id);
  if(q.family.endsWith("given-remainder-square")){
   const remainder=b*b%a;
   assert.ok(proof.includes(`余りは $${remainder}$`),q.id);
   assert.ok(proof.includes(`n=${a}k`)&&proof.includes(`n^2=${a}(`),q.id);
   if(b)assert.ok(proof.includes(`0\\leqq ${remainder}<${a}`),q.id);
   assert.ok(!proof.includes(`$${a}=${a}$`),q.id);
  }else if(q.family.endsWith("euler-count")){
   assert.ok(proof.includes("V-E+F=2")&&proof.includes(`=${a+b-2}$ 本`),q.id);
  }else{
   const prism=q.family.endsWith("prism-count");
   assert.ok(proof.includes(`=${prism?2*a:a+1}$ 個`),q.id);
   assert.ok(proof.includes(`=${prism?3*a:2*a}$ 本`),q.id);
   assert.ok(proof.includes(`=${prism?a+2:a+1}$ 枚`),q.id);
  }
 }
});
