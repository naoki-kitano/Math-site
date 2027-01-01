// Inspect every reachable repair. Also open routes where ordinary practice
// would otherwise give away the pending question (including chapter copies).
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {loadContent} from './content-module.mjs';

const env=process.env;
async function cases(){
  const {exercises,lessons}=await loadContent('lessons');
  const {diagnosticChecksFor,targetPractice}=await loadContent('diagnostic-paths');
  const {prerequisiteById}=await loadContent('prerequisite-checks');
  const {repairForCheck}=await loadContent('targeted-repair');
  const {repairPages,repairKey,questionStatement}=await loadContent('../lib/repair-reading');
  const {exercisePromptKey}=await loadContent('../lib/exercise-prompt');
  const {reviewLesson,returnToQuestion}=await loadContent('../lib/return-to-question');
  const active=new Map(), special=new Map();
  const keys=new Map(),examples=new Map(),statements=new Map();
  const prompt=q=>(q.prompt+(q.tex?'$'+q.tex+'$':'')).replace(/\s/g,'').replace(/。$/,'');
  for(const t of prerequisiteById.values()){
    const set=targetPractice(t);
    keys.set(t.id,new Set(set.map(exercisePromptKey)));
    statements.set(t.id,new Set(set.map(q=>repairKey(questionStatement(q)))));
    const source=lessons.find(x=>x.slug===t.lesson).supplements.find(e=>e.id===t.repair);
    examples.set(t.id,source.check.replace(/\s/g,'').replace(/。$/,''));
  }
  for(const origin of exercises){
    const paths=diagnosticChecksFor(origin).map(check=>[check.id]),seen=new Set();
    const key=exercisePromptKey(origin);
    for(const trail of paths){
      const id=trail.at(-1);
      if(seen.has(id))continue;
      seen.add(id);
      const t=prerequisiteById.get(id);
      const entry={origin,trail,t};
      if(!active.has(id)||trail.length<active.get(id).trail.length)active.set(id,entry);
      const reserved=origin.reserveDuringRepair?.some(s=>statements.get(id).has(repairKey(s)));
      if(reserved||keys.get(id).has(key)||examples.get(id)===prompt(origin))special.set(id+'-'+origin.id,entry);
      for(const child of new Set([...t.requires,...Object.values(t.wrong??{}).flat()]))paths.push([...trail,child]);
    }
  }
  const all=new Map(special);
  for(const [id,row]of active)all.set(id+'-'+row.origin.id,row);
  return [...all].map(([name,{origin,trail,t}])=>{
    const {repair,practice}=repairForCheck(t,[origin]);
    const previous=trail.length>1?prerequisiteById.get(trail.at(-2)):null;
    const href=previous?reviewLesson(previous.lesson,origin,origin,undefined,trail.slice(0,-1)):returnToQuestion(origin);
    assert.ok(practice.every(q=>exercisePromptKey(q)!==exercisePromptKey(origin)),name+' repeats pending practice');
    for(const supplied of origin.reserveDuringRepair??[]){
      assert.ok(practice.every(q=>repairKey(questionStatement(q))!==repairKey(supplied)),name+' reveals an intermediate answer');
    }
    assert.notEqual(repair.check.replace(/\s/g,'').replace(/。$/,''),prompt(origin),name+' repeats pending question');
    return {name,slug:t.lesson,origin:origin.id,check:t.id,trail,href,practice:practice.map(q=>q.id),
      url:reviewLesson(t.lesson,origin,origin,undefined,trail),pages:repairPages(repair,false)};
  });
}
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const engine=env.MATHCANVAS_ENGINE??'webkit';
const [width,height]=(env.MATHCANVAS_VIEWPORT??'320x568').split('x').map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const dir=env.MATHCANVAS_SCREENSHOTS??'outputs/targeted-review';
const selected=env.MATHCANVAS_CHECKS?.split(',');
const tasks=(env.MATHCANVAS_TARGET_CASES?JSON.parse(await readFile(env.MATHCANVAS_TARGET_CASES,'utf8')):await cases())
  .filter(t=>!selected||selected.includes(t.check));
assert.ok(tasks.length);
await mkdir(dir,{recursive:true});
await writeFile(dir+'/cases.json',JSON.stringify(tasks));
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700?devices['iPhone 13']:{}),viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce',locale:'ja-JP'});
const url=path=>base+(env.MATHCANVAS_STATIC==='1'?path.replace('?','.html?'):path);
const data=[],issues=[];
async function measure(target){
  await document.fonts.ready;
  const visible=n=>!!n?.getClientRects().length&&getComputedStyle(n).visibility!=='hidden';
  const rect=e=>e.getBoundingClientRect();
  const content=target.querySelector('[data-step-content]');
  const anchors=[...target.querySelectorAll('.step-next')].filter(visible);
  const el=anchors[0],nav=rect(el.parentElement);
  const top=rect(document.querySelector('.topbar')).bottom;
  const b=rect(el),slot=[b.x+b.width/2,b.y+b.height/2];
  const bounds=[content,...content.querySelectorAll('svg:not(.katex *),.katex-html > .base')].filter(visible).map(rect);
  const overflow=Math.ceil(Math.max(0,document.documentElement.scrollWidth-innerWidth,...bounds.flatMap(r=>[-r.left,r.right-innerWidth])));
  const up=Math.ceil(Math.max(0,...bounds.map(r=>top-r.top)));
  const down=Math.ceil(Math.max(0,...bounds.map(r=>r.bottom-nav.top)));
  const count=anchors.length;
  const usable=el.contains(document.elementFromPoint(...slot));
  const bad=[...target.querySelectorAll('.math-error,.katex-error')].some(visible);
  const txt=[...content.querySelectorAll('p')].map(p=>{
    const clone=p.cloneNode(true);
    for(const m of clone.querySelectorAll('[data-tex]'))m.replaceWith('$'+m.dataset.tex+'$');
    return clone.textContent.replace(/\s/g,'');
  });
  const scroll=[...target.querySelectorAll('*')].filter(e=>visible(e)&&e instanceof HTMLElement&&e.clientWidth&&
    /auto|scroll/.test(getComputedStyle(e).overflowX)&&e.scrollWidth-e.clientWidth>2);
  return {part:content.dataset.part,count,usable,slot,up,down,overflow,bad,internal:scroll.length,hiddenQuestion:!!target.querySelector('.question'),txt};
}
let head=0;
async function worker(){
  let page;
  try{
    for(let i=0;head<tasks.length;i++){
      const t=tasks[head++];
      if(!page||i%28===0){await page?.close();page=await context.newPage();page.setDefaultTimeout(20000)}
      page.removeAllListeners('pageerror');
      page.on('pageerror',e=>issues.push([t.name,String(e).slice(0,150)]));
      try{
        await page.goto(url(t.url),{waitUntil:'domcontentloaded',timeout:40000});
        const panel=page.locator('#targeted-review:visible');
        await panel.waitFor();
        const info={...t,states:[]};
        const last=Number(await panel.getAttribute('data-last'));
        assert.equal(await panel.getAttribute('data-probe'),t.check);
        assert.ok(last>=2&&last<=10);
        assert.ok(last===t.pages.length||last===t.pages.length-1,'missing/extra repair passage');
        const next=panel.locator('.step-next');
        for(let stage=0;stage<=last;stage++){
          await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
          await page.waitForFunction(i=>Number(document.querySelector('#targeted-review')?.dataset.stage)===i,stage);
          let m=await panel.evaluate(measure);
          if(m.up>2||m.down>2){await page.waitForTimeout(180);m=await panel.evaluate(measure)}
          const {txt,...record}=m;
          const expected=t.pages[stage]??{part:'diagram'};
          const body=expected.part==='check'?expected.prompt:expected.text;
          const wrong=expected.part!==m.part||!!body&&!txt.includes(body.replace(/\s/g,''));
          const moved=stage&&m.slot.some((p,j)=>Math.abs(p-info.states[0].slot[j])>2);
          info.states.push(record);
          const fails=m.up>2||m.down>2||m.overflow>2||m.internal||m.count!==1||!m.usable||m.bad||m.hiddenQuestion||moved||wrong;
          if(fails||selected||env.MATHCANVAS_ALL_SHOTS==='1')await page.screenshot({path:dir+'/'+t.name+'-'+stage+'.png'});
          if(fails)issues.push([t.name,stage,record,{wrong,moved}]);
          if(stage!==last)await next.click();
        }
        const href=await next.getAttribute('href');
        assert.equal(new URL(href,base).href,url(t.href));
        if(t.practice.length){
          await panel.getByRole('button',{name:'別の問題で確かめる',exact:true}).click();
          const q=panel.locator('[data-question-id]:visible');
          assert.equal(await q.getAttribute('data-question-id'),t.practice[0]);
          assert.notEqual(t.practice[0],t.origin);
          if(selected)await page.screenshot({path:dir+'/'+t.name+'-practice.png'});
          assert.equal(await panel.locator('[data-view="read"],.repair-card').count(),0);
          await panel.locator('.step-previous:visible').first().click();
          await panel.locator('.repair-card').waitFor();
          assert.equal(await next.getAttribute('href'),href);
        }
        data.push(info);
      }catch(e){
        console.error(t.name,String(e).slice(0,190));
        issues.push([t.name,String(e).slice(0,350)]);
      }
      if((data.length+issues.length)%10===0)console.log(data.length,'of',tasks.length,'issues',issues.length);
    }
  }finally{await page?.close()}
}
try{
  await Promise.all(Array.from({length:Math.min(2,Number(env.MATHCANVAS_WORKERS??1))},worker));
  const summary={engine,version:browser.version(),width,height,checks:new Set(data.map(o=>o.check)).size,
    entries:data.length,states:data.reduce((sum,o)=>sum+o.states.length,0),issues:issues.length};
  await writeFile(dir+'/report.json',JSON.stringify({summary,issues,data}));
  console.log(summary,issues.slice(0,3));
  assert.equal(issues.length,0);assert.equal(data.length,tasks.length);
}finally{await browser.close()}
