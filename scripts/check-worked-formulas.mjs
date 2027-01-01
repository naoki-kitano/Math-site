// A gathered or aligned expression is one unbreakable KaTeX box. It can
// protrude into the margin without producing a document scrollbar. Run this
// quick screen before the full lesson, question and recovery walks.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {catalogue,loadDisplay} from './test-display-module.mjs';

const {Formula}=await loadDisplay('MathText');
const {lessons,questionBank}=catalogue;
const blocks=new Map();
function collect(item,source,example) {
  for(const [index,step] of item.steps.entries()){
    // Transfers draw the two expressions in a different layout.
    if(!step.tex || step.transfer)continue;
    if(!blocks.has(step.tex))blocks.set(step.tex,[]);
    blocks.get(step.tex).push({source,step:index+1,example});
  }
}
for(const q of questionBank)collect(q,q.id);
for(const lesson of lessons)lesson.examples.forEach((ex,i)=>collect(ex,lesson.slug+' example '+(i+1),{slug:lesson.slug,index:i}));
assert.ok(blocks.size,'Empty worked formula collection');

const env=process.env,engine=env.MATHCANVAS_ENGINE??'chromium';
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const [width,height]=(env.MATHCANVAS_VIEWPORT??'320x568').split('x').map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const samples=[...blocks.keys()],failures=[],rechecked=[],candidates=[];

// Apply the same tolerance in the narrow answer slot and in a live example.
// A wider example is no evidence that a formula also fits in an answer.
async function measure(root,{html,tex}){
  if(html)root.innerHTML=html;
  const elements=html?Array.from(root.children):Array.from(root.querySelectorAll('.formula.display[data-tex]'))
    .filter(el=>el.dataset.tex===tex&&el.getBoundingClientRect().width);
  await document.fonts.ready;
  return elements.map(el=>{
    const column=html?root:el.closest('.step')??el.parentElement;
    const box=column.getBoundingClientRect();
    const bases=el.querySelectorAll('.katex-html > .base');
    if(!bases.length || el.classList.contains('math-error'))return {error:'Missing formula'};
    const bounds=Array.from(bases,node=>node.getBoundingClientRect());
    const left=Math.min(...bounds.map(b=>b.left));
    const right=Math.max(...bounds.map(b=>b.right));
    const over=Math.ceil(Math.max(box.left-left,right-box.right));
    if(right<=left)return {error:'Empty formula'};
    if(over>1)return {error:'Outside the answer column',over};
    return html?null:{width:box.width,clearance:-over};
  });
}

async function readExample(page,ext,tex,{slug,index}){
  const anchor=index?'example-'+(index+1):'examples';
  await page.goto(base+'/learn/'+slug+ext+'#'+anchor,{waitUntil:'domcontentloaded'});
  const panel=page.locator('.task-pane[data-task-pane="example-'+index+'"]:visible');
  await panel.waitFor();
  for(let i=0;i<30&&await panel.isVisible();i++){
    const found=await panel.evaluate(measure,{tex});
    if(found.length)return found.find(item=>item.error)??found[0];
    const next=panel.locator('.step-next:visible').last();
    if(!await next.count())break;
    await next.click();
  }
  return {error:'Expected formula not found in example'};
}

let available,measured=0;
try{
  const page=await browser.newPage({
    ...(width<760?devices['iPhone 13']:{}),viewport:{width,height},
    deviceScaleFactor:1,locale:'ja-JP',reducedMotion:'reduce',
  });
  // Keep the page's actual column, padding, fonts and step styles. The
  // tab is private to this check. No real student history is used.
  const example=questionBank.find(q=>q.lesson==='circle-equation'&&q.kind==='paper'&&q.stage==='guided'&&!q.steps[0].drawing);
  assert.ok(example,'No paper answer available for the measurement');
  const ext=env.MATHCANVAS_STATIC==='1'?'.html':'';
  await page.goto(base+'/learn/'+example.lesson+ext+'?exercise='+example.id+'#return-question',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(id=>{
    const next=document.querySelector('#return-question [data-question-id="'+id+'"] .step-next');
    return next && Object.keys(next).some(k=>k.startsWith('__reactProps$'));
  },example.id);
  await page.locator('#return-question .step-next:visible').click();
  const slot=page.locator('#return-question .feedback .step:visible').first();
  await slot.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  available=await slot.evaluate(el=>el.clientWidth);
  assert.ok(available>0 && available<=width,'No measurable answer slot');
  for(let start=0;start<samples.length;start+=60){
    const batch=samples.slice(start,start+60);
    const markup=batch.map(tex=>renderToStaticMarkup(React.createElement(Formula,{tex,display:true,equations:!tex.includes("\\cancel{")}))).join('');
    const result=await slot.evaluate(measure,{html:markup});
    assert.equal(result.length,batch.length,'Lost display formula');
    measured+=result.length;
    result.forEach((error,i)=>{
      if(!error)return;
      const tex=batch[i],where=blocks.get(tex);
      if(error.over&&where.every(ref=>ref.example))candidates.push({tex,where,over:error.over});
      else failures.push({...error,tex,where});
    });
  }
  // Only example-only expressions can be wider than the question column.
  // Check every affected example at its own address and in its real step.
  for(const {tex,where,over} of candidates){
    for(const ref of where){
      const result=await readExample(page,ext,tex,ref.example);
      if(result.error)failures.push({...result,tex,where:[ref]});
      else rechecked.push({source:ref.source,step:ref.step,narrowOver:over,...result});
    }
  }
}finally{
  await browser.close();
}
const summary={engine,width,height,available,measured,liveExamples:rechecked.length,flagged:failures.length};
console.log(summary);
if(env.MATHCANVAS_AUDIT_OUTPUT){
  const out=env.MATHCANVAS_AUDIT_OUTPUT;
  await mkdir(out,{recursive:true});
  await writeFile(out+'/worked-'+engine+'-'+width+'.json',JSON.stringify({...summary,rechecked,failures},null,2));
}
assert.equal(measured,samples.length);
assert.deepEqual(failures.slice(0,5),[]);
