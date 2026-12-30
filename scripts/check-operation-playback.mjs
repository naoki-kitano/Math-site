// Run after audit-learning-paths.mjs. Open each operation directly to exercise
// both directions with motion enabled. The lesson walk separately checks the
// actual place of this operation and the reduced-motion state.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { installFillCheck } from './implicit-svg-fill.mjs';
import { inspectDisplay } from './inspect-lesson-display.mjs';

const env=process.env;
const plan=JSON.parse(await readFile(env.MATHCANVAS_PATHS ?? 'outputs/learning-paths/paths.json','utf8'));
const slugs=env.MATHCANVAS_SLUGS?.split(',');
const targets=plan.lessons.filter(r=>r.captions.length>0 && (!slugs||slugs.includes(r.slug)));
assert.ok(targets.length);
if(slugs)assert.equal(targets.length,slugs.length,'Choose lessons with a separate operation');
const engine=env.MATHCANVAS_ENGINE??'webkit';
const [width,height]=(env.MATHCANVAS_VIEWPORT??'320x568').split('x').map(Number);
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const ext=env.MATHCANVAS_STATIC==='1'?'.html':'';
const hold=env.MATHCANVAS_HOLD_PICTURE==="1";
if(hold)assert.ok(ext,"Hold the subject script in a Pages build");
const dir=env.MATHCANVAS_SCREENSHOTS??`outputs/playback-${engine}-${width}-${height}`;
const file=dir+'/operations.jsonl';
await mkdir(dir,{recursive:true});
if(env.MATHCANVAS_RESUME!=='1')await writeFile(file,'');
const results=(await readFile(file,'utf8')).split('\n').filter(Boolean).map(JSON.parse);
assert.ok(results.every((r,i)=>r.slug===targets[i]?.slug&&r.base===base&&r.engine===engine&&r.width===width&&r.height===height&&!!r.held===hold));
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const errors=[];

// Keep the uncompressed drawing snapshots in the disposable page. Attribute
// insertion order can change when a mark vanishes and reappears.
function setup(){
  const root=document.querySelector('[data-task-pane="operation"]:not([hidden]) [data-operation]');
  const drawing=root.querySelector('.operation-drawing');
  const stops=new Map();
  const rectangle=el=>el.getBoundingClientRect();
  const pos=()=>Number(drawing.dataset.position);
  const compact=n=>{
    if(n.nodeType===Node.TEXT_NODE)return n.textContent;
    if(!(n instanceof Element))return null;
    if(n.matches('[data-tex]'))return ['tex',n.dataset.tex];
    // React may leave style="" after removing a temporary label background.
    // Keep every nonempty declaration and all other drawing attributes.
    const attrs=n.getAttributeNames()
      .filter(name=>name!=='style'||n.getAttribute(name)!=='')
      .sort().map(name=>[name,n.getAttribute(name)]);
    return [n.tagName,attrs,Array.from(n.childNodes,compact)];
  };
  const markup=()=>JSON.stringify(Array.from(drawing.childNodes,compact));
  let previous;
  window.readMotion=()=>{
    const p=pos(),stage=Number(root.dataset.stage);
    const picture=markup(),changed=picture!==previous;
    previous=picture;
    let same=true;
    if(p===stage){
      if(stops.has(p))same=stops.get(p)===picture;
      else stops.set(p,picture);
    }
    const box=rectangle(drawing),panel=rectangle(root);
    const bounds=[box.left,box.top,box.width,box.height];
    return {p,stage,changed,same,bounds,localTop:box.top-panel.top};
  };
  return {slug:root.dataset.operation,last:Number(root.dataset.last)};
}
// Leave just the subject drawing in flight. The first explanation should
// already be readable and the back action must remain available.
async function openOperation(page,url,slug,caption){
  if(!hold){
    await page.goto(url,{waitUntil:'domcontentloaded'});
    return;
  }
  const gate=Promise.withResolvers();
  const subjectScript=/\/operations-(?:jr|i|ii|iii|a|b|c)-[\w-]+\.js$/;
  await page.route(subjectScript,async route=>{
    await gate.promise;
    await route.continue();
  });
  try{
    await Promise.all([
      page.waitForRequest(subjectScript),
      page.goto(url,{waitUntil:'domcontentloaded'}),
    ]);
    const pane=page.locator('[data-task-pane="operation"]:not([hidden])');
    await pane.locator('[data-picture-loading]').waitFor();
    await page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    });
    const state=await page.evaluate(inspectDisplay,{kind:'operation-0'});
    assert.equal(state.caption,caption.replace(/\s/g,''),slug+' first explanation while loading');
    assert.deepEqual(state.failures,[],slug+' while loading '+JSON.stringify(state.failures));
    assert.ok(state.slot&&await pane.locator('.step-next').isDisabled(),slug+' enabled before the drawing arrived');
    assert.ok(await pane.locator('.step-previous').isEnabled(),slug+' back action');
    return {slot:state.slot,title:await pane.locator('h2').textContent()};
  }finally{gate.resolve();}
}
async function inspect(page,{slug,captions}){
  const pending=await openOperation(page,base+'/learn/'+slug+ext+'#math-operation',slug,captions[0]);
  await page.waitForFunction(()=>document.querySelector('[data-task-pane="operation"]:not([hidden]) [data-operation] .operation-drawing > *'));
  await page.evaluate(()=>document.fonts.ready);
  await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+6000)));
  await page.clock.runFor(96);
  const last=captions.length-1;
  assert.deepEqual(await page.evaluate(setup),{slug,last});
  const issues=[],candidates=[],samples=[];
  let first,button=pending?.slot;
  if(pending){
    const pane=page.locator('[data-task-pane="operation"]:not([hidden])');
    assert.ok(pending.title&&await pane.locator('h2').textContent()===pending.title,slug+' title changed');
    assert.ok(await pane.locator('.step-next').isEnabled(),slug+' ready drawing');
  }
  async function sample(stage){
    const read=await page.evaluate(()=>window.readMotion());
    const view=await page.evaluate(inspectDisplay,{kind:'operation-'+stage,diagram:slug});
    const p=+read.p.toFixed(4);
    samples.push(p);
    if(read.stage!==stage||view.stage!==String(stage))issues.push({p,stage,shown:read.stage});
    if(view.caption!==captions[stage].replace(/\s/g,''))issues.push({p,stage,caption:view.caption});
    button??=view.slot;
    if(!view.slot||view.slot.some((v,i)=>Math.abs(v-button[i])>1))issues.push({p,button:view.slot});
    if(view.failures.length)issues.push({p,failures:view.failures});
    if(!read.same)issues.push({p,returnChanged:true});
    if(view.labels)candidates.push({p,labels:view.labels});
    first??=read;
    const offset=read.bounds.map((v,i)=>+(v-first.bounds[i]).toFixed(2));
    if(offset.some(v=>Math.abs(v)>1))candidates.push({p,offset,local:+(read.localTop-first.localTop).toFixed(2)});
    return read;
  }
  assert.equal((await sample(0)).p,0);
  let from=0;
  for(const to of Array.from({length:2*last},(_,i)=>last-Math.abs(last-i-1))){
    const direction=Math.sign(to-from);
    const action=direction>0?'.step-next':'.step-previous';
    await page.evaluate(sel=>{
      const button=document.querySelector('[data-task-pane="operation"]:not([hidden]) '+sel);
      const r=button.getBoundingClientRect();
      if(!button.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))throw Error('Obscured control');
      button.click();
    },action);
    // Let the layout settle. Sample the app's own requestAnimationFrame
    // clock in equal time intervals, without calling its drawing function.
    await page.clock.runFor(64);
    let previous=from,interior=0,changes=0;
    for(let frame=0;frame<17;frame++){
      await page.clock.fastForward(148);
      const {p,changed}=await sample(to);
      assert.ok((p-previous)*direction>=0&&(to-p)*direction>=0,'Unexpected direction or overshoot');
      if(changed)changes++;
      if(p===to){previous=p;break;}
      if(p!==previous)interior++;
      previous=p;
    }
    assert.equal(previous,to,'Missed destination');
    if(interior<2)issues.push({from,to,interior});
    if(changes<2)candidates.push({from,to,changes});
    from=to;
  }
  await page.clock.resume();
  return {slug,base,engine,width,height,held:!!pending,stops:captions.length,transitions:2*last,samples,candidates,issues};
}

try{
  let context,page,slug;
  for(const lesson of targets.slice(results.length)){
    slug=lesson.slug;
    // For a held request, a cached subject from the previous lesson would
    // bypass the network, even when the page itself was loaded afresh.
    if(!page||hold||results.length%20===0){
      await context?.close();
      context=await browser.newContext({...(width<760?devices['iPhone 13']:{}),
        viewport:{width,height},deviceScaleFactor:1,locale:'ja-JP',reducedMotion:'no-preference'});
      await context.addInitScript(installFillCheck);
      page=await context.newPage();
      await page.clock.install();
      page.setDefaultTimeout(90000);
      page.on('pageerror',error=>errors.push({slug,message:error.message}));
    }
    const row=await inspect(page,lesson);
    assert.deepEqual(errors,[]);
    results.push(row);
    await appendFile(file,JSON.stringify(row)+'\n');
    if(row.issues.length||row.candidates.length||results.length%20===0)
      console.log(results.length,slug,row.issues.length,row.candidates.length);
  }
  const sum=fn=>results.reduce((v,r)=>v+fn(r),0);
  const counts={base,engine,version:browser.version(),width,height,lessons:results.length,held:results.filter(r=>r.held).length,stops:sum(r=>r.stops),transitions:sum(r=>r.transitions),
    samples:sum(r=>r.samples.length),issues:sum(r=>r.issues.length),candidates:sum(r=>r.candidates.length),errors};
  console.log(counts);
  await writeFile(dir+'/summary.json',JSON.stringify(counts,null,2));
  assert.equal(counts.issues,0);
  assert.deepEqual(errors,[]);
}finally{
  await browser.close();
}
