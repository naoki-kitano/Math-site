// A multiplication must move each term exactly one power to the right.
// Exercise real CSS transitions at known times, including the still version.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';

const env=process.env,engine=env.MATHCANVAS_ENGINE??'webkit';
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const ext=env.MATHCANVAS_STATIC==='1'?'.html':'';
const output=env.MATHCANVAS_SCREENSHOTS??'outputs/sum-shift-'+engine;
const widths=(env.MATHCANVAS_WIDTHS??'320,390,1200').split(',').map(Number);
await mkdir(output,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const results=[],errors=[];

function measure(panel){
 const area=panel.querySelector('.mb-shifted-sum');
 const rect=el=>el.getBoundingClientRect();
 const box=rect(area);
 const values=selector=>[...area.querySelectorAll(selector)].map(el=>{
  const {left,right,top,bottom}=rect(el);
  return {tex:el.dataset.tex,x:(left+right)/2,y:(top+bottom)/2};
 });
 const top=values('.mb-sum-row:not(.mb-product)>.mb-coefficient>.formula');
 const bottom=values('.mb-product>.mb-coefficient>.formula');
 const outcome=area.querySelector('.mb-sum-outcome');
 return {
  top,bottom,labels:values('.mb-sum-label>.formula'),difference:values('.mb-differences>.formula'),
  visible:getComputedStyle(outcome).visibility!=='hidden'&&Number(getComputedStyle(outcome).opacity)>.01,
  result:outcome.querySelector('.mb-seq-result .formula').dataset.tex,
  cancels:area.querySelectorAll('[data-cancels]').length,
  pitch:top[1].x-top[0].x,
  within:box.left>=0&&box.right<=innerWidth+1&&box.bottom<=rect(panel.querySelector('.learning-step-controls')).top+1,
  overflow:area.scrollWidth-area.clientWidth,
 };
}
async function move(panel,reduce){
 const root=panel.querySelector('.mb-shifted-sum');
 root.getBoundingClientRect();
 panel.querySelector('.step-next').click();
 for(let i=0;i<24&&root.dataset.shifted!=='true';i++)await new Promise(resolve=>requestAnimationFrame(resolve));
 root.getBoundingClientRect();
 const effects=root.getAnimations({subtree:true});
 if(reduce)return effects.length;
 const shifts=effects.filter(e=>e.transitionProperty==='transform');
 if(!shifts.length)throw Error('The second row appeared without moving');
 const {delay,duration}=shifts[0].effect.getTiming();
 for(const effect of effects){
  effect.pause();
  effect.currentTime=delay+duration/2;
 }
 return shifts.length;
}
try{
 for(const width of widths){
  const height=width===320?568:width<=400?664:850;
  const page=await browser.newPage({
   ...(width<760?devices['iPhone 13']:{}),viewport:{width,height},deviceScaleFactor:1,locale:'ja-JP',
  });
  page.on('pageerror',e=>errors.push(String(e)));
  for(const reduce of [false,true]){
   await page.emulateMedia({reducedMotion:reduce?'reduce':'no-preference'});
   for(const slug of ['mb-geometric-sum','mb-weighted-geometric']){
    const weighted=slug==='mb-weighted-geometric';
    const key=`${width}-${slug}-${reduce?'still':'motion'}`;
    await page.goto(`${base}/learn/${slug}${ext}#basics`,{waitUntil:'domcontentloaded'});
    const panel=page.locator('[data-formula-lesson="'+slug+'"]:visible');
    await panel.waitFor();
    await page.waitForFunction(reduce=>{
     const area=document.querySelector('#basics .mb-seq-scene');
     const b=document.querySelector('#basics .formula-correspondence .step-next');
     return area?.dataset.reduce===String(reduce)&&b&&Object.keys(b).some(k=>k.startsWith('__reactProps$'));
    },reduce);
    await page.evaluate(()=>document.fonts.ready);
    const start=await panel.evaluate(measure);
    assert.equal(start.visible,false,key+' reveals the difference before the subtraction');
    assert.deepEqual(start.top.map(t=>t.tex),weighted?['1','2','3']:['1','2','4','8']);
    const tracks=await panel.evaluate(move,reduce);
    assert.equal(tracks,reduce?0:start.top.length,key);
    if(!reduce){
     const halfway=await panel.evaluate(measure);
     assert.equal(halfway.visible,false,key);
     for(const [i,term] of halfway.bottom.entries()){
      const fraction=(term.x-halfway.top[i].x)/halfway.pitch;
      assert.ok(fraction>.34&&fraction<.66,`${key}: halfway ${fraction}`);
     }
     await page.screenshot({path:output+'/'+key+'-half.png'});
     await panel.evaluate(el=>el.getAnimations({subtree:true}).forEach(a=>a.finish()));
    }
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const end=await panel.evaluate(measure);
    assert.ok(end.visible&&end.within&&end.overflow<=1,key+' '+JSON.stringify(end));
    assert.deepEqual(end.labels.map(t=>t.tex),weighted?['S','rS']:['S=','2S=']);
    assert.deepEqual(end.bottom.map(t=>t.tex),weighted?['1','2','3']:['2','4','8','16']);
    assert.equal(end.cancels,weighted?0:6);
    for(const [i,term] of end.bottom.entries()){
     assert.ok(term.y>end.top[i].y,key);
     assert.ok(Math.abs(term.x-end.top[i].x-end.pitch)<1,key+' misaligned column '+i);
    }
    if(weighted){
     assert.deepEqual(end.difference.map(t=>t.tex),['1','1','1','-3']);
     for(const [i,t] of end.difference.entries()){
      assert.ok(Math.abs(t.x-(end.top[i]??end.bottom[i-1]).x)<1,key+' difference '+i);
     }
     assert.equal(end.result,'S-rS=r+r^2+r^3-3r^4');
    }else assert.match(end.result,/S=15$/);
    await page.screenshot({path:output+'/'+key+'-end.png'});
    results.push({key,tracks,...end});
   }
  }
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log(engine,results.length,'sum alignments');
}finally{
 await writeFile(output+'/sums.json',JSON.stringify({results,errors}));
 await browser.close();
}
