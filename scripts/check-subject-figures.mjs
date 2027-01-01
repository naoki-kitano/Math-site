import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadDisplay,catalogue as displayCatalogue} from './test-display-module.mjs';

const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const {chromium}=require('playwright');
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000';
const output=process.env.MATHCANVAS_SCREENSHOTS;
const {default:Answer}=await loadDisplay('ExerciseAnswerDiagram');
const {picture}=await loadDisplay('StepPicture');
const {StillIllustrations}=await loadDisplay('DiagramLayout');
const {MathText}=await loadDisplay('MathText');
const {exercises,lessons}=displayCatalogue;
export async function checkSubjectFigures({subject,prefix,slug,representatives}){
const {default:Example}=await loadDisplay('ExampleDiagram');
const cases=exercises.filter(e=>e.lesson.startsWith(prefix)).flatMap(exercise=>{
 const html=renderToStaticMarkup(React.createElement(Answer,{exercise}));
 return html?[{id:exercise.id,prompt:exercise.prompt,html}]:[];
});
const answerCount=cases.length;
for(const lesson of lessons.filter(l=>l.subject===subject))lesson.examples.forEach((example,index)=>{
 // A lesson may still have a standalone illustration. Cover those steps
 // as well as the drawings which now travel with the mathematical argument.
 if(!example.steps.some(s=>s.drawing)){
  const html=renderToStaticMarkup(React.createElement(Example,{slug:lesson.slug,index,exampleId:example.id}));
  if(html)cases.push({id:lesson.slug+'-example-'+index,prompt:example.prompt,html});
 }
 example.steps.forEach(({drawing},j)=>{
  if(!drawing)return;
  const id=lesson.slug+'-example-'+index+'-step-'+(j+1);
  const html=renderToStaticMarkup(React.createElement(StillIllustrations.Provider,{value:true},picture(drawing,id)));
  assert.ok(html.length>0,'Missing drawing '+id);
  cases.push({id,prompt:example.prompt,html});
 });
});
assert.ok(cases.length>answerCount,'Worked examples must be rendered too');
assert.ok(answerCount>0,'Exercise answer figures must be present');
const response=await fetch(base+'/learn/'+slug+(process.env.MATHCANVAS_STATIC==='1'?'.html':''));
assert.ok(response.ok);
const source=await response.text();
const styles=[...source.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m=>new URL(m[1],base+'/').href);
assert.ok(styles.length>=1,'Use the actual site styles');
const cssSnapshots=await Promise.all(styles.map(async url=>({url,css:await (await fetch(url,{headers:{Accept:'text/css'}})).text()})));
assert.ok(cssSnapshots.every(s=>!s.css.startsWith('import ')),'Stylesheets must contain CSS, not development modules');
const html='<!doctype html><html lang="ja"><head><meta charset="utf-8">'+styles.map(href=>`<link rel="stylesheet" href="${href}">`).join('')+'</head><body><main class="wrap focused-layout"><div class="lesson-body">'+cases.map(c=>`<section class="block"><article class="question"><h3>${renderToStaticMarkup(React.createElement(MathText,{text:c.prompt}))}</h3><div class="feedback" data-answer-id="${c.id}">${c.html}</div></article></section>`).join('')+'</div></main></body></html>';
if(output)await mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.MATHCANVAS_BROWSER??'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const results=[];
try{
 for(const width of [320,390,1100]){
  const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});
  for(const {url,css} of cssSnapshots)await page.route(url,route=>route.fulfill({status:200,contentType:'text/css',body:css}));
  const auditUrl=new URL('/__'+prefix+'figures__',base).href;
  await page.route(auditUrl,route=>route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:html}));
  const runtime=[],fontFailures=[];
  page.on('pageerror',e=>runtime.push(e.message));
  page.on('response',r=>{if(/\.woff2?(\?|$)/.test(r.url())&&!r.ok())fontFailures.push(r.url());});
  await page.goto(auditUrl,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  const issues=await page.evaluate(()=>{
   const id=el=>el.closest('[data-answer-id]')?.getAttribute('data-answer-id');
   const bars=[...document.querySelectorAll('[data-answer-id] *')].filter(el=>el instanceof HTMLElement&&el.clientHeight&&el.clientWidth&&((/auto|scroll/.test(getComputedStyle(el).overflowX)&&el.scrollWidth>el.clientWidth+1)||(/auto|scroll/.test(getComputedStyle(el).overflowY)&&el.scrollHeight>el.clientHeight+1))).map(el=>({id:id(el),class:el.className}));
   // SVG labels use native MathML when supported. A hidden HTML copy
   // has a zero rectangle at the page origin, outside every diagram.
   const painted=root=>[...root.querySelectorAll('.katex-html>.base,.katex-mathml semantics>:first-child')].filter(el=>{
    const math=el.closest('.katex-mathml');
    return (!math||getComputedStyle(math).position==='static')&&el.getClientRects().length;
   });
   const outside=[...document.querySelectorAll('[data-answer-id]')].flatMap(painted).filter(el=>{
    if(el.closest('.sr-only'))return false;
    const r=el.getBoundingClientRect(),b=el.closest('[data-answer-id]').getBoundingClientRect();
    return r.left<b.left-2||r.right>b.right+2;
   }).map(el=>({id:id(el),tex:el.closest('[data-tex]')?.getAttribute('data-tex')}));
   const raw=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
   while((n=walker.nextNode()))if(!n.parentElement.closest('.katex,script,style')&&/\$|\\[A-Za-z]+/.test(n.textContent))raw.push({id:id(n.parentElement),text:n.textContent});
   const clippedLabels=[...document.querySelectorAll('[data-answer-id] foreignObject')].flatMap(box=>{
    if(getComputedStyle(box).overflow==='visible')return [];
    const b=box.getBoundingClientRect();return painted(box).filter(el=>{const r=el.getBoundingClientRect();return r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2;}).map(el=>({id:id(el),tex:el.closest('[data-tex]')?.getAttribute('data-tex')}));
   });
   return {bars,outside,raw,clippedLabels,mathErrors:document.querySelectorAll('.math-error,.katex-error').length,pageOverflow:document.documentElement.scrollWidth>innerWidth+1,fonts:{main:document.fonts.check('16px KaTeX_Main'),math:document.fonts.check('16px KaTeX_Math')}};
  });
  results.push({width,cases:cases.length,...issues,runtime,fontFailures});
  if(output){
   for(const prefix of representatives){const c=cases.find(c=>c.id.startsWith(prefix));if(c)await page.locator(`[data-answer-id="${c.id}"]`).screenshot({path:`${output}/${c.id}-${width}.png`});}
  }
  await page.close();
 }
 const report={answerCount,exampleStates:cases.length-answerCount,ids:cases.map(c=>c.id),results};
 if(output)await writeFile(output+'/results.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify(report));
 for(const r of results){assert.equal(r.pageOverflow,false);assert.equal(r.mathErrors,0);for(const key of ['bars','outside','raw','clippedLabels','runtime','fontFailures'])assert.deepEqual(r[key],[],`${r.width}: ${key}`);assert.ok(r.fonts.main&&r.fonts.math);}
}finally{await browser.close();}
}
