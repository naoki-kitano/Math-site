// Regression: at normal zoom the current example and its single action stay visible.
// Configure MATHCANVAS_CHECK_URL, MATHCANVAS_STATIC, MATHCANVAS_VIEWPORT_OUT,
// MATHCANVAS_PLAYWRIGHT_PACKAGE and MATHCANVAS_BROWSER as needed.
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000',staticMode=process.env.MATHCANVAS_STATIC==='1';
const out=process.env.MATHCANVAS_VIEWPORT_OUT??`/tmp/mathcanvas-viewport-${staticMode?'static':'dev'}`;await mkdir(out,{recursive:true});
const records=[],failures=[],runtime=[],requests=[];
const browser=await chromium.launch({executablePath:process.env.MATHCANVAS_BROWSER??'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const active=p=>p.locator('.task-pane:visible').first();
function listen(p){p.on('pageerror',e=>runtime.push(e.message));p.on('requestfailed',r=>requests.push({url:r.url(),error:r.failure()?.errorText}));p.on('response',r=>{if(r.status()>=400)requests.push({url:r.url(),status:r.status()});});}
async function ready(p,slug,index){const hash=index?'#example-'+(index+1):'#examples';await p.goto(base+'/learn/'+slug+(staticMode?'.html':'')+hash,{waitUntil:'networkidle'});await p.locator(`[data-task-pane="example-${index}"]:visible`).waitFor();await p.waitForFunction(()=>{const e=document.querySelector('.task-pane:not([hidden]) .step-next');return e&&Object.keys(e).some(k=>k.startsWith('__reactProps$'));});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(90);}
async function state(p,id,{fit=false,range}={}){
 await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const d=await active(p).evaluate((pane)=>{
  const visible=e=>e.checkVisibility(),box=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom,right:r.right}};
  const toolbar=pane.querySelector('.learning-step-controls'),current=pane.querySelector('.walkthrough-current'),figure=current?.querySelector('figure')??pane.querySelector('.walkthrough-visuals figure'),svg=figure?.querySelector('svg[role="img"]'),raw=[],bars=[],collisions=[],clipped=[];
  const walker=document.createTreeWalker(pane,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(!visible(n.parentElement)||n.parentElement.closest('script,style,.katex,title,desc'))continue;if(/\$|\\[A-Za-z]+/.test(n.textContent))raw.push(n.textContent.slice(0,180));}
  for(const e of pane.querySelectorAll('*')){if(!visible(e)||e instanceof SVGElement)continue;const s=getComputedStyle(e);if((/(auto|scroll)/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+1)||(/(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1))bars.push({tag:e.tagName,class:e.className});}
  if(svg){const sb=svg.getBoundingClientRect();for(const anchor of ['middle','end']){const labels=[...svg.querySelectorAll(`text[text-anchor="${anchor}"]`)];for(let i=0;i<labels.length;i++){const a=labels[i].getBoundingClientRect();if(a.x<sb.x-2||a.right>sb.right+2||a.y<sb.y-2||a.bottom>sb.bottom+2)clipped.push(labels[i].textContent);for(let j=i+1;j<labels.length;j++){const b=labels[j].getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.x,b.x)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y)>1)collisions.push([labels[i].textContent,labels[j].textContent]);}}}}
  if(svg){const labels=[...svg.querySelectorAll('text')];for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){if(labels[i].getAttribute('text-anchor')===labels[j].getAttribute('text-anchor'))continue;const a=labels[i].getBoundingClientRect(),b=labels[j].getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.x,b.x)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y)>1)collisions.push([labels[i].textContent,labels[j].textContent,'cross-axis']);}}
  const rect=svg?.querySelector('clipPath rect'),matrix=svg?.getScreenCTM();return{task:pane.getAttribute('data-task-pane'),step:pane.querySelector('.example-walkthrough')?.getAttribute('data-step'),visual:pane.querySelector('.example-walkthrough')?.hasAttribute('data-visual-step'),toolbar:box(toolbar),current:box(current),figure:box(figure),svg:box(svg),caption:box(figure?.querySelector('figcaption')),bodyFont:getComputedStyle(document.body).fontSize,currentFont:current?getComputedStyle(current).fontSize:null,scrollY,topbarBottom:document.querySelector('.topbar')?.getBoundingClientRect().bottom??0,viewport:{width:innerWidth,height:innerHeight},raw,bars,collisions,clipped,mathErrors:[...pane.querySelectorAll('.math-error,.katex-error')].filter(visible).length,pageOverflow:document.documentElement.scrollWidth>innerWidth+1,svgInvalid:svg?[...svg.querySelectorAll('path,polygon')].filter(e=>/NaN|Infinity/.test(e.getAttribute('d')??e.getAttribute('points')??'')).length:0,focusedSvg:!!svg?.closest('.focused-coordinate'),tickPixelSizes:svg&&matrix?[...svg.querySelectorAll('text')].map(t=>Number(t.getAttribute('font-size'))*matrix.a):[],geometry:rect?{plotWidth:Number(rect.getAttribute('width')),plotHeight:Number(rect.getAttribute('height')),screenScaleX:matrix.a,screenScaleY:matrix.d}:null,unloadedMathFonts:[...document.fonts].filter(f=>f.family.startsWith('KaTeX')&&f.status==='loading').map(f=>f.family),visibleToolbarCount:[...document.querySelectorAll('.learning-step-controls')].filter(visible).length};
 });
 d.id=id;d.contentFits=!!d.current&&d.current.y>=d.topbarBottom-1&&Math.max(d.current.bottom,d.caption?.bottom??0,d.figure?.bottom??0)<d.toolbar.y+1;
 records.push(d);assert.deepEqual(d.raw,[],id+' raw TeX');assert.deepEqual(d.bars,[],id+' inner bars');assert.equal(d.mathErrors,0,id+' math error');assert.equal(d.pageOverflow,false,id+' overflow');assert.equal(d.svgInvalid,0,id+' invalid SVG');assert.deepEqual(d.collisions,[],id+' tick collision');assert.deepEqual(d.clipped,[],id+' clipped tick');assert.deepEqual(d.unloadedMathFonts,[],id+' fonts');assert.equal(d.bodyFont,'16px');assert.equal(d.visibleToolbarCount,1,id+' toolbar count');assert.ok(Math.abs(d.toolbar.bottom-d.viewport.height)<1,id+' fixed toolbar');
 if(d.focusedSvg&&d.tickPixelSizes.length)assert.ok(Math.min(...d.tickPixelSizes)>=13.9,id+' tick size');
 if(fit)assert.equal(d.contentFits,true,id+' current content above toolbar');if(range&&d.geometry){const g=d.geometry;assert.ok(Math.abs(g.plotWidth/range[0]-g.plotHeight/range[1])<1e-4,id+' equal mathematical axes');assert.ok(Math.abs(g.screenScaleX-g.screenScaleY)<1e-5,id+' equal screen scale');}
 return d;
}
const sameToolbar=(a,b,id)=>{for(const k of ['x','y','w','h'])assert.ok(Math.abs(a.toolbar[k]-b.toolbar[k])<1,id+' toolbar '+k);};
async function run(id,fn){if(process.env.MATHCANVAS_VIEWPORT_MATCH&&!new RegExp(process.env.MATHCANVAS_VIEWPORT_MATCH).test(id))return;if(process.env.MATHCANVAS_VIEWPORT_ONLY&&!id.includes(process.env.MATHCANVAS_VIEWPORT_ONLY))return;try{await fn();}catch(e){failures.push({id,error:e.stack});console.error(id+': '+e.message);}}
try{
 for(const [width,height] of [[1366,768],[1100,900],[390,844],[375,667],[320,568]])await run('target-'+width,async()=>{
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});listen(p);
  await ready(p,'m3-graph-equations',1);let first;
  for(let step=0;step<5;step++){await p.waitForFunction(step=>document.querySelector('[data-task-pane="example-1"] .example-walkthrough')?.getAttribute('data-step')===String(step),step);const d=await state(p,`target-${width}-${step}`,{fit:true,range:[6,7]});first??=d;sameToolbar(first,d,d.id);assert.equal(d.visual,step>=3);await p.screenshot({path:out+'/'+d.id+'.png'});if(step<4)await active(p).locator('.step-next').click();}
  const details=active(p).locator('.example-walkthrough>.supplement');await details.locator('summary').click();await p.waitForTimeout(60);assert.ok(await details.locator('.steps').isVisible());assert.equal(await details.locator('figure').count(),2);const expanded=await state(p,`expanded-${width}`);sameToolbar(first,expanded,expanded.id);await details.locator('summary').click();await p.waitForTimeout(60);assert.equal(await active(p).locator('.walkthrough-current').isVisible(),true);const closed=await state(p,`closed-${width}`,{fit:true,range:[6,7]});sameToolbar(first,closed,closed.id);
  await active(p).locator('.step-previous').click();assert.equal(await active(p).locator('.example-walkthrough').getAttribute('data-step'),'3');await active(p).locator('.step-next').click();await active(p).locator('.step-next').click();await p.waitForFunction(()=>document.querySelector('.task-pane:not([hidden])')?.getAttribute('data-task-pane')!=='example-1');const after=await state(p,`continued-${width}`);sameToolbar(first,after,after.id);await active(p).locator('.step-previous').click();await p.locator('[data-task-pane="example-1"]:visible').waitFor();const restored=await state(p,`restored-${width}`,{fit:true,range:[6,7]});assert.equal(restored.step,'4');sameToolbar(first,restored,restored.id);await p.close();
 });
 const others=[['m3-domain-range',0,9,7],['m3-domain-range',1,5,6],['m3-rational-functions',0,8,8],['m3-rational-functions',1,8,8],['m3-radical-functions',0,8,6],['m3-radical-functions',1,7,6],['m3-composition-domain',0,4,3],['m3-composition-domain',1,6,6],['m3-inverse-functions',0,10,10],['m3-inverse-functions',1,6,6],['m3-graph-equations',0,12,8],['m3-functions-check',1,14,14]];
 const dense=[['m3-limit-and-value',1,4,7],['m3-derivative-inequalities',0,4,5],['m3-mean-value-theorem',0,4.5,4.5],['m3-implicit-derivative',0,3,3],['m3-normal-line',0,3,3.5]];
 for(const [width,height] of [[320,568],[390,844],[1366,768]])for(const [slug,index,dx,dy] of [...others,...dense])await run(slug+'-'+index+'-'+width,async()=>{
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});listen(p);await ready(p,slug,index);
  // Reach the actual drawing, whether shown alongside the text or on its own.
  const pane=p.locator('[data-task-pane="example-'+index+'"]:visible');
  const figure=pane.locator('.walkthrough-current figure:visible,.walkthrough-visuals figure:visible');
  for(let i=0;i<8&&!await figure.count();i++){
   assert.ok(await pane.count(),slug+' left the example before its illustration');
   await pane.locator('.step-next').click();
  }
  assert.equal(await figure.count(),1,slug+' expected a visible figure');
  const chord=slug==="m3-mean-value-theorem";
  const moving=chord||(!index&&["m3-domain-range","m3-graph-equations"].includes(slug));
  assert.equal(await pane.locator('[data-visual-step]').count(),height<=740&&!moving?1:0,slug+' pairing');
  const selector=chord?".tangent-change":moving?".root-graph":".focused-coordinate";
  await p.waitForFunction(s=>document.querySelector('.task-pane:not([hidden]) '+s+' svg[role="img"]')?.getBoundingClientRect().width>0,selector);
  const id=`figure-${slug}-${index}-${width}`;const result=await state(p,id,{fit:true,range:[dx,dy]});assert.ok(result.geometry,id+' missing graph');await p.screenshot({path:out+'/'+id+'.png'});await p.close();
 });
}finally{await browser.close();await writeFile(out+'/results.json',JSON.stringify({base,staticMode,records,failures,runtime,requests},null,2));}
console.log(JSON.stringify({records:records.length,failures:failures.length,runtime:runtime.length,requests:requests.length,out}));if(failures.length||runtime.length||requests.length)process.exitCode=1;
