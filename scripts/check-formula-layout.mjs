import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {installPictureWait} from './picture-ready.mjs';
import {appendFile,mkdir,readFile} from 'node:fs/promises';
const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const inventory=process.env.MATHCANVAS_LESSON_INVENTORY;
const {formulaCorrespondence}=inventory?JSON.parse(await readFile(inventory,'utf8')):await (await import('./content-module.mjs')).loadContent('formula-correspondence');
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000',staticMode=process.env.MATHCANVAS_STATIC==='1';
const output=process.env.MATHCANVAS_SCREENSHOTS;
const slugFilter=process.env.MATHCANVAS_SLUGS?.split(',');
const widths=(process.env.MATHCANVAS_WIDTHS??'1100,390,320').split(',').map(Number);
if(output)await mkdir(output,{recursive:true});
const executablePath=process.env.MATHCANVAS_BROWSER??(engine==='chromium'?'/usr/bin/chromium':undefined);
const browser=await require('playwright')[engine].launch({executablePath,headless:true});
let states=0;const failures=[];
try{
 for(const width of widths){
  const mobile=engine==='webkit'&&width<=600;
  const page=await browser.newPage({viewport:{width,height:width===320?568:width===390?844:1000},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  await page.addInitScript(installPictureWait);
  page.on('pageerror',e=>failures.push({width,error:e.message}));
  for(const slug of Object.keys(formulaCorrespondence).filter(slug=>!slugFilter||slugFilter.includes(slug))){
   const firstIssue=failures.length;
   await page.goto(`${base}/learn/${slug}${staticMode?'.html':''}#basics`,{waitUntil:'domcontentloaded'});
   const panel=page.locator('[data-formula-lesson]');await panel.waitFor();
   await page.waitForFunction(()=>{const b=document.querySelector('[data-formula-lesson] button');return b&&Object.keys(b).some(k=>k.startsWith('__reactProps$'));});
   await page.evaluate(()=>document.fonts.ready);
   for(let stage=0;stage<formulaCorrespondence[slug].steps.length;stage++){
    if(stage)await panel.getByRole('button',{name:'次へ',exact:true}).click();
    await page.waitForFunction(expected=>Number(document.querySelector('[data-formula-lesson]')?.getAttribute('data-stage'))===expected,stage);
    assert.equal(await panel.getAttribute('data-stage'),String(stage),slug+' stage');
    await page.evaluate(()=>window.waitForVisiblePictures());
    await page.evaluate(()=>document.fonts.ready);
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
    const issues=await panel.evaluate(panel=>{
     const bars=[...panel.querySelectorAll('*')].filter(el=>{
      if(!(el instanceof HTMLElement)||!el.clientHeight||!el.clientWidth)return false;
      const css=getComputedStyle(el);
      return (/auto|scroll/.test(css.overflowX)&&el.scrollWidth>el.clientWidth+1)||(/auto|scroll/.test(css.overflowY)&&el.scrollHeight>el.clientHeight+1);
     }).map(el=>({class:el.className,tex:el.dataset.tex}));
     const mathBoxes=container=>[...container.querySelectorAll('.katex')].flatMap(katex=>{
      const html=katex.querySelector('.katex-html');
      return html?.getClientRects().length?[...html.querySelectorAll(':scope > .base')]:[...katex.querySelectorAll('.katex-mathml > math')];
     }).filter(node=>node.getClientRects().length);
     const clipped=mathBoxes(panel).filter(el=>{
      if(el.closest('.formula-flight,.sr-only'))return false;
      const box=el.closest('.formula-transfer,.formula-correspondence-lines,.structure-diagram,.math3-structure-diagram')?.getBoundingClientRect();if(!box)return false;
      const r=el.getBoundingClientRect();return r.left<box.left-2||r.right>box.right+2;
     }).map(el=>el.closest('[data-tex]')?.getAttribute('data-tex'));
     const clippedLabels=[...panel.querySelectorAll('foreignObject')].flatMap(box=>{
      if(getComputedStyle(box).overflow==='visible')return [];
      const b=box.getBoundingClientRect();
      return mathBoxes(box).filter(el=>{const r=el.getBoundingClientRect();return r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2;}).map(el=>({tex:el.closest('[data-tex]')?.getAttribute('data-tex'),box:{width:b.width,height:b.height}}));
     });
     return {bars,clipped,clippedLabels,mathErrors:panel.querySelectorAll('.math-error,.katex-error').length,pageOverflow:document.documentElement.scrollWidth>innerWidth+1};
    });
    if(issues.bars.length||issues.clipped.length||issues.clippedLabels.length||issues.mathErrors||issues.pageOverflow)failures.push({slug,width,stage,...issues});
    if(output)await panel.screenshot({path:`${output}/${slug}-${width}-${stage}.png`});
    states++;
   }
   if(process.env.MATHCANVAS_LAYOUT_LOG)await appendFile(process.env.MATHCANVAS_LAYOUT_LOG,JSON.stringify({width,slug,states,failures:failures.slice(firstIssue)})+'\n');
  }
  await page.close();
 }
 console.log(JSON.stringify({states,failures}));assert.deepEqual(failures,[]);
}finally{await browser.close();}
