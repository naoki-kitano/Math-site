import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent as get} from '../scripts/content-module.mjs';
import katex from 'katex';
const {mathCLessons:lessons,mathCExercises:exercises,mathCBanks:banks}=await get('mathc');
const {circleCutModel,ellipseModel,hyperbolaModel,moveModel,parabolaModel,rootLineModel,stretchModel}=await get("conic-constructions");
const {ellipseTraceModel,polarLocus,polarPointModel,traceModel}=await get("parametric-constructions");
const {mathCCorrespondence:scenes}=await get('mathc-correspondence');
// Inline math in prose is delimited. A step's display equation is already TeX.
const strings=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(strings):x&&typeof x==='object'?
 Object.entries(x).flatMap(([k,v])=>{
  const transfer=Array.isArray(x.parts)&&typeof x.source==='string'&&typeof x.target==='string';
  const math=k==='tex'||(transfer&&['source','template','target'].includes(k));
  return math&&typeof v==='string'?['$'+v+'$']:strings(v);
 }):[];
const qs=(slug,family)=>{const s=banks.find(b=>b.lesson.slug==='mc-'+slug).skills.find(s=>s.id===family);return [s.sample,...s.items];};
const ns=[3,1,2,4,5,6,7,8];
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const coordinates=text=>[...text.matchAll(/\((-?\d+),(-?\d+)(?:,(-?\d+))?\)/g)].map(p=>p.slice(1).filter(v=>v!=null).map(Number));
const byId=new Map(exercises.map(e=>[e.id,e]));
test('math C curriculum, stages, all alternates and chapter coverage',t=>{
 assert.equal(lessons.length,46);
 assert.equal(exercises.length,1457);
 t.diagnostic(JSON.stringify({totalPages:lessons.length,examples:lessons.reduce((n,l)=>n+l.examples.length,0),questions:exercises.length,ordinaryQuestions:banks.reduce((n,b)=>n+b.exercises.length,0),supplements:lessons.reduce((n,l)=>n+l.supplements.length,0)}));
 assert.equal(new Set(exercises.map(e=>e.id)).size,exercises.length);
 for(const chapter of new Set(lessons.map(l=>l.chapter))){
  const ls=lessons.filter(l=>l.chapter===chapter),es=exercises.filter(e=>ls.some(l=>l.slug===e.lesson));
  t.diagnostic(JSON.stringify({chapter,pages:ls.length,examples:ls.reduce((n,l)=>n+l.examples.length,0),questions:es.length}));
 }
 for(const l of lessons){
  assert.equal(l.subject,'数学C');const es=exercises.filter(e=>e.lesson===l.slug);
  assert.equal(es.filter(e=>e.stage==='ready').length,2,l.slug);
  assert.ok(es.filter(e=>e.stage==='practice').length>=6,l.slug);
  for(const ex of l.examples)assert.ok(ex.guidedIds.every(id=>es.some(e=>e.id===id&&e.stage==='guided')),l.slug);
  for(const e of es){
   assert.ok(e.hints[0]?.length>5,e.id);
   assert.ok(l.supplements.some(s=>s.id===e.repair),e.id);
   assert.ok(es.some(a=>a.id!==e.id&&a.family===e.family&&a.prompt!==e.prompt&&['practice','review'].includes(a.stage)),e.id);
  }
  for(const help of l.supplements)if(help.answerExerciseId){
   const guided=byId.get(help.answerExerciseId);
   assert.equal(guided?.prompt,help.check,l.slug+' '+help.id);
   assert.equal(guided.stage,'guided');
  }
  for(const p of l.prerequisites??[])assert.ok(lessons.some(x=>x.slug===p.slug),p.slug);
 }
 for(const b of banks){
  const check=lessons.find(l=>l.chapter===b.lesson.chapter&&l.practiceGroups);
  for(const s of b.skills){
   assert.equal(new Set([s.sample,...s.items].map(q=>q.prompt)).size,s.items.length+1,b.lesson.slug+s.id);
   for(const e of b.exercises.filter(e=>e.stage==='practice'&&e.family===s.id)){
    const c=byId.get(check.slug+'-'+e.id);
    assert.ok(c&&c.lesson===check.slug&&c.stage==='practice'&&c.family===b.lesson.slug+'-'+s.id,'check loses '+e.id);
    const opening=check.practiceGroups.some(g=>g.exerciseIds[0]===c.id);
    if(opening)assert.notEqual(c.prompt,e.prompt,c.id);
    else for(const field of ['prompt','answer','steps','hints','answerInSteps'])assert.deepEqual(c[field],e[field],c.id);
   }
  }
 }
});
test('math C all formulas and captions use strict TeX and preserve notation',()=>{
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
test('a multiple must work on both coordinates, including zero and negative entries',()=>{
 const signs=new Set();
 for(const q of qs('vector-scalar','scale')){
  const [[x,y]]=coordinates(q.prompt),[,,k]=q.prompt.match(/のとき、\$(\(?)(-?\d+)\)?\\vec/);
  assert.deepEqual(coordinates(q.answer),[[x*k,y*k]]);
  assert.ok(q.answer.includes(+k>0?'同じ':'反対'));
  assert.ok(q.answer.includes(`$${Math.abs(k)}$ 倍`));
  assert.ok(q.working.includes(`|${k}|=${Math.abs(k)}`));
  signs.add(Math.sign(k));
 }
 assert.equal(signs.size,2);
 const cases=new Set();
 for(const q of qs('vector-scalar','parallel')){
  const [[x,y],[u,v]]=coordinates(q.prompt);
  assert.ok(Math.hypot(x,y)>0&&Math.hypot(u,v)>0);
  const ok=x*v===y*u;
  assert.equal(q.answer.includes('平行です'),ok);
  const k=x===0?v/y:u/x;
  assert.ok(q.answer.includes(`(${k*x},${k*y})`));
  if(!ok){
   assert.ok(q.answer.includes(`${x===0?'横':'縦'}成分が $${x===0?k*x:k*y}\\ne${x===0?u:v}$`));
  }
  assert.equal(q.working.includes('平行です'),ok);
  cases.add(`${x===0}/${ok}`);
  if(ok&&x*u+y*v<0)cases.add('opposite');
 }
 assert.equal(cases.size,5);
 const parallel=qs('vector-scalar','parallel');
 assert.equal(new Set(parallel.map(q=>q.answer)).size,parallel.length);
});
test('a midpoint averages two endpoints, a centroid all three vertices',()=>{
 const value=s=>{
  if(/^-?\d+$/.test(s))return Number(s);
  const [,sign,n,d]=s.match(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/);
  return Number(sign+n)/Number(d);
 };
 for(const kind of ['midpoint','centroid']){
  const n=kind==='midpoint'?2:3;
  const results=new Set(),answers=new Set();
  for(const q of qs('vector-centroid',kind)){
   const points=coordinates(q.prompt);
   assert.equal(points.length,n);
   if(n===3){
    const [[x,y],[u,v],[a,b]]=points;
    assert.notEqual((u-x)*(b-y),(v-y)*(a-x),q.prompt);
   }
   const [,p,x,y]=q.answer.match(/\\overrightarrow\{O([MG])\}=\\left\(([^,]+),(.+?)\\right\)/);
   assert.equal(p,n===2?'M':'G');
   assert.ok(q.working.includes(`\\overrightarrow{O${p}}=\\frac1${n}`));
   assert.ok(q.working.includes(`=\\left(${x},${y}\\right)`));
   for(const [i,t] of [x,y].entries())near(n*value(t),points.reduce((s,z)=>s+z[i],0));
   results.add(value(y));
   answers.add(q.answer);
  }
  assert.equal(answers.size,qs('vector-centroid',kind).length);
  assert.ok(results.size>=4);
 }
});
test('both coefficients must be inferred, or two different pairs must work',()=>{
 const values=[new Set(),new Set()];
 for(const q of qs('vector-basis','independent')){
  const [[a,b],[c,d],[x,y]]=coordinates(q.prompt);
  assert.notEqual(a*d,b*c);
  const [,s,t]=q.answer.match(/s=(-?\d+),t=(-?\d+)/).map(Number);
  near(a*s+c*t,x);near(b*s+d*t,y);
  assert.ok(q.working.includes(`$s=${s}$`)&&q.working.includes(`$t=${t}$`));
  values[0].add(s);values[1].add(t);
 }
 for(const set of values)assert.ok(set.has(0)&&[...set].some(v=>v<0)&&set.size>=5);
 for(const q of qs('vector-basis','dependent')){
  const [[a,b],[c,d],[x,y]]=coordinates(q.prompt);
  const pairs=coordinates(q.answer);
  assert.equal(a*d,b*c);
  assert.equal(pairs.length,2);
  assert.notDeepEqual(pairs[0],pairs[1]);
  for(const [s,t] of pairs){
   near(a*s+c*t,x);near(b*s+d*t,y);
   assert.ok(q.working.includes(`(${s},${t})`));
  }
 }
});

test('component operations, inner products, distances and intersections have checked answers',()=>{
 for(const [i,n] of ns.entries()){
  assert.equal(qs('vector-components','forward')[i].answer,`$(${2-n},${n+1})$。`);
  assert.equal(qs('vector-components','reverse')[i].answer,`$(${n-2},${-1-n})$。`);
  const b=n%2?3:-3;
  assert.equal(qs('vector-sum','add')[i].answer,`$(${n-1},${b-2})$。`);
  assert.equal(qs('vector-sum','subtract')[i].answer,`$(${n+1},${-2-b})$。`);
  const dot=[n,-2].reduce((sum,v,j)=>sum+v*[3,n][j],0);
  assert.equal(qs('vector-dot','components')[i].answer,`$${dot}$。`);
  near(Math.hypot(3*n,-4*n),5*n);
  assert.equal(qs('vector-length','length')[i].answer,`$${5*n}$。`);
  const unit=qs('vector-length','unit')[i];
  const [x,y]=unit.prompt.match(/-?\d+/g).map(Number),length=Math.round(Math.hypot(x,y));
  near(x*x+y*y,length**2);
  assert.ok(unit.working.includes(`=${length}>0`));
  near(Math.acos((n*(n%2?n:-n))/(n*Math.hypot(n,n)))*180/Math.PI,n%2?45:135);
  assert.equal(qs('vector-angle','angle')[i].answer,`$${n%2?45:135}^\\circ$。`);
  assert.equal(qs('space-dot','dot')[i].answer,`$${[n,1,-2].reduce((s,v,j)=>s+v*[2,-n,3][j],0)}$。`);
  const crossing=qs('vector-intersection','intersection')[i];
  assert.ok(crossing.answer.includes(`$(${n},${n})$`));
  if(crossing.prompt.includes('線分')){
   // The two pairs need a break between them on narrow screens.
   assert.match(crossing.prompt,/B\(\d+,\d+\)\$、\$C\(/);
   const [a,b,c,d]=coordinates(crossing.prompt);
   const t=(n-a[0])/(b[0]-a[0]),s=(n-c[0])/(d[0]-c[0]);
   near(a[1]+t*(b[1]-a[1]),n);
   near(c[1]+s*(d[1]-c[1]),n);
   assert.equal(crossing.answer.includes('交わりません'),![s,t].every(v=>v>=0&&v<=1));
  }
  // Check the returned division points against the stated ratio, not the authoring formula.
  const internal=Number(qs('vector-division','internal')[i].answer.match(/\$(-?\d+)\$/)[1]);
  const external=Number(qs('vector-division','external')[i].answer.match(/\$(-?\d+)\$/)[1]);
  near((internal-1)/(1+3*n-internal),2);
  const outside=qs('vector-division','external')[i];
  const [,u,v]=outside.prompt.match(/PA:PB=(\d+):(\d+)/);
  near(Math.abs(external-1)/Math.abs(external-(1+3*n)),Number(u)/Number(v));
  assert.ok(external<1||external>1+3*n);
  assert.ok(outside.working.includes(external<1?'$A$ の左':'$B$ の右'));
 }
});
test('practice and the reminder vary direction, including in the previous review queue',()=>{
 const items=exercises.filter(e=>e.lesson==="mc-vector-length"&&e.family==="unit");
 const sample=qs('vector-length','unit')[0];
 const directions=new Set();
 for(const item of [sample,...items]){
  const [x,y]=item.prompt.match(/-?\d+/g).map(Number),r=Math.round(Math.hypot(x,y));
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const fraction=n=>{
   const d=gcd(Math.abs(n),r),a=n/d,b=r/d;
   return b===1?String(a):`${a<0?"-":""}\\frac{${Math.abs(a)}}{${b}}`;
  };
  assert.equal(x*x+y*y,r*r);
  assert.equal(item.answer,`$\\left(${fraction(x)},${fraction(y)}\\right)$。`);
  assert.ok(!directions.has(item.answer),item.prompt);
  directions.add(item.answer);
 }
 assert.ok(items.length>7);
});

test('complex rotations and all roots agree with independent Cartesian computations',()=>{
 const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
 const fmt=(a,b)=>!a?(!b?'0':b===1?'i':b===-1?'-i':b+'i'):!b?''+a:`${a}${b>0?'+':'-'}${Math.abs(b)===1?'':Math.abs(b)}i`;
 for(const [i,n]of ns.entries()){
  for(const [family,k] of [['multiply',1],['divide',-1]]){
   const v=mul([n,n%2?-1:1],[0,k]);assert.ok(qs('complex-product',family)[i].answer.includes('$'+fmt(...v)+'$'));
  }
  for(const [family,k]of [['left',1],['right',-1]]){
   const v=mul([n,1],[0,k]).map((v,j)=>v+[1,2][j]);
   assert.equal(qs('complex-rotation',family)[i].answer,`$w=${fmt(...v)}$。`);
  }
  for(const negative of [false,true]){
   const k=n%2?3:4,r=!negative&&n===1?2:n;
   const {prompt,answer}=qs('complex-roots',negative?'negative':'positive')[i];
   assert.ok(prompt.includes(`z^{${k}}=${(negative?-1:1)*r**k}$`));
   assert.ok(answer.startsWith(`$z=${r===1?"":r}(`));
   const angles=answer.split('\\theta=')[1].split('$')[0].split(',').map(t=>{
    const frac=t.match(/\\frac\{(\d+)\}\{(\d+)\}/);return (frac?Number(frac[1])/Number(frac[2]):t==='\\pi'?1:Number(t.replace('\\pi','')))*Math.PI;
   });
   assert.equal(angles.length,k);
   assert.equal(new Set(angles.map(a=>a.toFixed(8))).size,k);
   for(const theta of angles){
    let z=[1,0];for(let j=0;j<k;j++)z=mul(z,[r*Math.cos(theta),r*Math.sin(theta)]);
    near(z[0],(negative?-1:1)*r**k);near(z[1],0);
   }
  }
 }
});
test('curve conditions, focal geometry and tangent equations checked independently',()=>{
 for(const [i,n]of ns.entries()){
  const a=n+2,b=n,c=Math.sqrt(a*a-b*b);
  for(const t of [.1,.8,1.7,3.8]){
   const x=a*Math.cos(t),y=b*Math.sin(t);
   near(Math.hypot(x-c,y)+Math.hypot(x+c,y),2*a);
  }
  const h=n,k=n+1,focal=Math.hypot(h,k);
  for(const t of [-.9,0,.7]){
   const x=h*Math.cosh(t),y=k*Math.sinh(t);
   near(Math.abs(Math.hypot(x-focal,y)-Math.hypot(x+focal,y)),2*h);
  }
  assert.ok(qs('conic-tangent','parabola')[i].answer.includes(`x-${n}y+${n*n}=0`));
  // Substitution gives y²-4ny+4n²=(y-2n)², a repeated root.
  for(const y of [-2,0,2*n,7])near(y*y-4*(n*y-n*n),(y-2*n)**2);
  const range=qs('parametric-elimination','range')[i];
  const condition=n===5?"y<5":n===6?"y<4":n===7?"y\\leqq8":`y\\geqq${n}`;
  assert.ok(range.answer.includes(condition),range.prompt);
  for(const t of [-1,0,1,2,3]){
   const y=n===5||n===6?n-t:t+n;
   const allowed=n===5?t>0:n===6?t>2:n===7?t<=1:t>=0;
   assert.equal(allowed,n===5?y<5:n===6?y<4:n===7?y<=8:y>=n);
   near((y-n)**2,t*t);
  }
  const polar=qs('polar-equation','circle')[i],center=n===1?-1:n;
  assert.ok(polar.prompt.includes(`r=${2*center}\\cos`));
  assert.ok(polar.answer.includes('原点も含まれます'));
  assert.ok(polar.answer.includes(`(x${center<0?"+":"-"}${n})^2+y^2=${n*n}`));
  for(const t of [-1,0,1]){
   const angle=center<0?Math.PI+t:t;
   const r=2*center*Math.cos(angle),x=r*Math.cos(angle),y=r*Math.sin(angle);
   assert.ok(r>0);
   near((x-center)**2+y*y,n*n);
  }
 }
 for(const slug of ['ellipse','hyperbola','parabola']){
  const intro=banks.find(b=>b.lesson.slug==='mc-'+slug).lesson.introduction.join('');
  assert.ok(intro.includes('二乗'));assert.ok(intro.includes('逆')||intro.includes('同値'));
 }
});
const mm=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0)));
test('all entries, including the unhighlighted ones, use the matrices in the prompt',()=>{
 const unpack=text=>[...text.matchAll(/\\begin\{pmatrix\}([^]*?)\\end\{pmatrix\}/g)]
   .map(m=>m[1].split('\\\\').map(row=>row.split('&').map(Number)));
 const families=[['matrix-table','sum'],['matrix-product','sales'],['matrix-product','order']];
 const decisions=new Set();
 for(const [slug,family] of families){
   const related=exercises.filter(e=>e.family==='mc-'+slug+'-'+family);
   const base=qs(slug,family);
   assert.ok(related.some(e=>e.stage==='practice')&&related.some(e=>e.stage==='review'));
   const outputs=[];
   for(const x of [...base,...related]){
     const [a,b]=unpack(x.prompt),matrices=unpack(x.answer);
     const drawings=x.steps.filter(s=>s.drawing);
     assert.equal(drawings.length,1,x.prompt);
     const {kind,task}=drawings[0].drawing;
     assert.equal(kind,'matrix');
     assert.equal(task.op,family);
     assert.deepEqual(task.a,a.flat());
     assert.deepEqual(task.b,b.flat());
     const result=family==='sum'?a.map((row,i)=>row.map((n,j)=>n+b[i][j])):mm(a,b);
     outputs.push(result.flat());
     if(family==='order'){
       const reverse=mm(b,a);
       assert.deepEqual(matrices,[result,reverse],x.prompt);
       const same=JSON.stringify(result)===JSON.stringify(reverse);
       decisions.add(same);
       assert.ok(x.answer.includes(same?'AB=BA':'AB\\ne BA'));
     }else assert.deepEqual(matrices,[result],x.prompt);
   }
   // A student must recompute more than the top left cell.
   const original=outputs.slice(0,base.length);
   for(let i=0;i<original[0].length;i++){
     assert.ok(new Set(original.map(row=>row[i])).size>1,family+': invariant result cell '+i);
   }
 }
 assert.deepEqual(decisions,new Set([true,false]));
 const locations=new Set();
 for(const x of qs('matrix-table','read')){
   const [a]=unpack(x.prompt);
   const [,r,c]=x.prompt.match(/第 \$(\d)\$ 行第 \$(\d)\$ 列/);
   locations.add(r+c);
   const count=a[r-1][c-1],otherRow=a[2-r];
   assert.ok(x.answer.includes(`${r==='1'?'本店':'支店'}の${c==='1'?'食パン':'菓子パン'}が $${count}$ 個`));
   assert.ok(x.answer.includes(`${r==='1'?'支店':'本店'}の合計は $${otherRow[0]+otherRow[1]}$ 個`));
 }
 assert.equal(locations.size,4);
});
test('graph path counting and visual geometry',()=>{
 for(const [i,n]of ns.entries()){
  const path=qs('discrete-graph','shortest')[i];
  const [abTime,bcTime,acTime]=[...path.prompt.matchAll(/(?:AB|BC|AC)=(\d+)/g)].map(m=>Number(m[1]));
  const time=Math.min(abTime+bcTime,acTime);
  assert.equal(path.answer,`$${time===acTime?'A\\to C':'A\\to B\\to C'}$、$${time}$ 分。`);
  const two=qs('discrete-graph','two-step')[i];
  const vertices=two.prompt.match(/頂点 \$([A-D,]+)\$/)[1].split(',');
  const edges=[...two.prompt.matchAll(/([A-D])\\to ([A-D])/g)].map(m=>m[1]+m[2]);
  const matrix=vertices.map(a=>vertices.map(b=>Number(edges.includes(a+b))));
  const count=mm(matrix,matrix)[vertices.indexOf('A')][vertices.indexOf('C')];
  assert.equal(two.answer,`$${count}$ 通り、$${n*2}$ 分。`);
  assert.ok(two.working.includes(matrix.map(row=>row.join('&')).join('\\\\')));
 }
 assert.equal(mm([[0,1,1],[0,0,1],[1,0,0]],[[0,1,1],[0,0,1],[1,0,0]])[0][2],1);
 for(const [i,e] of lessons.find(l=>l.slug==="mc-ellipse").examples.entries()){
  const task=e.steps[1].drawing.task,{axis,rx,ry,c}=ellipseModel(task);
  assert.deepEqual([rx,ry,c],i?[4,5,3]:[5,4,3]);
  assert.ok(e.prompt.includes(`\\frac{x^2}{${rx**2}}+\\frac{y^2}{${ry**2}}=1`));
  const [f,g]=axis(c,0);
  for(let k=0;k<48;k++){
   const x=rx*Math.cos(k*Math.PI/24),y=ry*Math.sin(k*Math.PI/24);
   near(x*x/(rx*rx)+y*y/(ry*ry),1);
   near(Math.hypot(x+f,y+g)+Math.hypot(x-f,y-g),10);
  }
 }
 {
  const [p,e,stretch,h]=lessons.find(l=>l.slug==="mc-conic-tangent").examples;
  assert.ok(stretch.steps[2].tex.endsWith("4x+9y=75"));
  for(let i=0;i<=32;i++){
   const {rx,ry,tangent}=stretchModel(stretch.steps[2].drawing.task,i/32);
   near(rx/ry,1+i/16);
   for(let j=-4;j<=4;j++){
    const [x,y]=tangent(j/5);
    near(4*x/rx+3*y/ry,5);
    near((x/rx)**2+(y/ry)**2,1+(j/5)**2);
   }
  }
  assert.deepEqual(h.steps[0].transfer.parts.map(p=>p.tex),["6","3"]);
  assert.ok(h.steps[1].tex.includes("(x-6)^2"));
  const {slope,second,yAt}=rootLineModel(p.steps[1].drawing.task);
  for(let i=0;i<=100;i++){
   const k=slope(i/100),[x,y]=second(k);
   near(y*y,4*x);near(yAt(x,k),y);near(yAt(9,k),6);
   assert.equal(y===6,i===100);
  }
  assert.deepEqual(second(3),[9,6]);assert.ok(p.steps[1].tex.includes("3y-9"));
  assert.ok(e.steps[1].tex.includes("x=3"));
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-conic-intersection").examples.entries()){
  const task=e.steps[1].drawing.task,{at,height,square}=circleCutModel(task);
  assert.deepEqual([at(0),at(1),square],i?[3,5,-9]:[1,3,7]);
  if(i)assert.equal(height(at(.45)),0);
  for(let j=0;j<=100;j++){
   const x=at(j/100),y=height(x);
   if(x>4)assert.equal(y,null);
   else near(x*x+y*y,16);
  }
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-conic-shift").examples.entries()){
  const task=e.steps[1].drawing.task,{X,Y,shift}=moveModel(task);
  assert.deepEqual([X,Y],["x+2","y-1"]);
  assert.deepEqual(shift(0,0),[-2,1]);
  if(i){
   assert.ok(e.steps[1].tex.includes("\\frac{(x+2)^2}{9}+\\frac{(y-1)^2}{4}=1"));
   for(let j=0;j<48;j++){
    const [x,y]=shift(3*Math.cos(j*Math.PI/24),2*Math.sin(j*Math.PI/24));
    near((x+2)**2/9+(y-1)**2/4,1);
   }
  }else{
   assert.match(e.steps[1].tex,/F\(1,1\).*x=-5/);
   for(let t=-4;t<=4;t++){
    const [x,y]=shift(t*t/12,t);
    near(Math.hypot(x-1,y-1),Math.abs(x+5));
   }
  }
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-hyperbola").examples.entries()){
  const task=e.steps[1].drawing.task,{axis,at,run,rise,c}=hyperbolaModel(task);
  assert.deepEqual([run,rise,c],i?[4,3,5]:[3,4,5]);
  assert.ok(e.steps[2].tex.includes(`\\pm\\frac{${rise}}{${run}}x`));
  const [f,g]=axis(c,0);
  for(const sign of [-1,1])for(let k=-24;k<=24;k++){
   const [x,y]=at(sign,k/3);
   near((i?y*y:x*x)/9-(i?x*x:y*y)/16,1);
   near(Math.hypot(x+f,y+g)-Math.hypot(x-f,y-g),6*sign);
  }
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-parabola").examples.entries()){
  const task=e.steps[1].drawing.task,{focus,foot,at,directrix}=parabolaModel(task);
  assert.deepEqual(focus,i?[0,-5]:[3,0]);
  assert.deepEqual(foot,i?[0,5]:[-3,0]);
  assert.ok(e.prompt.includes(i?"x^2=-20y":"y^2=12x"));
  assert.ok(e.steps[1].tex.includes(directrix));
  for(let n=-24;n<=24;n++){
   const [x,y]=at(n/3);
   near(Math.hypot(x-focus[0],y-focus[1]),Math.abs(i?y-5:x+3));
  }
 }
 assert.throws(()=>parabolaModel({mode:"parabola",vertical:false,p:0}));
 for(const [i,e] of lessons.find(l=>l.slug==="mc-polar-coordinates").examples.entries()){
  const {at,end,radius}=polarPointModel(e.steps[0].drawing.task);
  const [x,y]=at(1);
  near(x,i?-3:3);near(y,i?0:3*Math.sqrt(3));near(end,i?Math.PI:Math.PI/3);
  for(let k=0;k<=80;k++)near(Math.hypot(...at(k/80)),radius);
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-parametric-ellipse").examples.entries()){
  const {at,limit,includes}=ellipseTraceModel(e.steps[1].drawing.task);
  assert.deepEqual(at(0),[4,0]);near(at(Math.PI/2)[1],3);
  assert.ok(includes(0)&&includes(Math.PI)&&!includes(-.01));
  assert.equal(includes(2*Math.PI),false);
  assert.equal(includes(limit),i===1);
  for(let j=0;j<=80;j++){
   const [x,y]=at(j*limit/80);
   near(x*x/16+y*y/9,1);
   if(i)assert.ok(y>=-1e-13);
  }
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-parametric-elimination").examples.entries()){
  const {at,current}=traceModel(e.steps[1].drawing.task);
  assert.deepEqual(at(current(0)),i?[0,3]:[0,-7]);
  assert.deepEqual(at(current(1)),i?[4,5]:[5,3]);
  for(let t=-12;t<=12;t++){
   const [x,y]=at(t);
   if(i){near(x,(y-3)**2);assert.equal(y>=3,t>=0)}
   else{near(y,2*x-7);near(x-3,t)}
  }
 }
 for(const [i,e] of lessons.find(l=>l.slug==="mc-polar-equation").examples.entries()){
  const task=e.steps[i].drawing.task;
  for(let j=0;j<=160;j++){
   const {r,angle,point:[x,y]}=polarLocus(task,j/160);
   assert.ok(r>=0&&[r,x,y,angle].every(Number.isFinite));
   near(x,r*Math.cos(angle));near(y,r*Math.sin(angle));
   if(i){near((x-3)**2+y*y,9);near(r,6*Math.cos(angle));near(x*(6-x)-y*y,0)}
   else near(x,3);
  }
  if(i){near(polarLocus(task,.25).r,0);near(polarLocus(task,.75).r,6)}
 }
 const rotations=lessons.find(l=>l.slug==="mc-complex-rotation").examples;
 for(const [dir,item] of rotations.entries()){
  assert.ok(item.prompt.includes("z=2+3i")&&item.prompt.includes("\\alpha=-1+i"));
  for(const [stage,step] of item.steps.entries()){
    assert.deepEqual(step.drawing.task,{mode:"center",right:dir===1,stage});
  }
  const w=item.steps[2].tex.match(/&=(-?\d+)([+-])(\d*)i\\end/);
  const u=Number(w[1])+1,v=Number(w[2]+(w[3]||1))-1;
  near(u*u+v*v,13);
  near(3*u+2*v,0);
  near(3*v-2*u,dir?-13:13);
 }
});
test('use the stated times and only the listed directed edges in both stages of a route answer',async()=>{
 const {middleStops}=await get('chart-constructions');
 const cases=exercises.filter(x=>/mc-discrete-graph-(shortest|two-step)-/.test(x.id));
 assert.ok(cases.some(e=>e.lesson==='mc-representation-check'));
 const possibilities=new Set();
 for(const row of cases){
  assert.equal(row.answerInSteps,true,row.id);
  const task=row.steps[0].drawing.task;
  if(row.id.includes('shortest')){
   const [ab,bc,ac]=[...row.prompt.matchAll(/(?:AB|BC|AC)=(\d+)/g)].map(m=>Number(m[1]));
   assert.deepEqual(task,{mode:'trips',ab,bc,ac},row.id);
   const route=ab+bc<ac?'A\\to B\\to C':'A\\to C';
   possibilities.add(route);
   assert.ok(row.steps[0].text.includes('$'+route+'$')&&
    row.steps[0].text.includes('$'+Math.min(ac,ab+bc)+'$ 分で最短'),row.id);
   continue;
  }
  const vertices=row.prompt.match(/頂点 \$([A-D,]+)\$/)[1].replaceAll(',','');
  const edges=[...row.prompt.matchAll(/([A-D])\\to ([A-D])/g)].map(m=>m[1]+m[2]);
  const minutes=Number(row.prompt.match(/移動時間は \$(\d+)\$/)[1]);
  assert.deepEqual(task,{mode:'roads',vertices,edges,minutes},row.id);
  const second=row.steps[1];
  assert.deepEqual(second.drawing.task,{...task,mode:'pairs'},row.id);
  const valid=edges.filter(e=>e.startsWith('A')&&edges.includes(e[1]+'C')).map(e=>e[1]);
  const {pairs,via}=middleStops(task);
  assert.deepEqual(via,valid,row.id);
  assert.equal(pairs.map(p=>p.name).join(''),vertices,row.id);
  for(const p of via)assert.ok(row.steps[0].text.includes('A\\to '+p+'\\to C'),row.id);
  assert.equal(second.tex,'(M^2)_{AC}='+Array.from(vertices,v=>Number(valid.includes(v))).join('+')+'='+valid.length,row.id);
  assert.ok(second.text.includes('$'+valid.length+'$ 通り')&&second.text.includes('='+2*minutes+'$ 分'),row.id);
  possibilities.add(vertices);
 }
 assert.deepEqual(possibilities,new Set(['A\\to B\\to C','A\\to C','ABC','ABCD']));
});
test('non-applicability repairs remain separate from calculation in chapter checks',()=>{
 for(const [slug,family,condition]of [['vector-length','existence',/対象のベクトルが \$\\vec0\$ でない/],['vector-angle','angle-condition',/内積が \$0\$ でも、角度が定まるとは限りません/],['complex-polar','argument-condition',/範囲/]]){
  const b=banks.find(b=>b.lesson.slug==='mc-'+slug),help=b.lesson.supplements.find(s=>s.id===family);
  assert.match(help.text,condition);
  const c=lessons.find(l=>l.chapter===b.lesson.chapter&&l.practiceGroups);
  assert.ok(exercises.some(e=>e.lesson===c.slug&&e.family===b.lesson.slug+'-'+family&&e.stage==='practice'));
 }
});
test('added angle, tangent, representation and dimension decisions retain their actual conditions',()=>{
 for(const [i,n]of ns.entries()){
  const sign=n%2?1:-1;
  near(Math.acos((n*sign*n)/(Math.hypot(n,n,0)*Math.hypot(sign*n,0,n)))*180/Math.PI,sign>0?60:120);
  assert.equal(qs('space-dot','angle')[i].answer,`$${sign>0?60:120}^\\circ$。`);
  assert.ok(qs('space-line-plane','membership')[i].answer.startsWith(n%2?'ありません':'あります'));
  for(const family of ['polar-product','polar-quotient']){
   const item=qs('complex-product',family)[i];
   const [[a,b],[c,d]]=[...item.prompt.matchAll(/[zw]=(\d*)\\left\(\\cos\\frac(?:\{(\d+)\\pi\}|\\pi)(\d+)/g)].map(m=>{
    const size=Number(m[1]||1),angle=Math.PI*Number(m[2]||1)/Number(m[3]);
    return [size*Math.cos(angle),size*Math.sin(angle)];
   });
   const [re,im]=family==='polar-product'?[a*c-b*d,a*d+b*c]:[(a*c+b*d)/(c*c+d*d),(b*c-a*d)/(c*c+d*d)];
   const value=item.answer.slice(1,-2);
   near(re,value.includes('i')?0:Number(value));
   near(im,value.includes('i')?Number(value.slice(0,-1)||1):0);
  }
  near((3*n)**2/(25*n*n)+16/25,1);
  near(3*(3*n)/n+4*4,25);
  const coefficient=(u,d)=>d===1?u===1?'':String(u):`\\frac{${u}}{${d}}`;
  const factor=n%3===0?3:1;
  assert.equal(qs('conic-tangent','ellipse')[i].answer,`$${coefficient(3/factor,n/factor)}x+4y=25$。`);
  const hfactor=n%2===0?2:1;
  assert.equal(qs('conic-tangent','hyperbola')[i].answer,`$${coefficient(2/hfactor,n/hfactor)}x-y=1$。`);
  near((2*n)**2/(n*n)-3**2/3,1);
  near(2*(2*n)/n-3,1);
  for(const u of [-3,0,2,5])near(3*u*u-(2*u-1)**2-3,-((u-2)**2));
  assert.ok(qs('conic-tangent','hyperbola')[i].answer.endsWith('-y=1$。'));
 }
 const conditions=qs('matrix-product','dimensions');
 assert.ok(conditions.some(q=>q.answer.startsWith('計算できません')));
 assert.ok(conditions.some(q=>q.answer.startsWith('計算できます')));
 const help=banks.find(b=>b.lesson.slug==='mc-matrix-product').lesson.supplements.find(s=>s.id==='dimensions');
 assert.ok(help.text.includes('計算できません'));
 const graphHelp=banks.find(b=>b.lesson.slug==='mc-data-representation').lesson.supplements.find(s=>s.id==='purpose');
 for(const type of ['棒グラフ','折れ線グラフ','散布図'])assert.ok(graphHelp.text.includes(type));
});

test('each Math C chapter group opens with a new decision and a distinct review of it',()=>{
 const expected={
  'mc-vector-components-reverse':['$(4,2)$','$(-6,4)$'],
  'mc-vector-dot-components':['$x=3$','$k=2$'],
  'mc-vector-division-internal':['$AP:PB=1:3$','$AP:PB=3:1$'],
  'mc-space-coordinates-projection':['$(2,-1,3)$ と $(2,-1,-3)$','$P(-1,4,-5)$'],
  'mc-space-division-division':['違います。内分点は $(2,2,3)$','内分します。'],
  'mc-complex-point-point':['$b=-4$、点 $(3,-4)$','$a=-4$、点 $(-4,3)$'],
  'mc-complex-polar-quadrant':['\\theta=\\frac{5\\pi}4','\\theta=\\frac{7\\pi}4'],
  'mc-complex-rotation-left':['$1+3i$','$(2+i)-2=i$'],
  'mc-parabola-horizontal':['$y^2=-8x$','$y^2=12x$'],
  'mc-conic-shift-parabola':['$(y-2)^2=4(x+1)$、焦点 $(0,2)$','$(y-3)^2=4(x-2)$、焦点 $(3,3)$'],
  'mc-parametric-elimination-range':['$1\\leqq y<4$','$-3<y\\leqq0$'],
  'mc-polar-coordinates-cartesian':['$(1,-\\sqrt3)$','$(-\\sqrt3,1)$'],
  'mc-data-representation-pareto':['三項目です。累積比率は $85\\%$','二項目です。累積比率はちょうど $80\\%$'],
  'mc-matrix-table-read':['支店が $4$','本店が $1$']
 };
 const visited=new Set();
 for(const lesson of lessons.filter(l=>l.practiceGroups)){
  const ordinary=new Set(banks.filter(b=>b.lesson.chapter===lesson.chapter).flatMap(b=>b.exercises.map(e=>e.prompt)));
  const practice=exercises.filter(e=>e.lesson===lesson.slug&&e.stage==='practice');
  assert.deepEqual(lesson.practiceGroups.flatMap(g=>g.exerciseIds).sort(),practice.map(e=>e.id).sort());
  for(const g of lesson.practiceGroups){
   const group=practice.filter(e=>g.exerciseIds.includes(e.id));
   assert.deepEqual(group.map(e=>e.id),g.exerciseIds);
   const first=group[0],review=exercises.find(e=>e.lesson===lesson.slug&&e.family===first.family&&e.stage==='review');
   assert.ok(expected[first.family],first.family);
   visited.add(first.family);
   for(const [index,item] of [first,review].entries()){
    assert.ok(item&&item.family===first.family&&item.repair===first.family);
    assert.ok(!ordinary.has(item.prompt),item.id);
    assert.ok(item.answer.includes(expected[item.family][index]),item.id);
    if(item.family==="mc-space-coordinates-projection"){
     assert.equal(item.steps.length,1);
     assert.equal(item.steps[0].text,item.answer,item.id);
     assert.equal(item.steps[0].drawing.task.side,index===0?"both":"below");
     assert.equal(item.answerInSteps,true,item.id);
    }else if(item.family==="mc-parametric-elimination-range"){
     const [work,graph]=item.steps;
     assert.equal(graph.drawing.task.mode,"bounded");
     const [conditions]=item.answer.split("。");
     for(const part of conditions.split("、"))assert.ok(work.tex.includes(part.replaceAll("$","")),item.id);
     const {low,high,shift,includeLow}=graph.drawing.task;
     const [start,skip]=includeLow?[low,high]:[high,low];
     const point=t=>`$(${t*t},${t+shift})$`;
     assert.ok(graph.text.includes(`${point(start)} は $t=${start}$ で通ります`),item.id);
     assert.ok(graph.text.includes(`${point(skip)} に必要な $t=${skip}$ は範囲外`),item.id);
     assert.equal(item.answerInSteps,true,item.id);
    }else{
     assert.equal(item.steps.at(-1).text,item.answer,item.id);
     assert.ok(!item.answerInSteps,item.id);
    }
   }
   assert.notEqual(first.prompt,review.prompt);
  }
 }
 assert.deepEqual(visited,new Set(Object.keys(expected)));
 const firstEight=exercises.filter(e=>e.lesson==='mc-representation-check'&&e.stage==='practice').slice(0,8);
 assert.deepEqual(firstEight.map(e=>e.family),['mc-data-representation-pareto','mc-matrix-table-read','mc-matrix-product-sales','mc-discrete-graph-shortest','mc-data-representation-bubble','mc-matrix-table-sum','mc-matrix-product-order','mc-discrete-graph-two-step']);
 const vectors=lessons.find(l=>l.slug==='mc-vectors-check');
 assert.match(vectors.examples[1].prompt,/平行.*垂直/);
 const help=vectors.supplements.find(h=>h.id==='mc-vector-components-reverse');
 const guided=byId.get(vectors.examples[1].guidedIds[0]);
 assert.equal(help.answerExerciseId,guided.id);
 assert.equal(help.check,guided.prompt);
 assert.match(help.answer,/垂直.*反対向き/);
});

test('the signs, projected foot and sloped-plane decisions follow the actual coordinates',()=>{
 const crossing=lessons.find(l=>l.slug==='mc-vector-intersection');
 assert.match(crossing.introduction.join(''),/t=0.*t=1.*0\\leqq t\\leqq1/);
 const cases=exercises.filter(e=>e.lesson===crossing.slug&&e.stage==='practice'&&e.family==='intersection');
 assert.ok(cases.some(e=>e.answer.includes('交わりません')));
 assert.ok(cases.some(e=>e.answer.includes('両方')));
 const endpoints=new Set();
 for(const item of qs('vector-intersection','segment')){
  const [a,b,p]=coordinates(item.prompt);
  const t=(p[1]-a[1])/(b[1]-a[1]);
  near(a[0]+t*(b[0]-a[0]),p[0]);
  assert.equal(item.answer.startsWith('線分上です'),t>=0&&t<=1);
  if(t===0||t===1)endpoints.add(t);
 }
 assert.deepEqual(endpoints,new Set([0,1]));
 const outside=exercises.filter(e=>e.lesson==='mc-vector-division'&&e.stage==='practice'&&e.family==='external');
 assert.ok(outside.some(e=>e.answer.includes('左')));
 assert.ok(outside.some(e=>e.answer.includes('右')));
 for(const item of qs('space-coordinates','projection')){
  const [[x,y,z],other]=coordinates(item.prompt);
  if(other){
   assert.deepEqual(other,[x,y,-z]);
   assert.ok(item.answer.includes(`座標の絶対値`));
   assert.ok(item.working.includes(`PH=|${z}-0|=${Math.abs(z)}`));
   assert.ok(item.working.includes(`QH=|${other[2]}-0|=${Math.abs(z)}`));
   continue;
  }
  assert.equal(item.answer,`$H(${x},${y},0)$、$PH=${Math.abs(z)}$。`);
  assert.ok(item.working.includes(`|${z}-0|=${Math.abs(z)}`));
 }
 const decisions=new Set();
 for(const item of qs('space-line-plane','membership')){
  const [a,u,v,p]=coordinates(item.prompt);
  const components=p.map((x,j)=>x-a[j]);
  // The two given directions use x and y as parameters. Test the third equation.
  const on=components[2]===u[2]*components[0]+v[2]*components[1];
  assert.equal(item.answer.startsWith('あります'),on);
  if(u[2]!==0)decisions.add(on);
 }
 assert.deepEqual(decisions,new Set([true,false]));
 for(const item of qs('space-line-plane','plane')){
  const [a,b,c]=coordinates(item.prompt);
  const [base,u,v]=coordinates(item.answer);
  assert.deepEqual(base,a);
  assert.deepEqual(u,b.map((x,i)=>x-a[i]));
  assert.deepEqual(v,c.map((x,i)=>x-a[i]));
 }
});

test('complex quotients use both directions, and polar angles respect the specified turn',()=>{
 const polar=lessons.find(l=>l.slug==='mc-complex-polar');
 assert.match(polar.examples[2].prompt,/z=-1.*-\\pi.*0\\leqq/);
 const [quadrant,axis,turns,cancel]=polar.examples;
 for(const [item,mode,r,a,x,y] of [[quadrant,"quadrant",3*Math.SQRT2,5*Math.PI/4,-3,-3],[axis,"axis",3,Math.PI/2,0,3]]){
  const {drawing,tex}=item.steps[0];
  assert.equal(drawing.task.mode,mode);
  near(r*Math.cos(a),x);
  near(r*Math.sin(a),y);
  const angle=mode==="axis"?"\\frac{\\pi}{2}":"\\frac{5\\pi}{4}";
  assert.ok(tex.includes("\\cos"+angle+"+i\\sin"+angle));
 }
 assert.equal(turns.steps[0].drawing.task.mode,"turns");
 // The question leaves it to the student to detect the zero vector sum.
 const pair=cancel.prompt.match(/z=(-?\d+)([+-])i,.*w=(-?\d+)([+-])i/);
 assert.ok(pair&&cancel.prompt.includes("z+w"));
 assert.equal(Number(pair[1])+Number(pair[3]),0);
 assert.notEqual(pair[2],pair[4]);
 assert.match(cancel.steps[0].text,/z\+w=0.*偏角は定まりません/);
 const quotients=new Set();
 for(const family of ['angle','collinear'])for(const item of qs('complex-angle',family)){
  const [a,b,c]=[...item.prompt.matchAll(/\\(?:alpha|beta|gamma)=(-?\d+)\+(\d*)i/g)].map(m=>[Number(m[1]),Number(m[2]||1)]);
  const [x,y]=b.map((v,i)=>v-a[i]),[u,v]=c.map((value,i)=>value-a[i]);
  const dot=x*u+y*v,cross=x*v-u*y;
  const re=dot/(x*x+y*y),im=cross/(x*x+y*y);
  const ratio=im===0?String(re):re===0?'i':re+'+i';
  quotients.add(ratio);
  assert.ok(item.answer.includes('$'+ratio+'$'),item.prompt);
  if(family==='collinear')assert.equal(item.answer.includes('一直線上にあります'),cross===0);
  else {
   const degrees=Math.atan2(Math.abs(cross),dot)*180/Math.PI;
   near(Number(item.answer.match(/=(\d+)\^\\circ/)[1]),degrees);
  }
 }
 for(const ratio of ['i','1+i','-2','2+i'])assert.ok(quotients.has(ratio),ratio);
 for(const item of qs('polar-coordinates','polar')){
  const [[x,y]]=coordinates(item.prompt);
  const radius=Math.hypot(x,y);
  const angle=(Math.atan2(y,x)+2*Math.PI)%(2*Math.PI);
  if(y===0)assert.equal(item.answer,`$(r,\\theta)=(${radius},\\pi)$。`);
  else {
   const [,factor,numerator]=item.answer.match(/\((\d*)\\sqrt2,\\frac\{(\d+)\\pi\}4/);
   near(Number(factor||1)*Math.SQRT2,radius);
   near(Number(numerator)*Math.PI/4,angle);
  }
 }
});
test('route examples compare travel times and require the right direction for both legs',async()=>{
 const {middleStops}=await get('chart-constructions');
 const [fastest,paths]=lessons.find(l=>l.slug==='mc-discrete-graph').examples;
 const {ab,bc,ac}=fastest.steps[0].drawing.task;
 assert.equal(ab+bc,11);assert.equal(ac,9);assert.ok(ac<ab+bc);
 assert.match(fastest.steps[0].text,/直通.*\$9\$/);
 const [road,table]=paths.steps.map(s=>s.drawing.task);
 assert.deepEqual(table,{...road,mode:"pairs"});
 const {pairs,via}=middleStops(table);
 assert.deepEqual(via,['B']);
 assert.deepEqual(pairs.map(p=>[p.from,p.to]),[[0,1],[1,1],[1,0],[1,0]]);
 assert.ok(paths.steps[0].text.includes(String(2*road.minutes)));
 assert.match(paths.steps[1].tex,/0\+1\+0\+0=1/);
 const [rank,area]=lessons.find(l=>l.slug==='mc-representation-check').examples;
 assert.match(rank.steps[0].text,/42.*84.*二項目/);
 assert.match(area.steps[0].text,/16.*3\\times2=6/);
});
test('the worked shop ledger keeps cell, daily sum, and unit prices aligned',()=>{
 const [read,sum]=lessons.find(l=>l.slug==='mc-matrix-table').examples;
 const [sales,,dimensions]=lessons.find(l=>l.slug==='mc-matrix-product').examples;
 const [cell,row]=read.steps.map(s=>s.drawing.task);
 const add=sum.steps[0].drawing.task,price=sales.steps[0].drawing.task;
 assert.deepEqual([cell.whole,row.whole,cell.cell,cell.a[cell.cell]],[false,true,3,2]);
 assert.match(read.steps[0].text,/支店の菓子パンが \$2\$/);
 assert.match(read.steps[1].text,/4\+3=7/);
 for(const task of [row,add,price])assert.deepEqual(task.a,cell.a);
 assert.deepEqual(add.a.map((n,i)=>n+add.b[i]),[6,4,5,7]);
 assert.deepEqual([0,2].map(i=>price.a[i]*price.b[0]+price.a[i+1]*price.b[1]),[900,950]);
 assert.equal(dimensions.steps[0].drawing.task.mode,'dimensions');
 assert.match(dimensions.prompt,/\$2\$ 行 \$3\$ 列.*\$3\$ 行 \$1\$ 列/);
 assert.match(dimensions.steps[0].text,/\$2\$ 行 \$1\$ 列/);
});
test('worked charts preserve the counts and time order in each problem',async()=>{
 const {ranked,bubbleSize}=await get('chart-constructions');
 const [pareto,bubble,days]=lessons.find(l=>l.slug==='mc-data-representation').examples;
 const {bars,total}=ranked(pareto.steps[0].drawing.task);
 assert.equal(total,20);
 assert.deepEqual(bars.map(b=>[b.name,b.share]),[['開室時間',45],['座席',75],['蔵書',100]]);
 assert.match(pareto.steps[0].tex,/75/);
 assert.deepEqual(bubbleSize(bubble.steps[0].drawing.task),{ratio:4,scale:2,next:4});
 const {visits}=days.steps[0].drawing.task;
 assert.equal(visits.length,7);
 assert.ok(days.prompt.includes(visits.join(','))&&visits[3]<visits[4]&&visits[4]<visits[5]);
});
test('Pareto and bubble answer sets depend on rank, total and area',()=>{
 const ranks=new Set(),percentages=new Set(),radii=new Set();
 for(const item of qs('data-representation','pareto')){
  const counts=[...item.prompt.matchAll(/(座席|蔵書|開室時間) \$(\d+)\$ 件/g)].map(m=>[m[1],Number(m[2])]);
  const order=counts.sort((a,b)=>b[1]-a[1]).map(c=>c[0]).join('、');
  const total=counts.reduce((n,c)=>n+c[1],0);
  const share=100*(total-counts[2][1])/total;
  assert.ok(item.answer.startsWith(order+'の順'));
  assert.ok(item.answer.includes(`$${share}\\%$`));
  ranks.add(order);percentages.add(share);
 }
 for(const item of qs('data-representation','bubble')){
  const [a,b]=[...item.prompt.matchAll(/\$(\d+)\$ 人/g)].map(m=>Number(m[1]));
  const radius=Number(item.answer.match(/半径は \$(\d+)\$/)[1]);
  const initial=Number(item.prompt.match(/半径が \$(\d+)\$/)[1]);
  near((radius/initial)**2,b/a);radii.add(radius);
 }
 assert.equal(ranks.size,6);assert.deepEqual(percentages,new Set([75,78,80,85,90]));
 assert.deepEqual(radii,new Set([2,3,4,6,8,9,10,12]));
 for(const family of ['pareto','bubble']){
  const items=qs('data-representation',family);
  assert.equal(new Set(items.map(q=>q.answer)).size,items.length,family);
 }
});

test('diagrams and opening examples agree on the displacement, foot and intersection',()=>{
 const projection=qs('space-coordinates','projection');
 const distance=scenes['mc-space-coordinates'].steps;
 assert.ok(distance[1].text.includes('P(3,4,2)'));
 assert.ok(distance[3].text.includes('(3,4,-2)'));
 const foot=lessons.find(l=>l.slug==='mc-space-coordinates').examples[0];
 assert.match(foot.prompt,/xz/);
 assert.deepEqual(coordinates(foot.prompt),[[2,-4,3]]);
 assert.match(foot.steps.map(s=>s.text).join(''),/H\(2,0,3\)/);
 assert.ok(projection[0].prompt.includes('P(3,4,3)'));
 assert.ok(projection[2].prompt.includes('P(3,4,-3)'));
 assert.ok(projection[2].prompt.includes('Q(3,4,3)'));
 assert.notEqual(projection[0].answer,projection[2].answer);
 assert.deepEqual(coordinates(projection[2].answer),[[3,4,0]]);
 assert.deepEqual(coordinates(projection[0].answer),[[3,4,0]]);
 const division=scenes['mc-vector-division'].steps;
 assert.match(division[3].text,/2:1/);
 assert.match(division[4].text,/1:2/);
 const [crossing,beyond]=lessons.find(l=>l.slug==="mc-vector-intersection").examples;
 const [u,base,v]=coordinates(crossing.prompt);
 assert.deepEqual([u,base,v],[[6,3],[6,0],[-6,6]]);
 const t=2/3,s=1/3;
 assert.notEqual(t,s);
 assert.deepEqual(u.map(x=>t*x),[4,2]);
 assert.deepEqual(base.map((x,i)=>x+s*v[i]),[4,2]);
 assert.equal(crossing.steps.at(-1).drawing.task.mode,"meet");
 assert.ok(crossing.steps.at(-1).tex.includes("(4,2)"));
 assert.deepEqual(coordinates(beyond.prompt),[[0,0],u,u.map(x=>x*4/3)]);
 assert.equal(beyond.steps.at(-1).drawing.task.mode,"segment");
 // Preserve the midpoint problem in the independent support material.
 const sample=qs('vector-intersection','intersection')[0];
 assert.ok(sample.prompt.includes('t(6,6)'));
 assert.ok(sample.prompt.includes('(6,0)+s(-6,6)'));
 assert.ok(sample.working.includes('t=s=\\frac12'));
 for(const lesson of ['mc-vector-length','mc-vectors-check']){
  const practice=exercises.filter(e=>e.lesson===lesson&&e.stage==='practice');
  const units=practice.filter(e=>e.family.endsWith('unit'));
  assert.ok(units.every(e=>e.id.includes('varied')));
  assert.ok(units.length>1);
  assert.ok(units.every(e=>practice[practice.indexOf(e)-1]?.family!==e.family));
 }
});

test("a quarter turn preserves focal distance, the directrix and its perpendicular",async()=>{
 const {rotatedParabola}=await get("../lib/focus-frame");
 const chapter=lessons.find(l=>l.slug==="mc-conics-check");
 assert.deepEqual(chapter.operationAt,{example:"vertical",position:"after"});
 for(const [i,tex] of ["y^2=8x","x^2=8y"].entries())assert.ok(chapter.examples[i].prompt.includes(tex));
 const length=([x,y],[u,v])=>Math.hypot(x-u,y-v);
 const equal=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+" vs "+b);
 for(let i=0;i<=180;i++){
  const {focus,foot,point,start,end,onCurve}=rotatedParabola(i/180);
  const dx=end[0]-start[0],dy=end[1]-start[1];
  const distance=([x,y])=>Math.abs(dy*(x-start[0])-dx*(y-start[1]))/length(start,end);
  equal(distance(foot),0);
  equal(distance(focus),4);
  equal(distance(point),4);
  equal(length(point,foot),4);
  for(let j=-8;j<=8;j++){
   const p=onCurve(j/2);
   equal(distance(p),length(p,focus));
   if(i===0)equal(p[1]**2,8*p[0]);
   if(i===180)equal(p[0]**2,8*p[1]);
  }
 }
});

test("chapter vectors carry the signed change to the parallel and perpendicular examples",()=>{
 const chapter=lessons.find(l=>l.slug==="mc-vectors-check");
 const pair=e=>[e,exercises.find(q=>q.id===e.guidedIds[0])];
 const [forward,reverse]=chapter.examples.map(pair);
 for(let i=0;i<2;i++){
  const {a,b}=forward[i].steps.at(-1).drawing.task;
  const delta=b.map((n,j)=>n-a[j]);
  for(const [name,coords] of [["A",a],["B",b]])assert.ok(forward[i].prompt.includes(name+"("+coords+")"));
  const result=e=>e.steps.map(s=>s.text).join(" ");
  assert.ok(result(forward[i]).includes("("+delta+")"));
  assert.ok(result(reverse[i]).includes("("+delta.map(n=>-n)+")"));
 }
});
test("each complex number sets both signed coordinates and the direction of its reflection",()=>{
 const sources=[...lessons.flatMap(l=>l.examples),...exercises];
 const shown=sources.filter(q=>q.steps.some(s=>s.drawing?.kind==="complex-point"));
 const axis=(a,b)=>String(a)+(b<0?"-":"+")+(Math.abs(b)===1?"":Math.abs(b))+"i";
 const key=(a,b)=>"("+a+","+b+")";
 for(const family of ["point","conjugate"]){
   const set=qs("complex-point",family);
   assert.equal(set.length,8);
   const pairs=set.map(item=>item.steps[0].drawing.task);
   assert.equal(new Set(pairs.map(p=>Math.sign(p.a)+","+Math.sign(p.b))).size,4);
   assert.ok(pairs.some(({b})=>Math.abs(b)===1));
   assert.ok(pairs.every(t=>t.conjugate===(family==="conjugate")));
 }
 for(const q of shown){
   const step=q.steps.find(s=>s.drawing?.kind==="complex-point");
   const {a,b,conjugate}=step.drawing.task;
   assert.ok(q.prompt.includes("z="+axis(a,b)),q.prompt);
   assert.ok(step.text.includes(key(a,b))||
     (conjugate&&q.prompt.includes(axis(a,b))&&step.text.includes(key(a,-b))),q.prompt);
   if(conjugate){
     assert.ok(step.text.includes(key(a,-b))&&step.text.includes("="+axis(a,-b)),step.text);
     assert.ok(step.text.includes("実軸")&&step.text.includes("対称"),step.text);
   }else{
     const d=a*a+b*b,r=Math.sqrt(d),result=Number.isInteger(r)?String(r):"\\sqrt{"+d+"}";
     assert.ok(step.text.includes("="+result+"$"),step.text);
     for(const v of [a,b])if(v<0)assert.ok(step.text.includes("("+v+")^2"),step.text);
   }
 }
 assert.ok(shown.length>=30);
});

test('the first independent choices change the sign, radius or fixed coordinate',()=>{
 const axis=qs('complex-polar','axis')[1];
 assert.ok(axis.prompt.includes('z=-i'));
 assert.ok(axis.answer.includes(String.raw`\frac{3\pi}{2}`));
 const vertical=qs('parabola','vertical')[1];
 assert.ok(vertical.prompt.includes('x^2=-4y'));
 assert.equal(vertical.answer,'焦点 $(0,-1)$、準線 $y=1$。');
 for(const x of [-4,0,2]){
  const y=-x*x/4;
  near(Math.hypot(x,y+1),Math.abs(y-1));
 }
 const cut=qs('conic-intersection','two')[1];
 assert.ok(cut.prompt.includes('x^2+y^2=9')&&cut.prompt.includes('x=-1'));
 assert.ok(cut.answer.includes(String.raw`-1,\pm 2\sqrt{2}`));
 for(const sign of [-1,1])near((-1)**2+(sign*2*Math.sqrt(2))**2,9);
});
