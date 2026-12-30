import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';

const defaultPackage=process.platform==='win32'?'C:/Users/naoch/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json':import.meta.url;
const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??defaultPackage);
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const browser=await require('playwright')[engine].launch({
 headless:true,executablePath:process.env.MATHCANVAS_BROWSER,
 channel:engine==='chromium'&&process.platform==='win32'&&!process.env.MATHCANVAS_BROWSER?'msedge':undefined,
});
const staticMode=process.env.MATHCANVAS_STATIC==='1';
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3016';
const output=process.env.MATHCANVAS_OUTPUT??'outputs/clarity-overhaul/rotation-'+(staticMode?'static':'dev');
await mkdir(output,{recursive:true});
const results=[];
try{
 for(const [width,height] of [[320,568],[360,640],[390,664],[390,844],[414,736],[1100,850]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:height===844?'reduce':'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/learn/mc-complex-rotation'+(staticMode?'.html':'')+'#basics',{waitUntil:'domcontentloaded'});
  const panel=page.locator('.complex-rotation[data-visual="rotation"]'),next=panel.locator('.step-next'),back=panel.locator('.step-previous');
  await panel.waitFor();
  await page.waitForFunction(()=>{const n=document.querySelector('.complex-rotation .step-next');return n&&Object.keys(n).some(k=>k.startsWith('__reactProps$')&&n[k].onClick);});
  await page.evaluate(()=>document.fonts.ready);
  const expectStage=stage=>page.waitForFunction(n=>Number(document.querySelector('.complex-rotation')?.dataset.progress)===n,stage);
  const points=[[4,3],[3,1],[-1,3],[0,5]],centers=[[1,2],[0,0],[0,0],[1,2]];
  for(let stage=0;stage<4;stage++){
   if(stage===2&&width===320){
    // Measure the moving point itself. A clockwise turn can reach the same endpoint.
    const moved=await panel.evaluate(async el=>{
     el.querySelector('.step-next').click();
     for(let i=0;i<90;i++){
      await new Promise(resolve=>requestAnimationFrame(resolve));
      const t=Number(el.dataset.progress);
      if(t>1.08&&t<1.92){
       const dot=el.querySelector('svg.rotation-board>circle[r="7"]');
       return [(dot.cx.baseVal.value-188)/48,(333-dot.cy.baseVal.value)/48];
      }
     }
    });
    assert.ok(moved,'a frame inside the quarter turn was rendered');
    const [x,y]=moved;
    assert.ok(Math.abs(x*x+y*y-10)<.001&&3*y-x>0,'positive quarter turn at constant radius');
   }else if(stage)await next.click();
   await expectStage(stage);
   assert.equal(await panel.locator('button:visible').count(),1+Number(await back.isVisible()));
   const positions=await panel.locator('svg.rotation-board>circle').evaluateAll(ns=>ns.map(n=>[(n.cx.baseVal.value-188)/48,(333-n.cy.baseVal.value)/48]));
   assert.deepEqual(positions,[centers[stage],points[stage]]);
   assert.equal(await panel.locator('.math-error,.katex-error').count(),0);
   const size=await next.boundingBox();assert(size&&size.y>=0&&size.y+size.height<=height+1);
   const dock=await panel.locator('.learning-step-controls').boundingBox(),graph=await panel.locator('svg.rotation-board').boundingBox();
   assert(graph&&dock&&graph.y>=0&&graph.y+graph.height<=dock.y+2,'graph and current action fit the viewport');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   // A complete graph alone is insufficient. Detect labels half-hidden
   // behind the fixed buttons, also on the first animated transition.
   const obscured=await panel.evaluate(async el=>{
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    const edge=el.querySelector('.learning-step-controls').getBoundingClientRect().top;
    const labels=[el.querySelector('.unit-reduced'),el.parentElement.querySelector('.original-explanation>summary')];
    return labels.filter(label=>{
     const range=document.createRange();range.selectNodeContents(label);
     const r=range.getBoundingClientRect();
     return r.top<edge-1&&r.bottom>edge+1;
    }).map(label=>label.textContent);
   });
   assert.deepEqual(obscured,[],`${width}×${height}, stage ${stage}: label under the controls`);
   await page.screenshot({path:output+'/'+width+'x'+height+'-stage-'+stage+'.png'});
  }
  await back.click();await expectStage(2);await back.click();await expectStage(1);
  if(width===320){
   await panel.getByLabel('動きを減らす').check();
   await next.click();assert.equal(await panel.getAttribute('data-progress'),'2');
  }else{await next.click();await expectStage(2);}
  await next.click();await expectStage(3);await next.click();
  await page.locator('[data-task-pane="example-0"]:visible').waitFor();
  assert.deepEqual(errors,[]);
  results.push({width,height,states:4,back:true,continuesToExample:true});
  await page.close();
 }
 await writeFile(output+'/results.json',JSON.stringify(results,null,2));
 console.log(engine,results);
}finally{await browser.close();}
