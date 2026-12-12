import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const browserType=require('playwright')[engine];
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3012';
const staticMode=process.env.MATHCANVAS_STATIC==='1';
const output=process.env.MATHCANVAS_SCREENSHOTS??`outputs/seven-subjects/${staticMode?'static':'dev'}`;
const cases=[
 ['jr-linear-equation','equation'],['mc-vector-sum','vector'],
];
const browser=await browserType.launch({headless:true,...(engine==='chromium'&&process.env.MATHCANVAS_CHROMIUM?{executablePath:process.env.MATHCANVAS_CHROMIUM}:{})});
await mkdir(output,{recursive:true});
const results=[];
async function check(page){
 await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('.math-error,.katex-error').count(),0);
 const raw=await page.evaluate(()=>{
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),bad=[];
  while(walker.nextNode()){
   const n=walker.currentNode;
   if(n.parentElement?.closest('script,style,.katex,title,desc,[hidden]'))continue;
   if(/\$|\\[a-zA-Z]+/.test(n.textContent))bad.push(n.textContent.slice(0,120));
  }return bad;
 });
 assert.deepEqual(raw,[]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
 assert.deepEqual(await page.locator('.concept-explorer .katex-display').evaluateAll(nodes=>nodes.filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>n.textContent)),[],'new figure formulas fit without sideways scrolling');
 assert.ok(await page.evaluate(()=>[...document.fonts].some(f=>f.family==='KaTeX_Math'&&f.status==='loaded')));
}
try{
 for(const width of [320,390,1100]){
  for(const reduced of [false,true]){
   const context=await browser.newContext({viewport:{width,height:width<400?700:850},hasTouch:width<400,reducedMotion:reduced?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   for(const [slug,kind] of cases){
    await page.goto(`${base}/learn/${slug}${staticMode?'.html':''}#basics`,{waitUntil:'domcontentloaded'});
    const panel=page.locator('.concept-explorer:visible');
    await panel.waitFor();
    await page.waitForFunction(()=>{const b=document.querySelector('.concept-explorer button');return b&&Object.keys(b).some(k=>k.startsWith('__reactProps$'));});
    assert.equal(await panel.getAttribute('data-kind'),kind);
    const next=panel.getByRole('button',{name:'次へ',exact:true});
    const stage=async n=>{await page.waitForFunction(n=>Number(document.querySelector('.concept-explorer')?.dataset.progress)===n,n);await check(page);};
    await stage(0);
    assert.equal(await panel.getByRole('checkbox').isChecked(),reduced);
    await next.click();await stage(1);
    await next.click();await stage(2);
    await panel.getByRole('button',{name:'前へ',exact:true}).click();await stage(1);
    await next.click();await stage(2);
    if(kind==='vector'){
     await next.click();await stage(3);
     await next.click();await stage(4);
     await panel.getByRole('button',{name:'前へ',exact:true}).click();await stage(3);
     await next.click();await stage(4);
    }
    if(!reduced)await panel.screenshot({path:`${output}/${kind}-end-${width}.png`});
    await next.click();
    await page.locator('[data-task-pane="example-0"]:visible').waitFor();
    results.push({slug,width,reduced,engine});
   }
   assert.deepEqual(errors,[]);
   await context.close();
  }
 }
 await writeFile(`${output}/results.json`,JSON.stringify({results,runtimeErrors:0,consoleErrors:0,rawTeX:0},null,2));
 console.log(JSON.stringify({checks:results.length,output}));
}finally{await browser.close();}
