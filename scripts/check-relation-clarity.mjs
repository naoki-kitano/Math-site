// Open the same lessons pupils use. Inspect the active component, including
// the last step and its exit. An unused diagram can pass a component test.
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const env=process.env,base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const ext=env.MATHCANVAS_STATIC==='1'?'.html':'';
const engine=env.MATHCANVAS_ENGINE??'webkit';
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const output=env.MATHCANVAS_SCREENSHOTS??'outputs/relations-'+engine;
const widths=(env.MATHCANVAS_WIDTHS??'320,390,1200').split(',').map(Number);
const lessons=[
 ['m1-quadratic-inequality','[data-relation="signs"]',3],
 ['locus-equations','[data-relation="locus"]',3],
 ['mc-vector-dot','[data-relation="projection"]',3],
 ['m3-riemann-sums','[data-formula-lesson="m3-riemann-sums"]',4],
];
const results=[];
await mkdir(output,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
try{
 for(const width of widths){
  const height=width<=320?568:width<=390?844:900;
  const page=await browser.newPage({
   ...(width<760&&engine==='webkit'?devices['iPhone 13']:{}),
   locale:'ja-JP',viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference'
  });
  const errors=[];
  page.setDefaultTimeout(10000);
  page.on('pageerror',e=>errors.push(e.message));
  const settle=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const pane=page.locator('#basics:visible');
  for(const [slug,selector,stages] of lessons){
   const panel=pane.locator(selector),next=pane.locator('.step-next:visible');
   await page.goto(base+'/learn/'+slug+ext+'#basics',{waitUntil:'domcontentloaded'});
   await panel.waitFor();
   await page.waitForFunction(()=>Object.keys(document.querySelector('#basics')??{}).some(k=>k.startsWith('__reactProps$')));
   await page.evaluate(()=>document.fonts.ready);
   const check=async(label,capture=true)=>{
    await settle();
    const state=await panel.evaluate(el=>{
     const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),raw=[];
     while(walker.nextNode()){
      const n=walker.currentNode;
      if(!n.parentElement?.closest('script,style,.katex,title,desc')&&/\$|\\[a-zA-Z]+/.test(n.textContent))
       raw.push(n.textContent.slice(0,120));
     }
     const buttons=Array.from(el.closest('.task-pane').querySelectorAll('.step-next')).filter(b=>b.getClientRects().length);
     const b=buttons[0],rect=b?.getBoundingClientRect();
     return {raw,mathErrors:el.querySelectorAll('.math-error,.katex-error').length,
      font:[...document.fonts].some(f=>f.family==='KaTeX_Math'&&f.status==='loaded'),
      overflow:document.documentElement.scrollWidth>innerWidth+1,
      available:buttons.length===1&&b.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2))};
    });
    assert.deepEqual(state,{raw:[],mathErrors:0,font:true,overflow:false,available:true},slug+' '+width+' '+label);
    results.push({slug,width,label,...state});
    if(capture)await page.screenshot({path:`${output}/${slug}-${width}-${label}.png`});
   };
   for(let stage=0;stage<stages;stage++){
    assert.equal(await panel.getAttribute('data-stage'),String(stage),slug);
    await check('step-'+stage);
    if((slug==='m1-quadratic-inequality'&&stage===2)||slug==='locus-equations'){
     const sign=slug==='m1-quadratic-inequality';
     if(sign){
      await panel.locator('summary').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      await panel.locator('summary').click();
      await settle();
     }
     const slider=panel.locator('input[type=range]');
     await slider.waitFor();
     const points=sign?[-2,-1.2,-1,0,1.8,2,3]:[-1,-.5,-.05,0,.05,.5,.65,1];
     for(const t of points){
      const input=sign||stage<2?t:t/2;
      await slider.fill(String(input));
      await slider.dispatchEvent('input');
      await settle();
      assert.equal(Number(await slider.inputValue()),input);
      const svg=panel.locator('svg[role="img"]');
      const pt=await svg.locator(':scope > circle').last().evaluate(c=>[c.cx.baseVal.value,c.cy.baseVal.value]);
      const expected=sign?[64+(t+2)*68,207-(t+1)*(t-2)*31]:[240+34*t,209-68*t];
      assert.ok(pt.every((n,i)=>Math.abs(n-expected[i])<.01),slug+' '+t);
      if(!sign){
       const q=await svg.locator(':scope > circle').first().evaluate(c=>[c.cx.baseVal.value,c.cy.baseVal.value]);
       assert.ok(q.every((n,i)=>Math.abs(n-[240+68*t,209-136*t][i])<.01));
       if(stage===2)assert.equal(await slider.getAttribute("aria-label"),"中点Pの横座標");
      }
      if(!sign&&t===0)assert.equal(await svg.locator('[data-tex="P=Q=O"]').count(),1);
      await check(stage+'-value-'+t,!sign||t===-1||t===0);
     }
     if(sign){
      await panel.locator('summary').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      await panel.locator('summary').click();
      await settle();
     }
    }
    if(slug==='mc-vector-dot'&&stage===1){
     for(const angle of [90,120,60,120]){
      if(angle===60)await panel.getByRole('checkbox').check();
      const button=panel.locator('.graph-controls button').nth((angle-60)/30);
      await button.click();
      const value=angle===60?'6':angle===90?'0':'-6';
      await panel.locator('.projection-value > .display[data-tex$="='+value+'"]').waitFor();
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      const q=await panel.locator('svg[role="img"] line[stroke-dasharray]').evaluate(l=>l.x1.baseVal.value);
      assert.ok(Math.abs(q-(240+48*4*Math.cos(Math.PI*angle/180)))<.01);
      await check('angle-'+angle+(await panel.getByRole('checkbox').isChecked()?'-reduced':''));
     }
    }
    if(slug==='m3-riemann-sums'&&stage===3){
     const options=panel.locator('.structure-options');
     await options.locator('summary').click();
     for(const [i,n] of [4,8,16,32].entries()){
      await options.getByRole('group',{name:'分割する個数'}).locator('button').nth(i).click();
      for(const [offset,side] of ['左','右'].entries()){
       await options.getByRole('button',{name:side+'端の高さ'}).click();
       const sum=Array.from({length:n},(_,k)=>((k+offset)/n)**2/n).reduce((a,b)=>a+b);
       const text=await options.locator('[aria-live]').innerText();
       assert.ok(text.includes(sum.toFixed(4)),text);
       assert.ok(offset?sum>1/3:sum<1/3);
       await check(side+'-'+n);
      }
     }
     await options.locator('summary').click();
    }
    await next.click();
    await settle();
   }
   await pane.waitFor({state:'hidden',timeout:5000});
   const task=await page.locator('.task-pane:visible').getAttribute('data-task-pane');
   assert.ok(['operation','example-0'].includes(task),slug+' entered '+task);
   console.log(width,slug,'→',task);
   assert.deepEqual(errors,[],slug);
  }
  await page.close();
 }
 console.log(engine,results.length,'states passed');
}finally{
 await writeFile(output+'/results.json',JSON.stringify(results,null,2));
 await browser.close();
}
