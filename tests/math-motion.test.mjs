import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {contentModule} from '../scripts/content-module.mjs';
import {loadDisplay} from '../scripts/test-display-module.mjs';
const {originalTriangle,rotateClockwise}=await import(contentModule(new URL('../app/lib/unit-circle-motion.ts',import.meta.url)));
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} != ${b}`);
test('frequency tables in prose and wide rows of pairs keep compact gutters on phones',async()=>{
 const {Formula}=await loadDisplay('MathText');
 const table=String.raw`\begin{array}{r|cccc}\text{回数}&0&1&2&3\sim10\\\text{組数}&11&105&428&9456\end{array}`;
 const render=(tex,prose)=>renderToStaticMarkup(React.createElement(Formula,{tex,prose,display:!prose}));
 const inline=render(table,true);
 assert.match(inline,/class="formula compact-array"/);
 assert.match(inline,/arraycolsep/);
 assert.match(inline,/9456/);
 assert.doesNotMatch(render(table,false),/compact-array/);
 assert.match(render(String.raw`\begin{array}{cccc}(1,1)&(1,2)&(1,3)&(1,4)\end{array}`,false),/formula display compact-array/);
 assert.doesNotMatch(render(String.raw`\begin{array}{ccc}(1,1)&(1,2)&(1,3)\end{array}`,false),/compact-array/);
 assert.match(render(String.raw`\begin{array}{r|cc}f'(x)&+&-\end{array}`,false),/formula display compact-array/);
 assert.doesNotMatch(render(String.raw`\sqrt{x}`,true),/compact-array/);
});

test('conditions break at commas while each short equality keeps its right side',async()=>{
 const {Formula}=await loadDisplay('MathText');
 const render=(tex,prose=true)=>renderToStaticMarkup(React.createElement(Formula,{tex,prose}));
 for(const t of [
   String.raw`AB=EF,BC=FD,\angle ABC=\angle EFD`,
   String.raw`AC=DF,\ \angle A=\angle D=50^\circ,\ \angle B=\angle E=70^\circ`,
   String.raw`AB=QR=7,\quad BC=RP=8,\quad CA=PQ=9`,
   String.raw`2x-y=1, x+y=5`
 ]){
   const html=render(t);
   assert.ok(html.includes('data-tex="'+t+'"'));
   assert.doesNotMatch(html,/math-error/);
   assert.equal(html.match(/class="base"/g).length,t.split(',').length);
   assert.doesNotMatch(render(t,false),/allowbreak/);
 }
 for(const t of ['A=(1,2),B=(3,4)','x+y+z=1,x=0',String.raw`x=\frac{1}{2},y=3`,String.raw`a=1,b=\text{b=c}`,'x=1,y,z=3']){
   assert.doesNotMatch(render(t),/allowbreak|math-error/);
 }
});
test('the short equality, event or proposed square in a question stays intact at a line end',async()=>{
 const {Formula}=await loadDisplay('MathText');
 const render=(tex,prose=true)=>renderToStaticMarkup(React.createElement(Formula,{tex,prose}));
 for(const t of ['x=0','x+6=9','P(X=2)',String.raw`\angle C=65^\circ`,'(x-5)^2+4','(x+3)^2-12']){
   const html=render(t);
   assert.ok(html.includes('data-tex="'+t+'"'));
   assert.doesNotMatch(html,/math-error/);
   assert.equal(html.match(/class="base"/g).length,1,t);
   assert.ok(render(t,false).match(/class="base"/g).length>1,t);
 }
 for(const t of ['x^2-10x+4=(x-5)^2-21','P(X=2)+P(X=3)','12345x+6789y=12345']){
   assert.ok(render(t).match(/class="base"/g).length>1,t);
 }
});

test('lists of equations wrap between complete expressions without splitting TeX groups or moving labels',async()=>{
 const {Formula}=await loadDisplay('MathText');
 const render=(tex,props={})=>renderToStaticMarkup(React.createElement(Formula,{tex,display:true,equations:true,...props}));
 const sample=String.raw`f(0)=0,\quad f(1)=\dfrac1e,\quad f(2)=\dfrac2{e^2}`;
 const html=render(sample);
 assert.ok(html.includes('data-tex="'+sample+'"'));
 assert.match(html,/class="equation-list"/);
 assert.equal(html.match(/class="katex-display"/g).length,3);
 assert.equal(html.match(/<math /g).length,3);
 assert.equal(html.match(/<mfrac /g).length,2);
 for(const t of [
   String.raw`x=\frac{a=1,\quad b=2}{3}`,
   String.raw`(x=0,\quad y=0)`,
   String.raw`\begin{aligned}x&=1,\quad y&=2\end{aligned}`,
   String.raw`x=3,\quad x>0`,
   String.raw`x=\textcolor{#176c82}{2},\quad y=4`
 ]){
   assert.doesNotMatch(render(t),/equation-list|math-error/);
 }
 assert.doesNotMatch(render(sample,{display:false}),/equation-list/);
 assert.doesNotMatch(render(sample,{equations:false}),/equation-list/);
});
test('a sequence of tosses stays together, with breaks allowed between outcomes',async()=>{
 const {MathText}=await loadDisplay('MathText');
 const text='裏裏裏表、裏裏表裏、裏表裏裏、表裏裏裏。';
 const html=renderToStaticMarkup(React.createElement(MathText,{text}));
 assert.deepEqual([...html.matchAll(/class="coin-outcome">([^<]+)/g)].map(m=>m[1]),
   ['裏裏裏表、','裏裏表裏、','裏表裏裏、','表裏裏裏。']);
 assert.equal(html.replace(/<[^>]+>/g,''),text);
 assert.ok(!renderToStaticMarkup(React.createElement(MathText,{text:'表の回数を数える。'})).includes('coin-outcome'));
});
test('short sentence endings stay intact, including between formulas and coin outcomes',async()=>{
 const {MathText}=await loadDisplay('MathText');
 const render=text=>renderToStaticMarkup(React.createElement(MathText,{text}));
 const prose="表裏、裏表です。ほかにもありますか。分かりません。";
 const html=render(prose);
 assert.equal(html.replace(/<[^>]+>/g,""),prose);
 assert.equal((html.match(/class="coin-outcome"/g)||[]).length,2);
 for(const end of ["です。","ますか。","ません。"])assert.ok(html.includes('class="sentence-ending">'+end+'</span>'));
 const mixed=render("どの角ですか。$x$ を求めなさい。");
 assert.ok(mixed.includes('class="sentence-ending">ですか。</span> '));
 assert.ok(mixed.includes('class="question-ending">求めなさい。</span>'));
 assert.ok(!render("記録と確率を比べる").includes("sentence-ending"));
});
test('short instructions keep a readable ending without binding the preceding formula or coin outcomes',async()=>{
 const {MathText}=await loadDisplay("MathText");
 const render=text=>renderToStaticMarkup(React.createElement(MathText,{text}));
 for(const verb of ["求め","微分し","答え","因数分解し"]){
   const phrase=verb+"なさい。";
   const html=render("$x$ を"+phrase);
   assert.ok(html.includes('を<span class="question-ending">'+phrase+'</span>'));
 }
 const question="表裏、裏表の確率を求めなさい。";
 const combined=render(question);
 assert.equal((combined.match(/coin-outcome/g)||[]).length,2);
 assert.equal(combined.replace(/<[^>]+>/g,''),question);
 assert.ok(!render("次の二つを比べます。").includes("question-ending"));
});
test('inline math gets a breakable space after a Japanese sentence ending',async()=>{
 const {MathText,Formula}=await loadDisplay('MathText');
 const render=text=>renderToStaticMarkup(React.createElement(MathText,{text}));
 const afterPeriod=render('$y=u^3$。$x$');
 assert.match(afterPeriod,/class="formula-phrase">.*。<\/span><span> <\/span><span class="formula" data-tex="x">/);
 assert.equal(afterPeriod,render('$y=u^3$。 $x$'));
 for(const mark of ['、','。']){
  const withStop=render('$AB=5$'+mark+'次の式');
  assert.equal(withStop.split(mark).length,2);
  assert.ok(withStop.includes(mark+'</span><span>次の式</span>'));
 }
 for(const unit of [' 個','人',' 通り',' 種類','回目',' 件']){
  const line=render('$100$'+unit+'の');
  assert.ok(line.includes('class="formula-phrase'));
  assert.ok(line.endsWith(unit+'</span><span>の</span>'),unit);
 }
 assert.ok(!render('$5$ 個人の記録').includes('formula-phrase'));
 assert.ok(!render('$x$ から').includes('formula-phrase'));
 const grouped=render('傾き（$x\\ne0$）。$y$');
 assert.match(grouped,/傾き<\/span><span class="formula-phrase three-marks">（<span class="formula"/);
 assert.match(grouped,/）。<\/span><span> <\/span><span class="formula" data-tex="y"/);
 assert.equal(grouped,render('傾き（$x\\ne0$）。 $y$'));
 assert.match(render('（$x$ は整数）'),/class="formula-phrase">（<span class="formula"[^]*<\/span><span> は整数）/);
 assert.match(render('「$x$ の値は $1$」。$y$'),/class="formula-phrase">「<span class="formula"[^]*の値は <\/span><span class="formula-phrase two-marks">[^]*」。<\/span><span> <\/span>/);
 for(const source of ['「$x$、$y$」','（点 $A$）（点 $B$）','「$p$ ならば $q$」の対偶','（$k$ は整数）','「$P$」と「$Q$」。']){
  let html=render(source);
  for(const [math,tex] of source.matchAll(/\$([^$]+)\$/g)){
   html=html.replace(renderToStaticMarkup(React.createElement(Formula,{tex})),()=>math);
  }
  assert.equal(html.replace(/<[^>]*>/g,''),source);
 }
 const repeated=render('（$a$）（$b$）。');
 assert.equal(repeated.split("（").length,3);
 assert.equal(repeated.split("）").length,3);
 for(const separator of ['、','。\n','。\u3000']){
  assert.ok(render('ここ'+separator+'$x$').includes('<span>ここ'+separator+'</span>'));
 }
 assert.match(render(String.raw`$\text{値。}$。`),/data-tex="\\text\{値。\}"/);
 assert.equal(render('ここ。'),'<span>ここ。</span>');
});

test('the frame and the order of the growing squares follow the proof and the unknown side',async()=>{
 const {lessons}=await import(contentModule(new URL('../app/content/lessons.ts',import.meta.url)));
 const examples=lessons.find(l=>l.slug==='jr-pythagoras').examples;
 assert.deepEqual(examples.map(e=>e.steps[0].drawing.task.mode),['frame','hypotenuse','leg']);
 for(const example of examples.slice(1)){
   const {tex,drawing}=example.steps[0];
   const {a,b,mode}=drawing.task,c=Math.hypot(a,b);
   assert.equal(drawing.kind,'pythagoras-use');
   assert.equal(tex,mode==="leg"?`b^2=${c}^2-${a}^2=${b*b},\\quad b=${b}`:`c^2=${a}^2+${b}^2=${c*c},\\quad c=${c}`);
 }
});

test('the nested areas are labelled in the proof and the coefficient example contains only its calculation',async()=>{
 const {default:LimitDiagram}=await loadDisplay('Math3LimitDiagrams');
 const {default:Structure}=await loadDisplay('Math3LimitStructure');
 const proof=renderToStaticMarkup(React.createElement(Structure,{kind:'limit-sector',stage:0,reduce:true}));
 for(const tex of ['O','A','B','C','u','1',String.raw`\sin u`,String.raw`\tan u`]){
  assert.ok(proof.includes(`data-tex="${tex}"`),tex);
 }
 assert.equal(renderToStaticMarkup(React.createElement(LimitDiagram,{slug:'m3-trigonometric-limits',index:0})),'');
});

test('keys match plotted marks and only authored axis information appears in captions',async()=>{
 const {default:CoordinateDiagram}=await loadDisplay('CoordinateDiagram');
 const props={title:'境界',description:'',xRange:[-1,1],yRange:[-1,1],curves:[{label:'境界',value:x=>x,dashed:true}]};
 const render=extra=>renderToStaticMarkup(React.createElement(CoordinateDiagram,{...props,...extra}));
 for(const directLabels of [false,true]){
  const html=render({directLabels});
  assert.match(html,/<path[^>]*stroke-dasharray/);
  assert.match(html,/<figcaption>[\s\S]*class="figure-key" data-dashed="true"/);
  assert.doesNotMatch(html,/横軸は/);
  assert.match(render({directLabels,axisDescription:'時刻（秒）と速度'}),/時刻（秒）と速度/);
 }
 const points=[{x:-1,y:0,label:'左の交点'},{x:0,y:1,label:'頂点'},{x:1,y:0,label:'右の交点'}];
 const parts=render({points}).split('<figcaption>');
 const marks=source=>[...source.matchAll(/data-point-shape="(\w+)"/g)].map(match=>match[1]);
 const plotted=marks(parts[0]);
 assert.equal(new Set(plotted).size,3);
 assert.deepEqual(plotted,marks(parts[1]));
 const endpoints=render({points:[{...points[0],open:true},points[1],{...points[2],open:true}]}).split('<figcaption>');
 assert.deepEqual(marks(endpoints[0]),['open','circle','open']);
 assert.deepEqual(marks(endpoints[1]),['open','circle']);
 assert.match(endpoints[1],/左の交点、右の交点/);
 const named=render({points:[{...points[0],symbol:'A',label:'$A(-1,0)$'},{...points[2],symbol:'B',label:'$B(1,0)$'}]}).split('<figcaption>');
 assert.match(named[0],/data-tex="A"/);
 assert.match(named[1],/data-tex="A\(-1,0\)"/);
 assert.deepEqual(marks(named[1]),[]);
 const details=render({directLabels:true,points:[{x:0,y:1,symbol:'A',label:'$A(0,1)$'},{x:1,y:1,label:'垂足 $(1,1)$'}]}).split('<details')[1];
 assert.match(details,/data-tex="A\(0,1\)"/);
 assert.doesNotMatch(details,/data-tex="A"/);
 assert.match(details,/data-tex="H"/);
});

test('junior example graphs keep the points asked for in that example',async()=>{
 const {lessons}=await import(contentModule(new URL('../app/content/lessons.ts',import.meta.url)));
 const [read,check]=lessons.find(l=>l.slug==='jr-coordinates').examples;
 for(const lesson of [read,check]){
   const {kind,task}=lesson.steps[0].drawing;
   assert.equal(kind,"coordinates");
   assert.deepEqual([task.tex,task.x,task.y],["P",-3,2]);
   assert.ok(lesson.prompt.includes(`${task.tex}(${task.x},${task.y})`));
 }
 assert.equal(read.steps[0].drawing.task.slope,undefined);
 assert.equal(check.steps[0].drawing.task.slope,-2);
 for(const l of lessons.filter(l=>["jr-linear-function","jr-quadratic-function"].includes(l.slug))){
   assert.equal(l.examples.length,2);
   for(const example of l.examples){
     assert.ok(example.steps[0].drawing);
   }
 }
 const [line,slope,symmetry,rate]=["jr-linear-function","jr-quadratic-function"].flatMap(k=>lessons.find(l=>l.slug===k).examples);
 assert.match(line.prompt,/y=-2x\+4/);
 assert.equal(line.steps[0].drawing.task.mode,"line");
 const {a,b}=slope.steps[0].drawing.task;
 assert.equal(slope.steps[0].drawing.task.numericChanges,true);
 assert.equal((b[1]-a[1])/(b[0]-a[0]),-1.5);
 assert.ok(slope.steps[0].tex.endsWith("=-\\dfrac32"));
 assert.match(symmetry.prompt,/y=-x\^2/);
 assert.equal(symmetry.steps[0].drawing.task.mode,"reflection");
 const {at,end,curve}=rate.steps[0].drawing.task;
 assert.deepEqual(curve,[0,1,0,0]);
 assert.equal(end-at,2);
 assert.equal((end**2-at**2)/(end-at),4);
});

test('clarity revisions preserve mathematical reasons rather than generic instructions',async()=>{
 const {lessons,exercises}=await import(contentModule(new URL('../app/content/lessons.ts',import.meta.url)));
 const lesson=slug=>lessons.find(l=>l.slug===slug);
 assert.equal(lessons.length,466);assert.equal(exercises.length,11123);
 assert.match(JSON.stringify(lesson('mc-complex-rotation')),/中心.*原点/);
 assert.match(JSON.stringify(lesson('ma-space-lines-planes')),/二平面の平行と垂直/);
 assert.doesNotMatch(JSON.stringify(lesson('ma-expected-value')),/確率の大きい額ほど/);
 assert.match(JSON.stringify(lesson('ma-equally-likely')),/二色というだけでは理由になりません/);
 assert.match(JSON.stringify(lesson('ma-construction-division')),/直線.*上にない半直線/);
 assert.match(lesson('m1-cosine-law-angle').rule,/対辺の二乗/);
 assert.doesNotMatch(JSON.stringify(lesson('m1-trig-sides-angles')),/整理と/);
 const loan=lesson('mb-balance-recurrence').examples.find(e=>e.id==='loan');
 assert.match(JSON.stringify(loan),/0\.02L=1000.*L=50000.*L-A_\{k\+1\}=1\.02\(L-A_k\).*A_n=50000-40000\(1\.02\)\^n/);
 assert.match(JSON.stringify(lesson('mb-proportion-interval')),/標準誤差の推定値/);
 const checkExactNumbers=value=>{
  if(typeof value==='string')assert.doesNotMatch(value,/\d+\.\d{12,}/,'do not expose floating-point noise in student text');
  else if(Array.isArray(value))value.forEach(checkExactNumbers);
  else if(value&&typeof value==='object')Object.values(value).forEach(checkExactNumbers);
 };
 checkExactNumbers(lessons);checkExactNumbers(exercises);
 const {workedText}=await import(contentModule(new URL('../app/content/worked-text.ts',import.meta.url)));
 assert.equal(workedText('条件','解説','解説','答え'),'条件\n解説\n答え');
 assert.equal(workedText('解説','異なる理由','解説'),'解説\n異なる理由\n解説');
 const {stepHeading,distinctSteps}=await import(contentModule(new URL('../app/lib/step-heading.ts',import.meta.url)));
 assert.equal(stepHeading('順に進める'),'');assert.equal(stepHeading('共通の因数で割る'),'共通の因数で割る');
 assert.equal(distinctSteps([{title:'$x=1$ の場合',text:'成り立ちます。'},{title:'$x=2$ の場合',text:'成り立ちます。'}]).length,2,'different mathematical conditions must survive');
 assert.deepEqual(distinctSteps([{title:'着目する',text:'共通因数で割ります。'},{title:'共通の因数で割る',text:'共通因数で割ります。'}]),[{title:'共通の因数で割る',text:'共通因数で割ります。'}]);
 const {Steps}=await loadDisplay('Practice');
 const html=renderToStaticMarkup(React.createElement(Steps,{steps:[{title:'順に進める',text:'同じ説明'},{title:'答え',text:'同じ説明'}]}));
 assert.equal((html.match(/同じ説明/g)||[]).length,1);assert.doesNotMatch(html,/順に進める/);
});
test('relations preserve factor signs, midpoint coverage, projection and Riemann bounds',async()=>{
 const {quadraticSign,midpointOnSegment,dotProjection,squareRiemann}=await import(contentModule(new URL('../app/lib/relation-models.ts',import.meta.url)));
 for(const x of [-2,-1,0,1,2,3]){const f=quadraticSign(x);close(f.value,x*x-x-2);assert.equal(f.value<0,x>-1&&x<2);}
 for(let i=0;i<=20;i++){const t=-1+i/10,{p,q}=midpointOnSegment(t);close(p[0]*2,q[0]);close(p[1]*2,q[1]);close(p[1],2*p[0]);assert.ok(p[0]>=-.5&&p[0]<=.5);const reverse=midpointOnSegment(2*p[0]);close(reverse.p[0],p[0]);close(reverse.p[1],p[1]);}
 for(const [angle,value] of [[60,6],[90,0],[120,-6]])close(dotProjection(angle).dot,value);
 for(const n of [4,8,16,32]){const r=squareRiemann(n);close(r.upper-r.lower,1/n);assert.ok(r.lower<1/3&&1/3<r.upper);}
 const {default:Component}=await loadDisplay('RelationExplorer');
 for(const slug of ['m1-quadratic-inequality','locus-equations','mc-vector-dot']){
  const html=renderToStaticMarkup(React.createElement(Component,{slug}));assert.match(html,/<math /);assert.doesNotMatch(html,/math-error|katex-error/);
 }
 const {default:Riemann}=await loadDisplay('Math3RiemannStructure');
 for(const stage of [0,1,2,3]){
  const html=renderToStaticMarkup(React.createElement(Riemann,{stage,reduce:true}));
  assert.match(html,/<math /);assert.doesNotMatch(html,/math-error|katex-error/);
  assert.equal((html.match(/class="riemann-piece"/g)??[]).length,32);
  assert.equal(html.includes('分割を変える'),stage===3);
 }
 const {default:Rotation}=await loadDisplay('ComplexRotationExplorer');
 const html=renderToStaticMarkup(React.createElement(Rotation));
 assert.match(html,/<mi>α<\/mi>/);assert.doesNotMatch(html,/<mi>a<\/mi><mi>l<\/mi><mi>p<\/mi>/,'escaped alpha must not become a word');
});

test('nontrigonometric visual models preserve extrema, cancellation, counts and rotation distance',async()=>{
 const models=await import(contentModule(new URL('../app/lib/visual-models.ts',import.meta.url)));
 assert.deepEqual(models.intervalCases,[{a:-1,b:3},{a:0,b:3},{a:2,b:3}],'keep the right endpoint fixed and move the left endpoint rightward');
 const expected=[{min:0,max:4,minX:[1],maxX:[-1,3]},{min:0,max:4,minX:[1],maxX:[3]},{min:1,max:4,minX:[2],maxX:[3]}];
 models.intervalCases.forEach(({a,b},i)=>{
  const {min,max,minX,maxX}=models.intervalExtrema(a,b);assert.deepEqual({min,max,minX,maxX},expected[i]);
 });
 for(let i=0;i<=60;i++){
  const {center,point}=models.centeredRotation(i/20);
  close(Math.hypot(point[0]-center[0],point[1]-center[1]),Math.sqrt(10));
 }
 assert.deepEqual(models.centeredRotation(0),{center:[1,2],point:[4,3]});
 const end=models.centeredRotation(3);close(end.point[0],0);close(end.point[1],5);
 const halfway=models.centeredRotation(1.5);assert.ok(halfway.point[0]<3&&halfway.point[1]>1,'counterclockwise');
 assert.equal(models.rotationCenterLabel(.5),null);assert.equal(models.rotationCenterLabel(2.5),null);
 assert.equal(models.rotationCenterLabel(1.5),'O');
 assert.equal(models.combinationPairs.length,6);
 assert.equal(new Set(models.combinationPairs.flatMap(p=>[p,[...p].reverse().join('')])).size,12);
 assert.equal(models.geometricRows.original.reduce((a,b)=>a+b),30);
 assert.deepEqual(models.geometricRows.scaled,models.geometricRows.original.map(x=>2*x));
});

test('all new visual introductions render through shared math components without duplicate introductory steps',async()=>{
 const {visualLessons}=await import(contentModule(new URL('../app/content/visual-lessons.ts',import.meta.url)));
 const {lessonStarts}=await import(contentModule(new URL('../app/content/lesson-starts.ts',import.meta.url)));
 const {default:Visual}=await loadDisplay('VisualLessonExplorer');
 const {MathText,Formula}=await loadDisplay('MathText');
 assert.equal(Object.keys(visualLessons).length,8);
 for(const [slug,data] of Object.entries(visualLessons)){
  assert.equal(data.steps.length,data.text.length);assert.equal(data.tex.length,data.text.length);
  assert.equal(lessonStarts[slug].steps.length,0);
  for(const text of [data.goal,data.check,...data.text])assert.doesNotMatch(renderToStaticMarkup(React.createElement(MathText,{text})),/math-error|katex-error/);
  for(const tex of data.tex)assert.doesNotMatch(renderToStaticMarkup(React.createElement(Formula,{tex})),/math-error|katex-error/);
  const html=renderToStaticMarkup(React.createElement(Visual,{slug}));
  if(slug==='m1-interval-extrema') assert.ok(html.includes('(-1\\le x\\le3)'), 'the negative lower bound belongs to the interval');
  assert.match(html,/data-stage="0"/);assert.match(html,/<math /);assert.doesNotMatch(html,/math-error|katex-error/);
 }
});

test('coordinate reading and angle reduction use different actual lesson figures',async()=>{
 const {readFileSync}=await import('node:fs');
 const source=readFileSync(new URL('../app/components/LessonView.tsx',import.meta.url),'utf8');
 assert.match(source,/lesson\.slug==="trig-unit-circle"&&<UnitCircleCoordinates(?:\s[^>]*)?\/>/);
 assert.match(source,/lesson\.slug==="trig-angle-change"&&<UnitCircleExplorer(?:\s[^>]*)?\/>/);
 const {default:Component,coordinateCases,basicAngleCases}=await loadDisplay('UnitCircleCoordinates');
 for(const p of coordinateCases) {
  close(p.x*p.x+p.y*p.y,1);
  if(p.x===0)assert.equal(p.tan,null);
  else assert.equal(p.tan.startsWith('-'),p.x*p.y<0);
 }
 assert.equal(basicAngleCases.length,5);
 for(const [i,angle] of [0,Math.PI/6,Math.PI/4,Math.PI/3,Math.PI/2].entries()){
  const p=basicAngleCases[i];
  close(p.x,Math.cos(angle));close(p.y,Math.sin(angle));
  if(i){assert.ok(p.y>basicAngleCases[i-1].y);assert.ok(p.x<basicAngleCases[i-1].x);}
 }
 assert.equal(basicAngleCases[4].tan,null);
 const html=renderToStaticMarkup(React.createElement(Component));
 assert.doesNotMatch(html,/math-error|katex-error/);
 assert.match(html,/<mfrac linethickness="2px">/);
 assert.doesNotMatch(html,/時計回りに回す/);
 const {lessonStarts}=await import(contentModule(new URL('../app/content/lesson-starts.ts',import.meta.url)));
 assert.ok(!JSON.stringify(lessonStarts['trig-unit-circle']).includes('4\\pi'));
 assert.equal(lessonStarts['trig-angle-change'].steps.length,0,'do not repeat the animated example before it starts');
});

test('clockwise motion preserves the rigid triangle, not a moving axis projection',()=>{
 const {origin,foot,point}=originalTriangle;
 for(const degree of [0,30,60,90,120,150,180]){
  const o=rotateClockwise(origin,degree),h=rotateClockwise(foot,degree),p=rotateClockwise(point,degree);
  close(distance(o,h),.5);close(distance(h,p),Math.sqrt(3)/2);close(distance(o,p),1);
  close((o[0]-h[0])*(p[0]-h[0])+(o[1]-h[1])*(p[1]-h[1]),0);
 }
 const quarter=rotateClockwise(point,90);
 assert.ok(quarter[0]<0&&quarter[1]>0,'clockwise must pass through Q2');
 const end=rotateClockwise(point,180);
 close(end[0],.5);close(end[1],Math.sqrt(3)/2);
 assert.ok(originalTriangle.point[1]<0,'original sine stays negative');
 const intermediate=rotateClockwise(point,45);
 assert.ok(Math.abs(intermediate[1])!==distance(rotateClockwise(foot,45),intermediate));
});

test('all seven subject routes keep typeset instructions and their existing definitions',async()=>{
 const {lessonStarts}=await import(contentModule(new URL('../app/content/lesson-starts.ts',import.meta.url)));
 const {lessons}=await import(contentModule(new URL('../app/content/lessons.ts',import.meta.url)));
 const {subjectForChapter}=await import(contentModule(new URL('../app/content/chapters.ts',import.meta.url)));
 const {MathText}=await loadDisplay('MathText');
 const subjects=new Set();
 assert.ok(Object.keys(lessonStarts).length>=45);
 for(const [slug,start] of Object.entries(lessonStarts)){
  const lesson=lessons.find(l=>l.slug===slug);assert.ok(lesson);
  subjects.add(subjectForChapter(lesson.chapter));
  assert.ok(lesson.introduction.length>0&&lesson.rule,'original definitions retained');
  for(const text of [start.goal,...start.steps,start.check]){
   const html=renderToStaticMarkup(React.createElement(MathText,{text}));
   assert.doesNotMatch(html,/math-error|katex-error/);
   if(text.includes('$'))assert.match(html,/<math /);
  }
 }
 assert.equal(subjects.size,7);
});

// KaTeX's \color is a declaration. Braces around just its first term
// do not restore the colour of a following equality or factor.
function checkColorGroups(tex,slug){
 for(const part of tex.matchAll(/\\color\{[^{}]+\}(?=\{)/g)){
  const start=part.index+part[0].length;
  let depth=0;
  for(let i=start;i<tex.length;i++){
   if(tex[i]==='\\'){i++;continue;}
   if(tex[i]==='{')depth++;
   if(tex[i]==='}'&&--depth===0){
    assert.match(tex.slice(i+1),/^\s*(?:[}\]]|$)/,slug+' use \\textcolor for a single term in '+tex);
    break;
   }
  }
 }
}
test('formula correspondence keeps every stage typeset and retains its lesson conditions',async()=>{
 const {formulaCorrespondence}=await import(contentModule(new URL('../app/content/formula-correspondence.ts',import.meta.url)));
 const {MathText,Formula}=await loadDisplay('MathText');
 const {lessonStarts}=await import(contentModule(new URL('../app/content/lesson-starts.ts',import.meta.url)));
 const {default:Structure}=await loadDisplay('StructureDiagram');
 assert.ok(Object.keys(formulaCorrespondence).length>=26);
 for(const [slug,lesson] of Object.entries(formulaCorrespondence)){
  assert.equal(lessonStarts[slug].check,lesson.check);
  assert.ok(lesson.steps.length>=2);
  for(const step of lesson.steps){
   if(step.diagram){
    const html=renderToStaticMarkup(React.createElement(Structure,{...step.diagram,reduce:true}));
    const {kind,stage}=step.diagram;
    const wordCoins=(kind==='ma-probability-events'&&stage===0)||(kind==='ma-probability-complement'&&stage<=1)?{trials:2}:kind==='ma-probability-repeated'&&stage<=1?{trials:3,heads:2}:null;
    if(wordCoins&&!html.includes('<math ')){
     const {trials,heads}=wordCoins;
     const expected=Array.from({length:2**trials},(_,mask)=>Array.from({length:trials},(_,i)=>(mask>>i)&1?'表':'裏').join('')).filter(row=>heads===undefined||[...row].filter(face=>face==='表').length===heads);
     const shownExpected=kind==='ma-probability-repeated'&&stage===0?[Array.from({length:trials},(_,i)=>i<heads?'表':'裏').join('')]:expected;
     const faces=[...html.matchAll(/<span\b[^>]*>(表|裏)<\/span>/g)].map(match=>match[1]);
     assert.equal(faces.length%trials,0,slug+' complete coin rows');
     const outcomes=Array.from({length:faces.length/trials},(_,i)=>faces.slice(i*trials,(i+1)*trials).join(''));
     assert.equal(new Set(outcomes).size,outcomes.length,slug+' no duplicated outcomes');
     assert.deepEqual(outcomes.sort(),shownExpected.sort(),slug+' outcomes agree with the current mathematical step');
    }else if(kind==='m1-data-weather'&&stage===2){
     const labels=[...html.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)<\/text>/g)]
      .map(([,x,y,name])=>({x:Number(x),y:Number(y),name}));
     assert.deepEqual(labels.map(label=>label.name),['暑さ','アイスの販売数','プールの来場者数']);
     const arrows=[...html.matchAll(/<path d="M([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) M/g)];
     assert.equal(arrows.length,2,'heat has two distinct effects in the proposed explanation');
     for(const [i,[,x1,y1,x2,y2]] of arrows.entries()){
      const source=labels[0],target=labels[i+1];
      assert.ok(Math.abs(Number(x1)-source.x)<20 && source.y<Number(y1));
      assert.ok(Math.abs(Number(x2)-target.x)<15 && Number(y1)<Number(y2) && Number(y2)<target.y);
     }
    }else if(kind==='mb-statistics-coins'&&stage===0){
     const faces=['表','裏'];
     const allPairs=faces.flatMap(first=>faces.map(second=>first+second));
     const shown=[...html.matchAll(/<span>([表裏]{2})<\/span>/g)].map(m=>m[1]);
     assert.deepEqual(shown.sort(),allPairs.sort(),'one outcome per ordered pair of tosses');
    }else if(kind==='mb-sequence-shell'){
     const blocks=html.split('class="mb-seq-block"').slice(1);
     const visible=blocks.filter(block=>block.split('>')[0].includes('opacity:1'));
     // On each of the three visible faces, two interior lines split a length of three into units.
     const gridLines=visible.map(block=>(block.match(/<polyline\b/g)??[]).length).sort((a,b)=>a-b);
     assert.deepEqual(gridLines,stage===0?[12]:[0,4,4,4,8,8,8,12],
      'core alone, then the core, three plates, three rods and one unit cube');
     if(stage>0)assert.match(html,/<math /,'shell pieces and identity have typeset labels');
    }else assert.match(html,/<math /,`${slug}: diagram must contain its mathematical labels`);
    assert.doesNotMatch(html,/math-error|katex-error/,slug);
   }
   if(step.condition){
    assert.equal(lesson.check,"",slug+" cannot replace a shared condition");
    assert.doesNotMatch(renderToStaticMarkup(React.createElement(MathText,{text:step.condition})),/math-error|katex-error/,slug);
   }
   assert.doesNotMatch(renderToStaticMarkup(React.createElement(MathText,{text:step.text})),/math-error|katex-error/,slug);
   const motion=step.motion;
   const motionFormulas=motion?[motion.source,motion.sourceBelow,motion.template,motion.target,...motion.parts.map(p=>p.tex)].filter(tex=>tex!==undefined):[];
   for(const tex of [...step.formulas,...motionFormulas]){
    checkColorGroups(tex,slug);
    const html=renderToStaticMarkup(React.createElement(Formula,{tex,display:true}));
    assert.match(html,/<math /,slug);assert.doesNotMatch(html,/math-error|katex-error/,slug);
   }
  }
 }
});

test('two-sided secants and signed velocity follow the lesson controls',async()=>{
 const {default:Structure}=await loadDisplay('Math3DerivativeStructures');
 const {default:Concept}=await loadDisplay('ConceptExplorer');
 assert.equal(renderToStaticMarkup(React.createElement(Concept,{slug:'m3-derivative-meaning'})),'');
 const draw=(kind,stage)=>renderToStaticMarkup(React.createElement(Structure,{kind,stage,reduce:true}));
 for(const [stage,gaps] of [[0,[-1,1]],[1,[-.5,.5]],[2,[0]]]){
  const html=draw('derivative-secants',stage);
  assert.deepEqual([...html.matchAll(/data-h="([^"]+)"/g)].map(match=>Number(match[1])),gaps);
 }
 for(const x of [-1,0,1]){
  const html=draw('derivative-concavity',x+1);
  assert.match(html,new RegExp('data-contact="'+x+'"'));
 }
 for(const [stage,position] of [[0,0],[1,-3],[2,-4],[3,-3]]){
  const html=draw('derivative-velocity',stage);
  assert.match(html,new RegExp('data-position="'+position+'"'));
  assert.doesNotMatch(html,/<button|math-error/);
 }
});

test('new concept figures render formulas through KaTeX and start without motion',async()=>{
 const {default:Component}=await loadDisplay('ConceptExplorer');
 for(const slug of ['jr-linear-equation','ma-conditional-probability','mb-arithmetic-sum','mc-vector-sum']){
  const html=renderToStaticMarkup(React.createElement(Component,{slug}));
  assert.match(html,/data-progress="0"/);
  assert.doesNotMatch(html,/math-error|katex-error/);
  assert.match(html,/<math /);
  assert.match(html,/次へ/);
  assert.equal((html.match(/<button/g)??[]).length,1,"one primary control at entry");
 }
});

test('new mathematical figures render actual TeX through the display components',async()=>{
 for(const name of ['UnitCircleExplorer','ParabolaExplorer']){
  const {default:Component}=await loadDisplay(name);
  const html=renderToStaticMarkup(React.createElement(Component));
  assert.doesNotMatch(html,/math-error|katex-error/);
  assert.match(html,/<math /);
  if(name==='ParabolaExplorer'){
   assert.match(html,/次へ/);
   assert.doesNotMatch(html,/リセット|rotation-stages/);
   assert.match(html,/<title [^>]*>放物線を右へ2、上へ1移動する<\/title>/);
  }
  assert.match(html,/動きを減らす/);
  assert.doesNotMatch(html,/data-tex="\\\\/,'doubled TeX slash in rendered attributes');
  if(name==='UnitCircleExplorer'){
   assert.match(html,/<msqrt>/);assert.match(html,/<mfrac linethickness="2px">/);
   assert.match(html,/原点を中心に時計回り/);
  }
 }
});

test('math III passages retain typeset hypotheses and their original definitions',async()=>{
 const {math3ReadingContext}=await import(contentModule(new URL('../app/content/math3-reading-context.ts',import.meta.url)));
 const {lessons}=await import(contentModule(new URL('../app/content/lessons.ts',import.meta.url)));
 const {MathText}=await loadDisplay('MathText');
 for(const [slug,text] of Object.entries(math3ReadingContext)){
  assert.ok(lessons.some(l=>l.slug===slug&&l.subject==='数学III'));
  assert.doesNotMatch(renderToStaticMarkup(React.createElement(MathText,{text})),/math-error|katex-error/,slug);
 }
 assert.match(math3ReadingContext['m3-trig-substitution'],/cos/);
 assert.match(math3ReadingContext['m3-integral-function'],/区間内/);
});

test('the arc is straightened without stretching, then both heights are rescaled together',async()=>{
 const {sectorComparison:scene}=await loadDisplay('../content/operations-iii/functions-limits');
 const start=scene(0);
 close(distance(start.points[48],[start.x,start.y]),0);
 close(start.height,start.oy-start.y);
 let ratio=0;
 for(let frame=0;frame<=40;frame++){
  const {u,height,base,points}=scene(frame/20);
  const length=points.slice(1).reduce((L,p,i)=>L+distance(p,points[i]),0);
  // The 48 chords approximate the exact circular arc from below.
  assert.ok(Math.abs(length-base)<.002);
  close(height/base,Math.sin(u)/u);
  assert.ok(height<base && height/base>=ratio-1e-14);
  ratio=height/base;
  if(frame>=20)for(const p of points)close(p[0],points[0][0]);
 }
 assert.ok(ratio>.997);
});

test('one region gives the statement, boundary, side, moving test and endpoint decision',async()=>{
 const {exercises,lessons,questionBank}=await import(contentModule(new URL('../app/content/lessons.ts',import.meta.url)));
 const {regionPlot,pointTests}=await import(contentModule(new URL('../app/lib/regions.ts',import.meta.url)));
 const {reviewCandidatesFor}=await import(contentModule(new URL('../app/lib/progress.ts',import.meta.url)));
 const {answerGraph}=await loadDisplay('ExerciseAnswerDiagram');
 const get=q=>q.steps?.find(s=>s.drawing?.kind==='region')?.drawing.task;
 const originals=exercises.filter(q=>['half-plane-region','intersection-region'].includes(q.family)&&q.stage!=='ready');
 const problems=questionBank.filter(get),samples=lessons.flatMap(l=>l.examples).filter(get);
 assert.equal(originals.length,14);
 assert.deepEqual(exercises.filter(get).map(q=>q.id),originals.map(q=>q.id));
 assert.equal(problems.length,15);
 assert.equal(samples.length,2);
 const directions=new Set(),angles=new Set(),tips=new Set();
 const sign=v=>v>0?'+'+v:v<0?String(v):'';
 const square=(letter,h)=>h?'('+letter+sign(-h)+')^2':letter+'^2';
 const compare=(more,closed)=>more?(closed?'\\ge':'>'):(closed?'\\le':'<');
 const match=(d,closed)=>closed?d>=0:d>0;
 for(const q of [...problems,...samples]){
  const spec=get(q),scene=regionPlot(spec),id=q.id||q.title;
  if(q.answer)assert.ok(answerGraph(q),id);
  const statement=q.prompt.split('$')[1];
  const work=q.steps.map(s=>s.text).join(' ');
  const texts=[work,q.answer].filter(Boolean);
  if(spec.kind==='half-plane'){
   const b=spec.intercept,above=spec.side==='above';
   const op=compare(above,spec.closed);
   directions.add(op);
   assert.equal(statement,'y'+op+' '+(spec.slope>0?'':'-')+'x'+sign(b),id);
   assert.equal(scene.condition,statement);
   for(const x of [-2,0,2])for(const delta of [-.5,0,.5]){
    const y=spec.slope*x+b+delta;
    assert.deepEqual(pointTests(spec,[x,y]),[match(above?delta:-delta,spec.closed)],id);
   }
   for(const s of texts){
    assert.ok(s.includes(above?'上側':'下側'),id);
    assert.ok(s.includes(spec.closed?'実線':'破線'),id);
   }
   for(const t of [0,.5,1]){
    assert.deepEqual(scene.probe(t).ok,[t===.5?spec.closed:t===1],id);
   }
   continue;
  }
  const {h,k,outside,closed,cutClosed}=spec,right=spec.side==='right';
  const condition=square('x',h)+'+'+square('y',k)+compare(outside,closed)+'4,\\ x'+compare(right,cutClosed)+h;
  assert.equal(statement,condition,id);
  assert.equal(scene.first+',\\ '+scene.second,statement);
  assert.deepEqual([scene.includeArc,scene.includeCut,scene.includeTips],[closed,cutClosed,closed&&cutClosed]);
  assert.deepEqual([scene.bottom,scene.top],[scene.project([h,k-2]),scene.project([h,k+2])]);
  assert.equal(scene.cuts.length,outside?2:1);
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const square=i*i+j*j;
   assert.deepEqual(pointTests(spec,[h+i,k+j]),[match(outside?square-4:4-square,closed),match(right?i:-i,cutClosed)],id);
  }
  assert.deepEqual(scene.probe(0).ok,[true,true]);
  assert.deepEqual(scene.probe(.5).ok,[true,cutClosed]);
  assert.deepEqual(scene.probe(1).ok,[closed,cutClosed]);
  for(const s of texts){
   assert.ok(s.includes(right?'右':'左')&&s.includes(outside?'外部':'内部'),id);
   assert.ok(s.includes('両端')||outside&&s.includes('または'),id);
  }
  if(!outside)angles.add(spec.side+'-'+closed);
  tips.add(closed+'-'+cutClosed);
  if(q.answer&&!q.pairedReviewOf){
   const candidates=reviewCandidatesFor(id);
   assert.ok(candidates.length,id);
   for(const alt of candidates){
    const task=get(alt);
    assert.deepEqual([!!task.outside,task.closed,task.cutClosed],[!!outside,closed,cutClosed],alt.id);
   }
  }
 }
 assert.equal(directions.size,4);
 assert.equal(angles.size,4);
 assert.equal(tips.size,3);
});
test('short factors, term numbers and axes stay together in prose, with operators available for long expressions',async()=>{
 const {MathText,Formula}=await loadDisplay('MathText');
 const render=text=>renderToStaticMarkup(React.createElement(MathText,{text}));
 const source='a_n=n^2-(n-1)^2=2n-1';
 const html=render('$'+source+'$。');
 assert.ok(html.includes('data-tex="'+source+'"'));
 const chunks=html.split('<span class="base">').slice(1).map(t=>t.split('</span></span></span>。')[0].replace(/<[^>]*>|\u200b/g,''));
 assert.ok(chunks.length>2);
 assert.ok(chunks.some(c=>c.includes('(n−1)2=')),chunks.join('|'));
 for(const name of ['(a_n-1)','(x+\\frac12)','(e^x+2)','(\\sqrt{x}+3)','(\\vec b-\\vec a)']){
  const grouped=render('$'+name+'$');
  assert.equal(grouped.split('<span class="base">').length-1,1,name);
  assert.ok(grouped.includes('data-tex="'+name+'"'));
 }
 assert.match(render('（第 $n$ 項）。'),/class="formula-phrase[^"]*">（第 <span class="formula".* 項）。<\/span>/);
 assert.match(render('$x$ 軸を'),/class="formula-phrase[^"]*"><span class="formula".* 軸<\/span><span>を/);
 for(const source of ['（第 $n$ 項）と第 $n+1$ 項','第$2$項が$x$座標です。','「$x$ 軸、$y$ 軸」。','第 $n$ 項から第 $2^n$ 項まで','）で囲む「']){
  let html=render(source);
  for(const [math,tex] of source.matchAll(/\$([^$]+)\$/g)){
   html=html.replace(renderToStaticMarkup(React.createElement(Formula,{tex})),()=>math);
  }
  assert.equal(html.replace(/<[^>]*>/g,''),source);
 }
 const {stepHeading}=await import(contentModule(new URL('../app/lib/step-heading.ts',import.meta.url)));
 for(const heading of ['計算して確かめる','確かめる','結論を確かめる','使う考えを選ぶ','式と条件を確かめる'])assert.equal(stepHeading(heading),'');
 for(const heading of ['分母の符号を確かめる','初項を確かめる','代入を確かめる'])assert.equal(stepHeading(heading),heading);
});
