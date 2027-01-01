import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadContent} from '../scripts/content-module.mjs';
import {loadDisplay,loadOperations} from '../scripts/test-display-module.mjs';

const {lessons,exercises,exerciseById,pairedReviews}=await loadContent('lessons');
const {default:Diagram}=await loadDisplay('JuniorQuestionDiagram');
const {lessonOperations:scenes}=await loadOperations();
const draw=(slug,time)=>renderToStaticMarkup(scenes['jr-'+slug].draw(time));
const labels=html=>Array.from(html.matchAll(/data-tex="([^"]+)"/g),m=>m[1]);
const figure=exercise=>renderToStaticMarkup(React.createElement(Diagram,{exercise}));

test('junior question figures have the correct givens on initial practice, retry and chapter copies',()=>{
 const illustrated=exercises.filter(e=>e.juniorDiagram&&e.stage!=="guided");
 assert.equal(illustrated.length,14);
 for(const q of illustrated.filter(e=>e.lesson!=='jr-geometry-check')){
  const copy=exerciseById['jr-geometry-check-'+q.id];
  assert.ok(copy&&['practice','review'].includes(q.stage)&&q.stage===copy.stage);
  assert.equal(copy.prompt,q.prompt);
  const html=figure(q),data=q.juniorDiagram;
  assert.equal(figure(copy),html);
  assert.match(html,/role="img" aria-label="[^"]+"/);
  assert.doesNotMatch(html,/math-error|NaN|Infinity/);
  const tex=labels(html);
  if(data.kind==='parallel'){
   const n=data.angle;
   assert.deepEqual(tex,[n+'^\\circ','x','y']);
   assert.ok(q.answer.includes((n<90?'x':'y')+'='+n+'^\\circ'));
   assert.ok(q.answer.includes('='+ (180-n)+'^\\circ'));
  }else if(data.kind==='circle'){
   assert.deepEqual(tex,['A','B','C','P','O',data.angle+'^\\circ']);
   assert.match(q.answer,/\\angle APB=/);
   assert.ok(q.answer.includes('='+data.angle/2+'^\\circ'));
  }else if(data.kind==='square-gap'){
   assert.deepEqual(tex,['a','b','\\alpha','\\beta','\\beta','c','c','c','c','a','b']);
   assert.doesNotMatch(html,/c\^2|a\^2|b\^2/);
   assert.equal((html.match(/d="M0 0H54L0 72Z"/g)??[]).length,8);
   assert.ok(q.steps[0].text.includes('180^\\circ-(\\alpha+\\beta)=90^\\circ'));
   assert.ok(q.steps[1].text.includes('同じ枠から同じ4枚'));
  }else{
   const {base,height,slant}=data;
   assert.deepEqual(tex,[base,height,slant].map(String));
   assert.match(html,/stroke-dasharray="4 4"/);
   assert.match(html,/h10 v10/);
   assert.ok(slant>height&&Math.sqrt(slant**2-height**2)<base);
   assert.ok(q.answer.includes('$'+base*height/2+'\\,\\mathrm{cm}^2$'));
  }
 }
 assert.equal(figure(exerciseById['jr-area-volume-area-2-v1']),'');
});

test('the length comparison draws the same frame with the actual ratio, without printing the result',()=>{
 const guided=exerciseById['jr-pythagoras-area-proof-1-v1'];
 const retry=pairedReviews.get('jr-geometry-check-jr-pythagoras-area-proof-4-v1');
 assert.deepEqual(labels(figure(guided)),['a','b','c','a','b']);
 const html=figure(retry);
 assert.deepEqual(labels(html),['2','b','5','2','b']);
 assert.doesNotMatch(html,/math-error|NaN|Infinity/);
 const tiles=[...html.matchAll(/d="M0 0H([\d.]+)L0 ([\d.]+)Z"/g)];
 assert.equal(tiles.length,8);
 for(const [,a,b] of tiles){
  assert.equal(Number(a)+Number(b),126);
  assert.ok(Math.abs(Number(a)/Math.hypot(a,b)-2/5)<1e-10);
 }
});

test('no obsolete labels in changing products, simultaneous equations or radicals',()=>{
 assert.deepEqual(labels(draw('expansion',0)),['x+2','x+1']);
 assert.deepEqual(labels(draw('expansion',1)),['x','2','x+1']);
 assert.deepEqual(labels(draw('expansion',2)),['x','2','x','1','x^2','2x','x','2']);
 assert.deepEqual(labels(draw('simultaneous',1)),['x','x','+','=']);
 assert.deepEqual(labels(draw('simultaneous',2)),['x','=','x','=']);
 assert.deepEqual(labels(draw('root-calculation',1)),['3','3','3','3','2\\sqrt{3}']);
 assert.deepEqual(labels(draw('quadratic-equation',1)),['x-3','x+2','x=3','0']);
 assert.deepEqual(labels(draw('quadratic-equation',2)),['x-3','x+2','x=-2','0']);
});

test('Pythagorean proof and congruence labels stay in the outer coordinate system',()=>{
 const squares=draw('pythagoras',3);
 // WebKit can leave HTML inside an SVG group at the untranslated position.
 const matches=Array.from(squares.matchAll(/<foreignObject x="([^"]+)" y="([^"]+)" width="([^"]+)"[^>]*>.*?data-tex="([^"]+)"/g));
 const x=Object.fromEntries(matches.map(([,left,,w,tex])=>[tex,Number(left)+Number(w)/2]));
 assert.ok(x['c^2']>14&&x['c^2']<140);
 assert.equal(x['a^2'],166+54/2);
 assert.equal(x['b^2'],166+54+72/2);
 // Length b labels the right edge. The area sits inside the square.
 for(const t of [2,2.5,3]){
  const right=97+(166-97)*(t-2)+126;
  const board=draw('pythagoras',t);
  const tag=Array.from(board.matchAll(/<foreignObject x="([^"]+)" y="([^"]+)" width="([^"]+)"[^>]*>.*?data-tex="([^"]+)"/g)).find(m=>m[4]==='b');
  assert.ok(Number(tag[1])>right&&Number(tag[1])+Number(tag[3])<320);
  assert.ok(board.includes(`M${right} 76v72`));
 }
 assert.deepEqual(labels(draw('geometry-check',2)),['A,D','B,E','C,F']);
 const lead=lessons.find(l=>l.slug==='jr-geometry-check').examples[0];
 assert.match(lead.prompt,/ABC\\equiv\\triangle DEF/);
 assert.ok(lead.steps.at(-1).text.includes('=45^\\circ'));
 assert.equal(exerciseById[lead.guidedIds[0]].family,'jr-angles-triangle');
});

test('the three solids separate, turn into congruent copies, and reassemble; the argument stays specific to a cube',()=>{
 const area=t=>draw('area-volume',t);
 assert.deepEqual(labels(area(0)),['h','b']);
 assert.deepEqual(labels(area(2)),['h','b']);
 const positions=t=>Array.from(area(t).matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g),m=>m.slice(1).map(Number));
 for(const t of [3,4,5,6]){
  assert.equal(positions(t).length,3);
  assert.equal(new Set(positions(t).map(String)).size,t===3||t===6?1:3);
 }
 // The projection of every face should match after translating each apex to (0,0).
 const byShape=area(5).split(/data-pyramid="\d"/).slice(1).map((part,i)=>{
  const [x,y]=positions(5)[i];
  const vertices=[...part.matchAll(/<polygon points="([^"]+)"/g)].flatMap(m=>m[1].split(' '));
  return [...new Set(vertices.map(p=>{
   const [u,v]=p.split(',').map(Number);
   return [Math.round((u-x)*1000),Math.round((v-y)*1000)].join(',');
  }))].sort();
 });
 assert.equal(byShape[0].length,5);
 assert.deepEqual(byShape[0],byShape[1]);assert.deepEqual(byShape[1],byShape[2]);
 assert.ok(labels(area(6)).includes('a^2'));
 assert.match(scenes['jr-area-volume'].frames.at(-1),/この形の角錐/);
});

test('the given angle stays visible before the unknown angle is filled in',async()=>{
 const {StraightAngle}=await loadDisplay('CoordinateWalk');
 const ex=lessons.find(l=>l.slug==="jr-geometry-check").examples.find(e=>e.id==="straight");
 for(const [item,side,given,answer] of [[ex,"left",125,55],[exerciseById[ex.guidedIds[0]],"right",68,112]]){
  const {kind,task}=item.steps.find(s=>s.drawing).drawing;
  assert.equal(kind,'straight-angle');
  assert.deepEqual(task,{side,angle:given});
  const show=hideAnswer=>labels(renderToStaticMarkup(React.createElement(StraightAngle,{task,hideAnswer})));
  const deg=v=>v+'^\\circ';
  assert.deepEqual(show(true),['A','B','C','D',deg(given)]);
  assert.deepEqual(show(false).slice(4),side==='left'?[deg(given),deg(answer)]:[deg(answer),deg(given)]);
  assert.ok(item.prompt.includes((side==='left'?'ABD':'DBC')+'='+deg(given)));
  assert.ok(item.steps.at(-1).text.includes('='+deg(answer)));
 }
});
