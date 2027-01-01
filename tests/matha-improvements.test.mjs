import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadDisplay,catalogue as displayCatalogue} from '../scripts/test-display-module.mjs';
import {loadContent} from '../scripts/content-module.mjs';

const {lessons,exercises,exerciseById}=displayCatalogue;
const mathA=lessons.filter(lesson=>lesson.subject==='数学A');

test('math A supplementary answers refer to the exact displayed problem and retain guided practice',()=>{
 let links=0,alternates=0,independent=0;
 for(const lesson of mathA){
  for(const example of lesson.examples)for(const id of example.guidedIds){
   const question=exerciseById[id];
   assert.ok(question,id);assert.equal(question.lesson,lesson.slug,id);assert.equal(question.stage,'guided',id);
  }
  for(const id of lesson.warmupIds??[]){
   const question=exerciseById[id];assert.ok(question,id);assert.equal(question.lesson,lesson.slug,id);assert.equal(question.stage,'ready',id);
  }
  for(const supplement of lesson.supplements){
   const name=lesson.slug+'/'+supplement.id;
   if(name==='ma-integers-check/ma-divisors-primes-prime-judgment'){
    assert.equal(supplement.answerExerciseId,undefined,"31 has no borrowed drawing");
    assert.match(supplement.check,/^\$31\$/);
    assert.match(supplement.answer,/31.*素数です/);
    assert.ok(!lesson.practiceGroups.flatMap(g=>g.exerciseIds).some(id=>exerciseById[id].prompt===supplement.check));
    independent++;
   }
   if(supplement.answerExerciseId){
    const question=exerciseById[supplement.answerExerciseId];
    assert.ok(question,name);assert.equal(supplement.check,question.prompt,name+' must not borrow a different problem figure');links++;
   }
   for(const example of supplement.additionalExamples??[]){
    assert.ok(example.title&&example.text,name);assert.notEqual(example.text,supplement.text,name+' must retain a separate example');alternates++;
   }
  }
 }
 assert.equal(independent,1);
 assert.ok(links+independent>=432,'each linked check needs its own question, or the independent prime check');
 assert.ok(alternates>0,'optional changed-condition examples remain available');
});

test('counting starts with the givens before using them in a calculation or diagram',async()=>{
 const {formulaCorrespondence}=await loadContent('formula-correspondence');
 for(const [slug,givens] of [
  ['ma-set-count',/20.*12.*9.*5.*12-5.*9-5/],
  ['ma-restricted-permutation',/4.*A,B,C,D.*一列.*隣.*まとめ/],
  ['ma-count-complement',/女子.*3.*男子.*4.*3.*選.*0,1,2,3/],
  ['ma-centroid',/BC.*中点.*D.*重心.*G.*AG:GD=2:1/],
 ]){
  const first=formulaCorrespondence[slug].steps[0];
  assert.match(first.text,givens,slug);
  assert.equal(first.condition,'',slug+' need not repeat its premise below the diagram');
 }
 const first=formulaCorrespondence['ma-prime-factorization'].steps[0];
 const {default:Diagram}=await loadDisplay('StructureDiagram');
 const table=renderToStaticMarkup(React.createElement(Diagram,{...first.diagram,reduce:true}));
 assert.match(first.text,/72=2\^3\\times3\^2.*0.*使わない/);
 assert.doesNotMatch(table,/72=2/);
 assert.match(table,/0,1,2,3/);
});

test('changing from two pairs to a pair and a triple replaces the earlier four-person premise',async()=>{
 const {formulaCorrespondence}=await loadContent('formula-correspondence');
 const lesson=formulaCorrespondence['ma-grouping'],last=lesson.steps.at(-1);
 const visible=[last.text,last.condition??lesson.check,...last.formulas].join(' ');
 assert.match(visible,/五人.*二人組と三人組/);
 assert.match(visible,/_5C_2=10/);
 assert.doesNotMatch(visible,/四人|4.*人|A,B,C,D/);
 assert.match(lesson.steps[0].text,/A,B,C,D.*二人ずつ/);
});

test('each mathematics A correspondence module is registered and all its diagram stages render',async t=>{
 const {formulaCorrespondence}=await loadContent('formula-correspondence');
 const {default:Diagram}=await loadDisplay('StructureDiagram');
 const seen=new Set();let stages=0;
 for(const [name,exportName]of [['counting','mathACountingCorrespondence'],['probability','mathAProbabilityCorrespondence'],['geometry','mathAGeometryCorrespondence'],['space','mathASpaceCorrespondence'],['integer','mathAIntegerCorrespondence']]){
  const authored=(await loadContent('matha-'+name+'-correspondence'))[exportName];
  assert.ok(Object.keys(authored).length>0,name);
  for(const [slug,lesson]of Object.entries(authored)){
   assert.ok(!seen.has(slug),'duplicate correspondence '+slug);seen.add(slug);
   assert.ok(mathA.some(item=>item.slug===slug),slug+' has a real lesson');
   assert.deepEqual(formulaCorrespondence[slug],lesson,slug+' is connected to the lesson registry');
   for(const step of lesson.steps)if(step.diagram){
    assert.ok(step.diagram.kind.startsWith('ma-'+name+'-'),slug+' uses its authored diagram family');
    assert.ok(Number.isInteger(step.diagram.stage)&&step.diagram.stage>=0,slug);
    for(const reduce of [false,true]){
     const html=renderToStaticMarkup(React.createElement(Diagram,{...step.diagram,reduce}));
     assert.ok(html.trim(),slug+'/'+step.diagram.kind+'/'+step.diagram.stage);
     assert.doesNotMatch(html,/math-error|katex-error|NaN|Infinity|\$/,slug+' must render mathematical notation rather than raw delimiters');
     // Doubled operator/formatting commands can parse as a row break plus
     // letters. A legitimate array row starting with a variable (\\x) is valid.
     for(const [,tex]of html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)){
      assert.doesNotMatch(tex,/(?<!\\)\\\\(?:times|cdot|quad|qquad|longrightarrow|rightarrow|Rightarrow|Longrightarrow|frac|dfrac|tfrac|sqrt|left|right|begin|end|text|color|sum|prod|lim|log|sin|cos|tan|vec|overline|underline|mathbb|mathrm|ge|le|neq|in)\b/,slug+' has a doubled TeX command in its rendered diagram: '+tex);
     }
    }
    stages++;
   }
  }
 }
 assert.ok(stages>0);t.diagnostic(JSON.stringify({registeredLessons:seen.size,diagramStages:stages,renderedStates:stages*2}));
});

test('the posterior diagram starts with the physical balls, then weights each box before conditioning on red',async()=>{
 const {formulaCorrespondence}=await loadContent('formula-correspondence');
 const {default:Diagram}=await loadDisplay('StructureDiagram');
 const stages=formulaCorrespondence['ma-posterior-probability'].steps.map(({diagram})=>
  renderToStaticMarkup(React.createElement(Diagram,{...diagram,reduce:true})));
 const legend=stages[0].split('<figcaption')[1];
 const marks=[...legend.matchAll(/(<circle\b[^>]*>)<\/circle><\/svg>(赤玉|青玉)/g)];
 assert.deepEqual(marks.map(match=>match[2]),['赤玉','青玉']);
 const [redMark,blueMark]=marks.map(match=>match[1]);
 assert.notEqual(redMark,blueMark);

 const expected=[[[3,2],[2,3]],[[3,2],[4,6]],[[3,0],[4,0]],[[3,0],[4,0]]];
 assert.equal(stages.length,expected.length);
 for(const [stage,html] of stages.entries()){
  const diagram=html.split('</svg>')[0];
  const boxes=diagram.split(/<g data-box="[AB]">/).slice(1);
  const counts=boxes.map(box=>{
   const visible=[...box.matchAll(/<g\b[^>]*opacity:1[^>]*>(<circle\b[^>]*>)/g)].map(match=>match[1]);
   assert.ok(visible.every(mark=>mark===redMark||mark===blueMark));
   return [redMark,blueMark].map(color=>visible.filter(mark=>mark===color).length);
  });
  assert.deepEqual(counts,expected[stage]);
 }
});

test('the first posterior scene shows the draw and the contents of both boxes before asking about the red ball',async()=>{
 const slug='ma-posterior-probability';
 const {formulaCorrespondence}=await loadContent('formula-correspondence');
 const {default:Panel}=await loadDisplay('FormulaCorrespondence');
 const {MathText}=await loadDisplay('MathText');
 const {title,steps:[opening]}=formulaCorrespondence[slug];
 assert.doesNotMatch(title,/[？?]/);
 assert.match(opening.text,/どの玉も同じ確率/);
 assert.match(opening.question,/赤玉.*。.*箱 \$A\$.*[？?]/);
 const html=renderToStaticMarkup(React.createElement(Panel,{slug,data:formulaCorrespondence[slug]}));
 const position=text=>html.indexOf(renderToStaticMarkup(React.createElement(MathText,{text})));
 const setup=position(opening.text),diagram=html.indexOf('<figure'),end=html.indexOf('</figure>');
 assert.ok(setup>=0&&setup<diagram&&diagram<end&&end<position(opening.question));
});

test('the second probability-tree example and its diagram use three red and two blue balls',async()=>{
 const lesson=mathA.find(item=>item.slug==='ma-probability-tree'),example=lesson.examples[1];
 assert.match(example.prompt,/赤玉 \$3\$ 個、青玉 \$2\$ 個/);
 assert.match(example.prompt,/戻して/);assert.match(example.prompt,/色が異なる/);
 const balls=['red','red','red','blue','blue'];
 const ordered=balls.flatMap(first=>balls.map(second=>[first,second]));
 const successes=ordered.filter(([first,second])=>first!==second);
 assert.equal(ordered.length,25);assert.equal(successes.length,12);
 const steps=example.steps.map(step=>(step.text??'')+' '+(step.tex??'')).join('\n');
 assert.match(steps,/\\frac\{12\}\{25\}/);
 const {picture}=await loadDisplay('StepPicture');
 const html=renderToStaticMarkup(picture(example.steps.at(-1).drawing,lesson.slug));
 assert.ok(html);assert.doesNotMatch(html,/math-error|katex-error/);
 const formulas=[...html.matchAll(/data-tex="([^"]*)"/g)].map(match=>match[1]);
 assert.equal((html.match(/<path\b/g)??[]).length,6,'two first branches and four second branches');
 assert.deepEqual(formulas.filter(tex=>tex===String.raw`\dfrac35`||tex===String.raw`\dfrac25`),
  [String.raw`\dfrac35`,String.raw`\dfrac25`,String.raw`\dfrac35`,String.raw`\dfrac25`,String.raw`\dfrac35`,String.raw`\dfrac25`],
  'both first outcomes retain the same three-red/two-blue probabilities after replacement');
 assert.match(html,/赤・青/);assert.match(html,/青・赤/);
 assert.equal(formulas.filter(tex=>tex===String.raw`\dfrac6{25}`).length,2,'each disjoint path has probability 6/25');
 assert.ok(steps.includes(String.raw`\dfrac6{25}+\dfrac6{25}=\frac{12}{25}`),'sum agrees with independent enumeration');
 const guided=example.guidedIds.map(id=>exercises.find(question=>question.id===id));
 assert.ok(guided.every(question=>question?.family==='tree-union'));
});

const related=family=>exercises.filter(q=>q.lesson.startsWith('ma-')&&(q.family===family||q.family.endsWith('-'+family)));
const example=(slug,id)=>mathA.find(l=>l.slug===slug).examples.find(e=>e.id===id);

test('counting hints name the objects and constraints in the actual problem, including chapter copies',()=>{
 const digits=[...related('list-digits'),...related('even-digits')];
 assert.equal(digits.length,24);
 for(const q of digits){
  const cards=q.prompt.match(/数字 \$([\d,]+)\$/)[1].split(',').map(Number);
  assert.equal(q.hints[0].includes('$0$'),cards.includes(0),q.id);
  assert.ok(q.steps[0].text.includes(`残りは $${cards.length-1}$ 枚`),q.id);
 }
 const even=example("ma-changing-options","even-digits");
 const evenCards=even.steps[0].drawing.task.cards;
 const formed=evenCards.filter(a=>a!==0).flatMap(a=>evenCards.filter(b=>a!==b&&b%2===0).map(b=>10*a+b));
 assert.deepEqual(formed,[20,24,40,42,50,52,54]);
 assert.ok(even.prompt.includes(evenCards.join(",")));
 const listing=example('ma-listing','list-digits');
 assert.deepEqual(listing.steps[0].drawing.task.cards,[1,2,3]);
 assert.doesNotMatch(listing.steps[0].text,/0/);
 const books=related('arrange-method');
 assert.equal(books.length,12);
 for(const q of books){
  assert.doesNotMatch(q.hints[0],/発表|人/,q.id);
  assert.match(q.hints[0],/冊.*減/,q.id);
  const [,n,k]=q.prompt.match(/本 \$(\d+)\$ 冊から \$(\d+)\$ 冊/);
  const total=Array.from({length:+k},(_,i)=>n-i).reduce((a,b)=>a*b,1);
  assert.ok(q.answer.includes(String(total)),q.id);
 }
 for(const x of [example('ma-count-complement','nonadjacent'),...related('nonadjacent')]){
  assert.match(x.steps[0].text,/全体.*隣り合う.*引/,x.id);
 }
});

test('the warm-up repairs cover the actual math A entry questions and compare boundary cases',async()=>{
 const {warmupRepairsA}=await loadContent('warmup-repairs-a');
 const {lessonQuestionOrder}=await loadContent('lesson-question-order');
 const visible=mathA.flatMap(l=>lessonQuestionOrder(l,exercises.filter(q=>q.lesson===l.slug)).warmup);
 assert.equal(visible.length,15);
 assert.deepEqual(visible.filter(q=>q.id.includes('-fraction-1-')).map(q=>q.lesson),['ma-equally-likely']);
 assert.deepEqual(visible.filter(q=>q.id.includes('-division-prep-')).map(q=>q.lesson).sort(),['ma-quotient-remainder','ma-terminating-recurring']);
 for(const q of visible)assert.ok(warmupRepairsA[q.id],q.id);
 // The other thirty still need cards for earlier attempts and direct review links.
 assert.equal(Object.keys(warmupRepairsA).length,45);
 for(const id of Object.keys(warmupRepairsA)){
  const card=warmupRepairsA[id];
  assert.notEqual(card.check,exerciseById[id].prompt,id);
  assert.ok(card.title&&card.text&&card.check&&card.answer,id);
 }
 const boundary=exerciseById['ma-probability-check-ready-2-v1'];
 const reasoning=boundary.steps.map(s=>s.text).join('');
 assert.match(reasoning,/0,1,2.*\$0\$ 以上/);
 for(const pair of ['裏裏','裏表','表裏','表表'])assert.equal(reasoning.split(pair).length,2);
 const repair=warmupRepairsA[boundary.id];
 assert.match(repair.text,/裏裏、裏表、表裏、表表.*0,1,1,2/);
 assert.match(repair.check,/ちょうど \$0\$ 回.*少なくとも \$0\$ 回/);
 assert.match(exerciseById['ma-terminating-recurring-division-prep-1-v1'].answer,/0,1,2,3/);
});

test('ordered pairs and the single-face complement are explained before using independence terminology',async()=>{
 for(const q of [example('ma-equally-likely','sum-weight'),...related('sum-weight')]){
  assert.match(q.prompt,/影響しません/,q.id);
  assert.match(q.steps[0].text,/赤がどの目でも白.*等確率/,q.id);
 }
 const coin=example('ma-probability-complement','no-heads');
 assert.match(coin.prompt,/三回.*前の結果は次の出方に影響しません/);
 assert.equal(coin.steps[0].drawing.task.mode,"both-sides");
 const sequences=Array.from({length:8},(_,n)=>n.toString(2).padStart(3,"0"));
 assert.equal(sequences.filter(bits=>new Set(bits).size===2).length,6);
 assert.equal(coin.steps[0].tex,String.raw`1-\dfrac28=\dfrac34`);
 const {countingOperations}=await loadDisplay('../content/operations-a-counting');
 const scene=countingOperations['ma-independent-trials'];
 const rows=renderToStaticMarkup(scene.draw(1)).replace(/<g opacity="0">.*?<\/g>/g,'');
 const labels=[...rows.matchAll(/data-tex="(\d+)"/g)].map(m=>Number(m[1]));
 assert.deepEqual(labels,[1,2,3,4,5,6,2,4,6],'the first condition filters rows and leaves every column');
});

test('the triangle condition and the order of exterior points agree with all configurations',()=>{
 const triangle=[example('ma-triangle-sides-angles','triangle-existence'),...related('triangle-existence')];
 for(const q of triangle){
  const [,a,b,c]=q.prompt.match(/長さ \$(\d+),(\d+),(\d+)\$/).map(Number);
  const test=a+b-c;
  const comparison=test===0?'=':test>0?'>':'<';
  assert.ok(q.steps.at(-1).text.includes(`${a}+${b}${comparison}${c}`),q.id);
  assert.equal(q.steps.at(-1).text.includes('作れます'),test>0,q.id);
  if(test===0)assert.match(q.steps.at(-1).text,/一直線/);
 }
 for(const q of related('outer-ratio')){
  const [,side,a,b]=q.prompt.match(/\$([AB])\$ 側.*AF:FB=(\d+):(\d+)/);
  assert.equal(q.answer.startsWith('あり得ます'),side==='B'?+a>+b:+a<+b,q.id);
 }
 for(const q of related('corner-section')){
  assert.doesNotMatch(q.prompt,/延長/,q.id);
  assert.match(q.prompt,/一辺.*立方体.*頂点 \$A\$ から出る三辺.*AB,AD,AE.*中点を順に.*P,Q,R.*三点/,q.id);
 }
 for(const q of related('parallel-section')){
  assert.doesNotMatch(q.prompt,/延長/,q.id);
  assert.match(q.prompt,/ABCD.*EFGH.*AE,BF,CG,DH.*縦の四辺の中点/,q.id);
 }
});

test('the same two circles are used for both tangent lengths, through diagram and examples',async()=>{
 const {commonTangentPair}=await loadContent('matha-geometry-figures');
 const {geometryStructureData}=await loadDisplay('MathAGeometryStructure');
 const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 for(const [i,expected] of [Math.sqrt(21),3].entries()){
  const shape=commonTangentPair(Boolean(i));
  const {O,P,T,U,H}=geometryStructureData('ma-geometry-common',i?3:2).points;
  assert.deepEqual({O,P,T,U},{O:shape.O,P:shape.P,T:shape.T,U:shape.U});
  assert.ok(Math.abs(dist(O,T)-3)<1e-9&&Math.abs(dist(P,U)-1)<1e-9);
  assert.equal(dist(O,P),5);
  assert.ok(Math.abs(dist(O,H)-(i?4:2))<1e-9);
  assert.ok(Math.abs(dist(T,U)-expected)<1e-9&&Math.abs(dist(H,P)-expected)<1e-9);
  const q=example('ma-common-tangents',i?'internal-common':'external-common');
  assert.match(q.prompt,/\$5,3\$.*OP=10/);
  assert.ok(q.steps.at(-1).text.endsWith(i?'=6$ です。':String.raw`=4\sqrt6$ です。`));
 }
});

test('each integer answer is complete, including when the lower bound is not an attainable minimum',()=>{
 const all=[...related('nonnegative-solutions'),...related('positive-solutions')];
 assert.equal(all.length,24);
 let strict=0;
 for(const q of all){
  const c=Number(q.prompt.match(/2x\+3y=(\d+)/)[1]);
  const lower=q.prompt.includes('非負整数')?0:1;
  const expected=[];
  for(let y=lower;y<=c;y++)for(let x=lower;x<=c;x++)if(2*x+3*y===c)expected.push([x,y]);
  const found=[...q.answer.matchAll(/\((\d+),(\d+)\)/g)].map(m=>[Number(m[1]),Number(m[2])]);
  assert.deepEqual(found,expected,q.id);
  assert.doesNotMatch(q.hints[0],/最小値/,q.id);
  assert.ok(q.hints[0].includes(String.raw`x\geqq ${lower}`),q.id);
  assert.equal(q.steps[0].tex,String.raw`${lower}\leqq y\leqq${Math.floor((c-2*lower)/3)}`);
  if(expected.every(([x])=>x>lower))strict++;
 }
 assert.ok(strict>0);
 const help=mathA.find(l=>l.slug==='ma-prime-factorization').supplements.find(s=>s.id==='divisor-count');
 assert.match(help.text,/36,18,9.*9=3\\times3/);
 assert.match(help.answer,/30,15.*15=3\\times5/);
});

test('the moving Ceva drawing agrees with all three area ratios, including between stops',async()=>{
 const {geometryOperations}=await loadDisplay('../content/operations-a-geometry');
 const scene=geometryOperations['ma-ceva'];
 const det=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const area=(a,b,c)=>Math.abs(det(a,b,c))/2;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
 for(let tick=0;tick<=20;tick++){
  const t=3+tick/20;
  const html=renderToStaticMarkup(scene.draw(t));
  const [a,b,c]=html.match(/<polygon points="([^"]+)" fill="none"/)[1].split(' ').map(pair=>pair.split(',').map(Number));
  const [d,p,e,f]=[...html.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)].map(m=>[+m[1],+m[2]]);
  for(const [vertex,foot] of [[a,d],[b,e],[c,f]])near(det(vertex,p,foot),0);
  const X=area(p,a,b),Y=area(p,c,a),Z=area(p,b,c);
  near(area(a,b,d)-area(p,b,d),X);
  near(area(a,c,d)-area(p,c,d),Y);
  near(dist(b,d)/dist(d,c),X/Y);
  near(dist(c,e)/dist(e,a),Z/X);
  near(dist(a,f)/dist(f,b),Y/Z);
  near(X+Y+Z,area(a,b,c));
  if(t===3){
   near(X/Y,2/3);near(Z/X,3/4);near(Y/Z,2);
  }
  const strokes=[...html.matchAll(/<line x1="[^"]+" y1="([^"]+)"/g)].filter(m=>Number(m[1])>174);
  if(t===3||t===4)assert.equal(strokes.length,t===4?6:0);
  assert.equal(html.includes('data-tex="=1"'),t===4);
 }
});

test('the new chapter decisions have distinct practice and review wording while preserving their families',()=>{
 const list=[];
 for(const lesson of mathA.filter(l=>l.practiceGroups)){
  const practice=exercises.filter(q=>q.lesson===lesson.slug&&q.stage==="practice");
  for(const group of lesson.practiceGroups){
   const items=practice.filter(q=>group.exerciseIds.includes(q.id));
   assert.deepEqual(items.map(q=>q.id),group.exerciseIds);
   assert.notEqual(items[0].family,items[1].family,group.title);
   list.push([lesson.slug,items[0].family]);
  }
 }
 assert.equal(list.length,18);
 for(const [slug,family] of list){
  const copies=exercises.filter(q=>q.lesson===slug&&q.family===family);
  const first=copies.find(q=>q.stage==='practice'),review=copies.find(q=>q.stage==='review');
  assert.ok(first&&review,family);
  assert.notEqual(first.prompt,review.prompt);
  assert.notEqual(first.answer,review.answer);
  for(const q of [first,review]){
   assert.equal(q.repair,family);
   assert.equal(q.kind,'paper');
   assert.ok(!exercises.some(other=>other.lesson!==slug&&other.prompt===q.prompt),q.id);
  }
 }
});
test('two breads and two drinks make four single choices and four distinct sets',async()=>{
 const {countingOperations}=await loadDisplay('../content/operations-a-counting');
 const operation=countingOperations["ma-sum-product"];
 const frames=operation.frames.map((_,i)=>renderToStaticMarkup(operation.draw(i)));
 const labels=svg=>Array.from(svg.matchAll(/data-item="([^"]+)" data-number="(\d+)"/g),m=>m[1]+m[2]).sort();
 const sets=svg=>[...svg.matchAll(/<rect data-set="([^"]+)"[^>]+opacity="([^"]+)"/g)]
  .filter(m=>Number(m[2])>.99).map(m=>m[1]);
 const singles=["パン1","パン2","飲み物1","飲み物2"];
 assert.deepEqual(labels(frames[0]),singles);
 assert.deepEqual(labels(frames.at(-1)),singles.flatMap(name=>[name,name]));
 assert.deepEqual(frames.map(sets),[[],["1,1","1,2"],["1,1","1,2","2,1","2,2"]]);
 assert.ok(operation.frames[0].includes("2+2=4"));
 assert.ok(operation.frames.at(-1).includes("2\\times2=4"));
});
