// The ordinary lesson walk covers the default path. Exercise the optional
// point selectors and the motion / pause / reduced-motion paths here.
import {installPictureWait} from "./picture-ready.mjs";
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const env=process.env;
const engine=env.MATHCANVAS_ENGINE??'webkit';
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const ext=env.MATHCANVAS_STATIC==='1'?'.html':'';
const output=env.MATHCANVAS_SCREENSHOTS??'outputs/math-motion-'+engine;
const widths=(env.MATHCANVAS_WIDTHS??'320,390,1200').split(',').map(Number);
const angles=['0',String.raw`\dfrac\pi6`,String.raw`\dfrac\pi4`,String.raw`\dfrac\pi3`,String.raw`\dfrac\pi2`];
const results=[];
await mkdir(output,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
try{
 for(const width of widths){
  const height=width<=320?568:width<=390?844:850;
  const page=await browser.newPage({
   ...(width<760&&engine==='webkit'?devices['iPhone 13']:{}),
   locale:'ja-JP',viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference'
  });
  await page.addInitScript(installPictureWait);
  page.setDefaultTimeout(15000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text())});
  const pane=page.locator('.task-pane:visible');
  const next=pane.locator('.step-next:visible'),back=pane.locator('.step-previous:visible');
  const settle=()=>page.evaluate(async()=>{
   await window.waitForVisiblePictures();
   await document.fonts.ready;
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  });
  async function open(slug,selector,hash='basics'){
   await page.goto(base+'/learn/'+slug+ext+'#'+hash,{waitUntil:'domcontentloaded'});
   const panel=pane.locator(selector);
   await panel.waitFor();
   await page.waitForFunction(()=>Object.keys(document.querySelector('.task-pane:not([hidden])')??{}).some(k=>k.startsWith('__reactProps$')));
   await settle();
   return panel;
  }
  async function click(control){
   await control.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
   await control.click();
   await settle();
  }
  async function check(label,capture=true){
   await settle();
   const data=await pane.evaluate(root=>{
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),raw=[];
    while(walker.nextNode()){
     const n=walker.currentNode;
     if(!n.parentElement?.closest('script,style,.katex,title,desc')&&/\$|\\[a-zA-Z]+/.test(n.textContent))raw.push(n.textContent.slice(0,120));
    }
    const actions=[...root.querySelectorAll('.step-next')].filter(b=>b.getClientRects().length);
    const b=actions[0],r=b?.getBoundingClientRect();
    return {
     raw,mathErrors:root.querySelectorAll('.math-error,.katex-error').length,
     loaded:[...document.fonts].some(f=>f.family==='KaTeX_Math'&&f.status==='loaded'),
     overflow:document.documentElement.scrollWidth>innerWidth+1,
     available:actions.length===1&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    };
   });
   assert.deepEqual(data,{raw:[],mathErrors:0,loaded:true,overflow:false,available:true},label+' at '+width);
   if(/^(?:unit-(?:length|sign)|parabola-[-\d]+-[12]|vector-\d|xz-\d)$/.test(label)){
    const bounds=await pane.evaluate(root=>{
     const el=root.querySelector('[data-step-content],.formula-correspondence-readout');
     const rect=el.getBoundingClientRect();
     const top=document.querySelector('.topbar').getBoundingClientRect().bottom;
     const controls=root.querySelector('.learning-step-controls').getBoundingClientRect();
     return [Math.max(0,top-rect.top), Math.max(0,rect.bottom-controls.top)];
    });
    assert.ok(bounds.every(n=>n<=2),label+' at '+width+' clipped by '+bounds);
   }
   results.push({width,height,label,...data});
   if(capture)await page.screenshot({path:output+'/'+width+'-'+label+'.png'});
  }

  // Changing the configuration should move just F. Even a correct
  // ratio in two independent coordinate systems masks that comparison.
  const converse=await open('ma-geometry-converses','[data-formula-lesson]');
  // Read the ratios the learner sees. A different example must change
  // both cases, and the three displayed ratios must still multiply to 1.
  await check('converse-givens');
  const givens=await converse.locator('.formula-correspondence-readout p [data-tex]:visible').evaluateAll(
    nodes=>nodes.map(node=>node.dataset.tex));
  const sides=['BD:DC','CE:EA','AF:FB'].map(name=>{
   const value=givens.find(s=>s.startsWith(name+'='));
   assert.ok(value,'missing '+name+' in '+givens.join(', '));
   const pair=value.slice(name.length+1).match(/^([1-9]\d*):([1-9]\d*)$/);
   assert.ok(pair,'expected two positive parts in '+value);
   return {name,value,left:Number(pair[1]),right:Number(pair[2])};
  });
  assert.equal(sides.reduce((n,s)=>n*s.left,1),sides.reduce((n,s)=>n*s.right,1));
  const points=()=>converse.evaluate(root=>Object.fromEntries(
   [...root.querySelectorAll('g[data-point]')].map(group=>{
    const box=group.querySelector('circle').getBoundingClientRect();
    return [group.dataset.point,[box.left+box.width/2,box.top+box.height/2]];
   })
  ));
  await click(next);
  const inside=await points();
  await check('converse-inside');
  await click(next);
  const outside=await points();
  await check('converse-outside');
  const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  for(const key of 'ABCDE')assert.ok(distance(inside[key],outside[key])<=1,key+' moved while switching cases');
  const length=(drawing,[a,b])=>distance(drawing[a],drawing[b]);
  for(const {name,value,left,right} of sides){
   const [first,second]=name.split(':');
   for(const drawing of [inside,outside]){
    const ratio=length(drawing,first)/length(drawing,second);
    assert.ok(Math.abs(ratio-left/right)<.01,value+' measured '+ratio+' at '+width);
   }
  }
  assert.ok(await converse.locator('p [data-tex]:visible').evaluateAll(
    (nodes,ratio)=>nodes.some(node=>node.dataset.tex===ratio),sides[2].value),'the exterior case keeps AF:FB');
  assert.ok(inside.F[1]<inside.B[1]&&outside.F[1]>outside.B[1]);

  // Sample actual frames, with both signs of h. Reusing the completed
  // right-hand sweep used to skip the motion on the other side.
  const secant=await open('derivative-at-point','[data-formula-lesson]');
  await click(next);
  for(const sign of [1,-1]){
   // The click helper waits for fonts and two frames. Start observing in
   // the page before that wait can consume the beginning of the sweep.
   await secant.evaluate((root,sign)=>{
    const stage=Number(root.dataset.stage)+1;
    root.secantSample=(async()=>{
     await new Promise(done=>document.addEventListener('click',done,{once:true,capture:true}));
     const deadline=performance.now()+7000,frames=[],errors=[];
     while(performance.now()<deadline){
      await new Promise(requestAnimationFrame);
      if(Number(root.dataset.stage)!==stage)continue;
      const point=root.querySelector('[data-secant-width]');
      const h=Number(point.dataset.secantWidth);
      const value=root.querySelector('.structure-diagram .formula.display').dataset.tex;
      if(!value.includes('h\\simeq'+h.toFixed(2))||!value.endsWith('4+h\\simeq'+(4+h).toFixed(2)))errors.push({value,h});
      const x=Number(point.getAttribute('cx')),y=Number(point.getAttribute('cy'));
      const expectedX=38+(2+h)/3.2*204,expectedY=184-((2+h)**2+.5)/10.5*154;
      if(Math.hypot(x-expectedX,y-expectedY)>.01)errors.push({x,y,h});
      frames.push(h*sign);
      if(h*sign===.25)break;
     }
     return {frames,errors};
    })();
   },sign);
   await click(next);
   const sample=await secant.evaluate(root=>root.secantSample);
   assert.deepEqual(sample.errors,[]);
   const values=sample.frames;
   assert.ok(values[0]>.8&&values.at(-1)===.25&&values.some(n=>n>.4&&n<.75),
    'the secant should approach from side '+sign+' at width '+width+': '+JSON.stringify(values));
   assert.ok(values.every((n,i)=>n>0&&(!i||n<=values[i-1])),'h must stay on the selected side');
   await check(sign===1?'secant-right':'secant-left');
  }
  await click(next);
  assert.equal(await secant.locator('[data-secant-width]').count(),0);
  await check('secant-tangent');

  const coordinates=await open('trig-unit-circle','.unit-coordinates');
  assert.equal(await pane.locator('.unit-explorer').count(),0);
  const options=coordinates.locator('.unit-point-options');
  await click(options.locator('summary'));
  for(const group of ['angles','quadrants']){
   await options.locator('select').selectOption(group);
   const buttons=options.getByRole('group',{name:group==='angles'?'基本角':'点の位置'}).getByRole('button');
   assert.equal(await buttons.count(),5);
   for(let i=0;i<5;i++){
    const button=buttons.nth(i);
    await click(button);
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    if(group==='angles'){
     assert.equal(await coordinates.locator('.unit-angle .formula').getAttribute('data-tex'),'\\theta='+angles[i]);
     assert.ok(await button.evaluate(el=>getComputedStyle(el.querySelector('.formula')).color===getComputedStyle(el).color));
    }
    for(let stage=0;stage<=2;stage++){
     if(stage)await next.click();
     const name=group+'-'+i+'-'+stage;
     assert.equal(await coordinates.getAttribute('data-stage'),String(stage),name);
     const text=coordinates.locator('.unit-explanation');
     assert.ok((await text.locator('.formula').first().getAttribute('data-tex')).startsWith(['\\sin','\\cos','\\tan'][stage]),name);
     assert.equal((await text.innerText()).includes('正接は定義されません'),stage===2&&i===4,name);
     await check(name);
    }
    await back.click();await back.click();
   }
  }

  const unit=await open('trig-angle-change','.unit-explorer');
  const circle=unit.locator('.unit-diagram');
  const angle=async()=>Number(await circle.getAttribute('data-rotation'));
  const completed=()=>unit.locator('.unit-diagram[data-rotation="180"]').waitFor();
  assert.equal(await angle(),0);
  await check('unit-start');
  await next.click();
  await page.waitForFunction(()=>Number(document.querySelector('.unit-diagram').dataset.rotation)>15);
  assert.equal(await next.innerText(),'停止');
  await next.click();
  const stopped=await angle();
  assert.ok(stopped>0&&stopped<180);
  await page.waitForTimeout(180);
  assert.equal(await angle(),stopped,'pause holds');
  await check('unit-paused');
  await click(unit.locator('.unit-manual summary'));
  const slider=unit.getByRole('slider');
  await slider.focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowRight');
  assert.equal(await angle(),1);
  await click(unit.locator('.unit-manual summary'));
  await next.click();await completed();
  await check('unit-length');
  await next.click();
  assert.equal(await unit.getAttribute('data-stage'),'2');
  assert.match(await unit.locator('.unit-answer .formula').getAttribute('data-tex'),/=-\\frac/);
  await check('unit-sign');
  await back.click();assert.equal(await angle(),180);
  await back.click();assert.equal(await angle(),0);
  await next.click();
  await page.waitForFunction(()=>Number(document.querySelector('.unit-diagram').dataset.rotation)>10);
  await page.emulateMedia({reducedMotion:'reduce'});await completed();
  assert.ok(await unit.getByRole('checkbox').isDisabled());
  await check('unit-system');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await back.click();
  await click(unit.getByRole('checkbox'));await next.click();
  assert.equal(await angle(),180);
  assert.equal(await next.innerText(),'次へ');
  await click(unit.locator('.supplement > summary'));
  await check('unit-details');

  const parabola=await open('m1-parabola-translation','.parabola-explorer');
  assert.ok(await parabola.getByRole('checkbox').isChecked(),'carry the setting to another lesson');
  await parabola.getByRole('checkbox').uncheck();
  const graph=parabola.locator('.parabola-diagram');
  // A caption, final equation or coordinate appearing should never move
  // the axes along with the point. Compare within the panel after scroll.
  const origin=()=>graph.evaluate(el=>{
   const svg=el.getScreenCTM(),panel=el.closest('.parabola-explorer').getBoundingClientRect();
   return [svg.a*175+svg.e-panel.left,svg.d*326+svg.f-panel.top];
  });
  const fixed=await origin();
  async function verifyAxes(moving){
   const point=await origin();
   assert.ok(point.every((v,i)=>Math.abs(v-fixed[i])<1),'parabola axes at '+width+' moved from '+fixed+' to '+point);
   assert.equal(await parabola.locator('.mathi-translation-formula').isVisible(),!moving);
  }
  async function verifyPoint(u,step){
   await verifyAxes(false);
   const data=await graph.evaluate(el=>{
    const marker=el.querySelector('circle[r="7"]');
    const arrow=el.querySelector('.point-translation');
    return {coord:el.querySelector('.translated-coordinate .formula')?.dataset.tex,
     dot:[marker.cx.baseVal.value,marker.cy.baseVal.value],
     arrow:arrow&&['x1','y1','x2','y2'].map(k=>arrow[k].baseVal.value)};
   });
   const x=u+(step?2:0),y=u*u+(step===2?1:0);
   assert.equal(data.coord,`(${x},${y})`);
   assert.deepEqual(data.dot,[175+44*x,326-44*y]);
   if(step){
    const [x1,y1,x2,y2]=data.arrow;
    assert.ok(step===1?x1<x2&&y1===y2:x1===x2&&y1>y2,'horizontal first, vertical second');
   }else assert.equal(data.arrow,null);
   await check('parabola-'+u+'-'+step);
  }
  await verifyPoint(0,0);
  await next.click();
  await page.waitForFunction(()=>Number(document.querySelector('.parabola-diagram').dataset.progress)>.2);
  await next.click();
  const paused=await graph.getAttribute('data-progress');
  await page.waitForTimeout(160);
  assert.equal(await graph.getAttribute('data-progress'),paused);
  await verifyAxes(true);
  assert.equal(await graph.locator('.translated-coordinate').count(),0,'no rounded coordinates during motion');
  await next.click();await parabola.locator('[data-progress="1"]').waitFor();
  await verifyPoint(0,1);
  await next.click();await parabola.locator('[data-progress="2"]').waitFor();
  await verifyPoint(0,2);
  await back.click();await back.click();
  await next.click();
  await page.waitForFunction(()=>Number(document.querySelector('.parabola-diagram').dataset.progress)>.1);
  await page.emulateMedia({reducedMotion:'reduce'});
  await parabola.locator('[data-progress="1"]').waitFor();
  await back.click();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await click(parabola.getByRole('checkbox'));
  const selector=parabola.locator('.mathi-visual-options').first();
  for(const u of [-1,1]){
   await click(selector.locator('summary'));
   await click(selector.locator('.graph-controls button').nth(u+1));
   await click(selector.locator('summary'));
   await verifyPoint(u,0);
   await next.click();await verifyPoint(u,1);
   await next.click();await verifyPoint(u,2);
   await back.click();await back.click();
  }
  await click(parabola.locator('.supplement summary'));await check('parabola-details');

  await parabola.getByRole('checkbox').uncheck();
  const space=await open('ma-coordinates-space','.lesson-operation','math-operation');
  const track=[];
  for(const stage of [0,1,2]){
   if(stage)await next.click();
   const drawing=space.locator(`.operation-drawing[data-position="${stage}"]`);
   await drawing.waitFor();
   track.push(await drawing.locator('circle').evaluate(dot=>[dot.cx.baseVal.value,dot.cy.baseVal.value]));
   await check('xz-'+stage);
  }
  const [[ox,oz],[mx,mz],[px,pz]]=track;
  assert.deepEqual([oz,mx],[mz,px],'move along x first, then z');
  assert.ok(mx>ox&&pz>mz,'positive x and negative z');
  assert.equal((mx-ox)/3,(pz-mz)/2,'one unit has the same length on both axes');
  const bounds=await space.evaluate(panel=>{
   const frame=panel.querySelector('polygon').getBoundingClientRect();
   const minus=Array.from(panel.querySelectorAll('foreignObject')).find(el=>el.querySelector('annotation')?.textContent==='-2');
   const label=Array.from(minus.querySelectorAll('.katex-html, .katex-mathml semantics > :first-child'))
     .find(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden').getBoundingClientRect();
   const dot=panel.querySelector('circle').getBoundingClientRect();
   return {left:label.left-frame.left,dy:label.y+label.height/2-(dot.y+dot.height/2)};
  });
  assert.ok(bounds.left>=2&&Math.abs(bounds.dy)<6,'z tick belongs to the point and clears the plane frame '+JSON.stringify(bounds));

  const vector=await open('mc-vector-sum','.concept-explorer');
  const vectors=()=>vector.locator('svg > g > path[marker-end]').evaluateAll(paths=>paths.map(p=>{
   const origin=p.getPointAtLength(0),end=p.getPointAtLength(p.getTotalLength());
   return [origin.x,origin.y,end.x,end.y].map(Math.round);
  }));
  const [a,b]=await vectors();
  const [x,y,ax,ay]=a;
  const scale=(ax-x)/3;
  assert.ok(scale>0);
  assert.equal(ay-y,2*scale);
  assert.deepEqual(b,[x,y,x-scale,y-3*scale]);
  await check('vector-0');
  await next.click();await vector.locator('[data-vector="b"]').waitFor();
  await page.waitForFunction(()=>Number(document.querySelector('.concept-explorer').dataset.progress)>.1);
  await page.emulateMedia({reducedMotion:'reduce'});
  await pane.locator('.concept-explorer[data-progress="1"]').waitFor();
  await check('vector-1');
  const moved=[ax,ay,ax-scale,ay-3*scale];
  assert.deepEqual(await vectors(),[a,moved]);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await settle();
  assert.equal(await vector.getAttribute('data-progress'),'1');
  await next.click();
  await pane.locator('.concept-explorer[data-progress="2"]').waitFor();
  const total=[x,y,x+2*scale,y-scale];
  assert.deepEqual(await vectors(),[a,moved,total]);
  await check('vector-2');
  await next.click();await pane.locator('.concept-explorer[data-progress="3"]').waitFor();
  assert.deepEqual(await vectors(),[a,b]);
  await check('vector-3');
  await next.click();await pane.locator('.concept-explorer[data-progress="4"]').waitFor();
  const difference=[b[2],b[3],ax,ay];
  assert.deepEqual(await vectors(),[a,b,difference]);
  assert.deepEqual([ax-b[2],ay-b[3]],[4*scale,5*scale]);
  await check('vector-4');
  await back.click();await pane.locator('.concept-explorer[data-progress="3"]').waitFor();
  assert.deepEqual(await vectors(),[a,b]);
  await back.click();await pane.locator('.concept-explorer[data-progress="2"]').waitFor();
  assert.deepEqual(await vectors(),[a,moved,total]);
  await back.click();
  await pane.locator('.concept-explorer[data-progress="1"]').waitFor();
  assert.deepEqual(await vectors(),[a,moved]);

  for(const slug of ['trig-angle-change','rational','m3-rational-functions']){
   const first=await open(slug,'.example-walkthrough','first-example');
   const expander=first.locator(':scope > details > summary');
   await click(expander);
   assert.ok(await first.locator('.walkthrough-current').isHidden(),'avoid repeating a step in the complete explanation');
   await check('explanation-'+slug,false);
   await click(expander);
   assert.ok(await first.locator('.walkthrough-current').isVisible());
  }
  assert.deepEqual(errors,[]);
  console.log(width+'px complete');
  await page.close();
 }
 console.log(engine,results.length,'states checked');
} finally {
 await writeFile(output+'/motion.json',JSON.stringify(results));
 await browser.close();
}
