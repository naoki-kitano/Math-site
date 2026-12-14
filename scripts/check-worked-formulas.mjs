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
function collect(item,source) {
  for(const [index,step] of item.steps.entries()){
    // Transfers draw the two expressions in a different layout.
    if(!step.tex || step.transfer)continue;
    if(!blocks.has(step.tex))blocks.set(step.tex,[]);
    blocks.get(step.tex).push({source,step:index+1});
  }
}
for(const q of questionBank)collect(q,q.id);
for(const lesson of lessons)lesson.examples.forEach((ex,i)=>collect(ex,lesson.slug+' example '+(i+1)));
assert.ok(blocks.size,'Empty worked formula collection');

const env=process.env,engine=env.MATHCANVAS_ENGINE??'chromium';
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const [width,height]=(env.MATHCANVAS_VIEWPORT??'320x568').split('x').map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const samples=[...blocks.keys()],failures=[];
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
    const markup=batch.map(tex=>renderToStaticMarkup(React.createElement(Formula,{tex,display:true}))).join('');
    const result=await slot.evaluate(async(root,html)=>{
      root.innerHTML=html;
      const box=root.getBoundingClientRect();
      await document.fonts.ready;
      return Array.from(root.children,el=>{
        const bases=el.querySelectorAll('.katex-html > .base');
        if(!bases.length || el.classList.contains('math-error'))return {error:'Missing formula'};
        const bounds=Array.from(bases,node=>node.getBoundingClientRect());
        const left=Math.min(...bounds.map(b=>b.left));
        const right=Math.max(...bounds.map(b=>b.right));
        const over=Math.ceil(Math.max(box.left-left,right-box.right));
        if(right<=left)return {error:'Empty formula'};
        return over>1?{error:'Outside the answer column',over}:null;
      });
    },markup);
    assert.equal(result.length,batch.length,'Lost display formula');
    measured+=result.length;
    result.forEach((error,i)=>{
      if(error)failures.push({...error,tex:batch[i],where:blocks.get(batch[i])});
    });
  }
}finally{
  await browser.close();
}
const summary={engine,width,height,available,measured,flagged:failures.length};
console.log(summary);
if(env.MATHCANVAS_AUDIT_OUTPUT){
  const out=env.MATHCANVAS_AUDIT_OUTPUT;
  await mkdir(out,{recursive:true});
  await writeFile(out+'/worked-'+engine+'-'+width+'.json',JSON.stringify({...summary,failures},null,2));
}
assert.equal(measured,samples.length);
assert.deepEqual(failures.slice(0,5),[]);
