// Check the real question, each progressive hint and every worked step.
// This uses the exercise return route in a fresh local browser context. It
// can also open every local repair (MATHCANVAS_REVIEW=1). That run verifies
// each passage and a return to the same question. The URL does not establish that the ID is shown on the ordinary path. Use
// check-lesson-displays and check-chapter-routes for that separate claim.
import {observeLessonEntry,verifyFirstPane} from "./lesson-entry-probe.mjs";
import {installPictureWait} from "./picture-ready.mjs";
import {createRequire} from 'node:module';
import {appendFile,mkdir,readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {loadContent} from './content-module.mjs';
import {installFillCheck} from './implicit-svg-fill.mjs';

const env=process.env,engine=env.MATHCANVAS_ENGINE??'webkit';
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const base=(env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const ext=env.MATHCANVAS_STATIC==='1'?'.html':'';
const width=Number(env.MATHCANVAS_WIDTH??320);
const height=Number(env.MATHCANVAS_HEIGHT??(width<=320?568:width<760?844:850));
// With playback enabled the motion switch takes space at the bottom of
// the drawing. Run both modes when checking a change to the action row.
const reducedMotion=env.MATHCANVAS_REDUCED_MOTION??'reduce';
assert.ok(['reduce','no-preference'].includes(reducedMotion),'Invalid MATHCANVAS_REDUCED_MOTION');
const drawingsOnly=env.MATHCANVAS_DRAWINGS_ONLY==='1';
// A long question and solution need not fit on every short phone. Opt in
// when checking a known size. Keep the save confirmation separate.
const keepPrompt=env.MATHCANVAS_KEEP_PROMPT==='1';
const keepSavedPrompt=env.MATHCANVAS_KEEP_SAVED_PROMPT==='1';
const savedOutOfView=row=>row.scrolledPrompt?.includes('answer-confirmed');
const hiddenSteps=row=>row.scrolledPrompt?.filter(phase=>/^answer-\d+$/.test(phase))??[];
const output=env.MATHCANVAS_SCREENSHOTS??'outputs/questions-'+engine+'-'+width+(reducedMotion==='reduce'?'':'-motion')+(drawingsOnly?'-drawings':'');
const review=env.MATHCANVAS_REVIEW==='1';
const source=env.MATHCANVAS_QUESTION_BANK;
const {lessons,questionBank:exercises}=source?await readFile(source,'utf8').then(text=>{
 const lessons=JSON.parse(text);
 return {lessons,questionBank:lessons.flatMap(l=>l.questions)};
}):await loadContent('lessons');
const {subjectForChapter}=await loadContent('chapters');
const {distinctSteps}=await loadContent('../lib/step-heading');
const subjects=new Map(lessons.map(l=>[l.slug,l.subject??subjectForChapter(l.chapter)]));
// The slice and round-trip diagrams are keyed by the exercise. They do
// not have a drawing on the individual worked step.
const {slices,roundTrips}=await loadContent('../lib/integral-pictures');
const hasDrawing=q=>q.steps.some(step=>step.drawing)||Object.hasOwn(slices,q.id)||Object.hasOwn(roundTrips,q.id);
const slugs=new Set(env.MATHCANVAS_SLUGS?.split(',').filter(Boolean));
const ids=new Set(env.MATHCANVAS_QUESTION_IDS?JSON.parse(await readFile(env.MATHCANVAS_QUESTION_IDS,'utf8')):[]);
const selected=exercises.filter(q=>(!slugs.size||slugs.has(q.lesson))&&(!ids.size||ids.has(q.id))&&
 (!drawingsOnly||hasDrawing(q))&&
 (!env.MATHCANVAS_SUBJECT||subjects.get(q.lesson)===env.MATHCANVAS_SUBJECT));
assert.ok(selected.length);
if(ids.size)assert.equal(ids.size,selected.length);
const byLesson=Map.groupBy(selected,q=>q.lesson);
await mkdir(output,{recursive:true});
const name=review?'repairs':'questions';
const ledger=output+'/'+name+'.jsonl',resume=env.MATHCANVAS_RESUME==='1';
const rows=resume?(await readFile(ledger,'utf8').catch(()=>'')).trim().split('\n').filter(Boolean).map(JSON.parse):[];
assert.ok(rows.every(r=>(r.reducedMotion??'reduce')===reducedMotion),'Cannot resume a different motion setting');
if(!resume)await writeFile(ledger,'');
const done=new Set(rows.map(r=>r.id));
assert.equal(done.size,rows.length,'Repeated ID in the existing results');
const expected=new Set(selected.map(q=>q.id));
assert.ok(rows.every(r=>expected.has(r.id)),'The existing results belong to another group');
const jobs=[];
async function expectedRoutes(){
 if(env.MATHCANVAS_DIAGNOSTIC_ROUTES){
  const {rows}=JSON.parse(await readFile(env.MATHCANVAS_DIAGNOSTIC_ROUTES,'utf8'));
  const map=new Map(rows.map(r=>[r.id,r.checks]));
  assert.equal(map.size,rows.length,'Repeated ID in diagnostic routes');
  assert.ok(selected.every(q=>Array.isArray(map.get(q.id))),'Missing expected diagnostic route');
  return map;
 }
 const {diagnosticChecksFor}=await loadContent('diagnostic-paths');
 return new Map(selected.map(q=>[q.id,diagnosticChecksFor(q).map(c=>c.id)]));
}
const operations=review?await expectedRoutes():null;
const batchSize=env.MATHCANVAS_DIRECT==='1'?1:40;
for(const [slug,bank]of byLesson){
 // Bound history writes in a single document, particularly on WebKit.
 const entries=bank.filter(q=>!done.has(q.id)).map(q=>({id:q.id,hints:q.hints.length,
   steps:distinctSteps(q.steps).length,paper:q.kind==='paper',review,
   statement:review?q.prompt+(q.tex?" $"+q.tex+"$":""):undefined,expectedChecks:operations?.get(q.id)}));
 for(let i=0;i<entries.length;i+=batchSize)jobs.push({slug,questions:entries.slice(i,i+batchSize)});
}
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const errors=[];

// Runs in a real hydrated page. Do not infer clipping from the whole
// article, which also contains optional controls below the live step.
async function measureBatch(questions){
 const frame=()=>new Promise(r=>requestAnimationFrame(r));
 const settle=async()=>{await frame();await window.waitForVisiblePictures();await document.fonts.ready;await frame()};
 const visible=e=>!!e?.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
 const active=()=>document.querySelector('#return-question .question');
 const output=[];
 for(const [i,{id,hints,steps,paper,review,statement,expectedChecks}] of questions.entries()){
  if(i){
   history.replaceState(history.state,'','?exercise='+encodeURIComponent(id)+'#return-question');
   dispatchEvent(new PopStateEvent('popstate',{state:history.state}));
  }
  for(let j=0;j<90&&active()?.dataset.questionId!==id;j++)await frame();
  if(i)await frame();
  const root=active();
  if(root?.dataset.questionId!==id||!visible(root))throw Error(id+' not opened');
  if(root.querySelector('.feedback,.review-guide'))throw Error(id+' already answered when opened');
  const all=sel=>[...root.querySelectorAll(sel)].filter(visible);
  const button=()=>all('.step-next')[0];
  const record={id,phases:[],problems:[],reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches?'reduce':'no-preference'};
  const problem=(phase,issue,detail)=>record.problems.push({phase,issue,detail});
  const rect=e=>e.getBoundingClientRect();
  let center;
  async function inspect(phase){
   await settle();
   for(const path of window.implicitDiagramFills(root))problem(phase,'implicit-svg-fill',path);
   const next=button();
   if(!next||all('.step-next').length!==1){
    const controls=[...root.querySelectorAll('.step-next')].map(el=>({text:el.innerText,visible:visible(el)}));
    throw Error(id+' '+phase+' missing or repeated control '+JSON.stringify({
     controls,connected:root.isConnected,current:active()?.dataset.questionId,visible:visible(root),
     state:root.querySelector('.example-walkthrough')?.dataset.step,hash:location.hash,
    }));
   }
   const nav=rect(next.parentElement),top=rect(document.querySelector('.topbar')).bottom;
   const footer=document.querySelector('main ~ footer');
   if(footer&&getComputedStyle(footer).visibility==='visible'&&rect(footer).height&&rect(footer).top<nav.top)
    problem(phase,'footer-above-controls',Math.ceil(nav.top-rect(footer).top));
   // Opening #return-question can reserve the header twice. Also check
   // later steps because a shorter card can expose the previous line again.
   for(const selector of ['.focused-hero','#return-question > h2']){
     const element=document.querySelector(selector);
     if(!element||!visible(element))continue;
     const bounds=rect(element);
     if(bounds.top<top-2&&bounds.bottom>top+2)
       problem(phase,'clipped-introduction',{selector,top:bounds.top,bottom:bounds.bottom});
   }
   const b=rect(next),pos=[b.x+b.width/2,b.y+b.height/2];
   if(!next.contains(document.elementFromPoint(...pos))||b.bottom>innerHeight+1||b.top<top-1)
    problem(phase,'button',pos);
   if(center&&center.some((v,i)=>Math.abs(v-pos[i])>2))problem(phase,'moved',[center,pos]);
   center??=pos;
   const scope=phase.startsWith('answer')?'.walkthrough-current,.walkthrough-visuals>*,.walkthrough-visuals>.focused-coordinate>*':'[data-step-content]';
   const parts=all(scope).map(rect).filter(r=>r.height);
   if(!parts.length)problem(phase,'empty');
   const up=Math.ceil(Math.max(0,...parts.map(r=>top-r.top)));
   const down=Math.ceil(Math.max(0,...parts.map(r=>r.bottom-nav.top)));
   const wide=document.documentElement.scrollWidth-innerWidth;
   if(up>2||down>2||wide>1)problem(phase,'fit',{up,down,wide});
   if(root.querySelector('.math-error,.katex-error'))problem(phase,'math');
   // The two arrows grow from the center. Check their common origin
   // throughout playback, then compare the tips to the outer ticks.
   for(const measure of all('.m1alg-distances')){
    const arrows=[...measure.querySelectorAll('.m1alg-arrow')];
    const positions=()=>[...measure.nextElementSibling.querySelectorAll('.m1alg-mark')].map(el=>{
     const box=rect(el);return (box.left+box.right)/2;
    });
    if(arrows.length!==2||positions().length!==3){
     problem(phase,'distance-markers',{arrows:arrows.length,marks:positions()});continue;
    }
    let previous=0;
    const start=performance.now();
    for(;;){
     const [left,right]=arrows.map(rect);
     const [a,center,b]=positions();
     const ends=[left.left,left.right,right.left,right.right];
     const detail={marks:[a,center,b],ends};
     if(Math.max(Math.abs(left.right-center),Math.abs(right.left-center),Math.abs(left.width-right.width),
       previous-left.width,a-left.left,right.right-b)>1){
      problem(phase,'distance-motion',detail);break;
     }
     if(arrows.every(el=>el.style.width==='100%')){
      if(Math.max(Math.abs(left.left-a),Math.abs(right.right-b))>1)problem(phase,'distance-endpoints',detail);
      break;
     }
     if(performance.now()-start>5000){problem(phase,'distance-incomplete',detail);break;}
     previous=left.width;
     await frame();
    }
   }
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   while(walker.nextNode()){
    const n=walker.currentNode;
    if(!n.parentElement?.closest('.katex,script,style,title,desc')&&/\$|\\[a-zA-Z]+/.test(n.textContent)){
     problem(phase,'raw',n.textContent.slice(0,140));break;
    }
   }
   // The card can be narrower than the page. Measure individual KaTeX
   // runs because one formula can wrap onto several lines.
   for(const el of all(':is(p,h2,h3,h4,li,td,th,.option) > .formula:not(.display)')){
    if(el.getClientRects().length<=1||el.closest('foreignObject'))continue;
    const pieces=[...el.querySelectorAll('.katex-html > .base')].map(rect);
    const width=pieces.reduce((sum,b)=>sum+b.width,0);
    if(pieces.length>1&&width+2<el.parentElement.clientWidth&&Math.max(...pieces.map(b=>b.top))>=Math.min(...pieces.map(b=>b.bottom))){
     problem(phase,'split-short-expression',el.dataset.tex?.slice(0,140));break;
    }
   }
   for(const part of all('.katex-html > .base')){
    if(part.closest('foreignObject,.transfer-template,[aria-hidden="true"]:not(.katex-html)'))continue;
    const box=part.closest('.step,.question-body>h3,.hint,.option,.answer-result,.repair-card,.diagnostic-sequence');
    if(!box)continue;
    const line=rect(part),area=rect(box);
    if(!line.width)continue;
    const excess=Math.ceil(Math.max(area.left-line.left,line.right-area.right));
    if(excess>3){
     problem(phase,'outside',{excess,tex:part.closest('[data-tex]')?.dataset.tex.slice(0,140)});
     break;
    }
   }
   const bars=all('.formula.display,.options,.option,.hint,.step,.answer-result,.walkthrough-current,.katex-display,.katex-display>.katex').filter(e=>{
    const s=getComputedStyle(e);
    return ((/auto|scroll/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+1)||
     (/auto|scroll/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1));
   });
   if(bars.length)problem(phase,'scroll',bars.map(e=>e.className));
   // A learner can compare the question and the current step when both
   // fit. Measure text separately from the padding of a secondary action.
   if(parts.length&&(phase.startsWith('answer-')||phase.startsWith('repair-'))){
    const prompt=all('.question-body>h3')[0];
    const room=nav.top-top-16;
    let start=Math.min(...parts.map(r=>r.top));
    const end=Math.max(...parts.map(r=>r.bottom));
    // A status element in the DOM is not enough. The sticky top bar can
    // hide its text even if the actual worked step is fully on screen.
    const status=all('.feedback>h4')[0];
    if(status){
     const range=document.createRange();
     range.selectNodeContents(status);
     const ink=range.getBoundingClientRect();
     if(!ink.height||ink.bottom>nav.top+1||(ink.top<top-1&&(ink.bottom>top+1||end-rect(status).top<=room)))
      problem(phase,'covered-result',status.textContent);
     const title=all('.walkthrough-current>.steps>.step>div>strong:first-child')[0];
     if(title&&rect(title).top<ink.bottom&&rect(title).bottom>ink.top&&rect(title).right+8>ink.left)
      problem(phase,'overlapping-result',status.textContent);
    }
    if(prompt){
     const header=rect(prompt);
     if(header.top<top-2){
      (record.scrolledPrompt??=[]).push(phase);
      // A long question can sit above the current step. A fragment below
      // the top bar is distracting even in questions without diagrams.
      if(header.bottom>top+2)problem(phase,'partial-prompt',Math.ceil(header.bottom-top));
      (record.promptSpace??=[]).push({phase,needed:Math.ceil(end-header.top),room:Math.floor(room)});
     }
     if(end-header.top<=room){
      start=header.top;
      if(header.top<top-2)problem(phase,'lost-prompt',Math.ceil(top-header.top));
     }
    }
    // When the entire prompt is tall, preserve the diagram the proof refers to.
    const drawing=all('.question-body>[data-junior-diagram]')[0];
    if(drawing&&phase.startsWith('answer-')){
     const diagram=rect(drawing);
     if(end-diagram.top<=room&&diagram.top<top-2)
      problem(phase,'lost-givens',Math.ceil(top-diagram.top));
    }
    // In a WebKit subgrid even a one-pixel overflow here can alternate
    // between paints and trigger a new scroll while rereading the question.
    for(const toggle of all('.walkthrough-visuals>.moving-figure>.formula-reduced')){
     const figure=toggle.parentElement;
     if(getComputedStyle(figure).display!=='grid')continue;
     const excess=rect(toggle).bottom-rect(figure).bottom;
     if(excess>.5)problem(phase,'motion-switch-outside-grid',excess);
    }
    // A readable label can have a smaller hit area, or share part of
    // its hit area with the fixed controls. Measure the live phone layout
    // while the figure's playback switch is present, including after saving.
    const checkTargets=innerWidth<=440 && phase.startsWith('answer-') &&
     root.querySelector('.feedback .formula-reduced');
    const targets=[];
    for(const action of all('.question-help>.text-link,.example-walkthrough>.supplement:not([open])>summary,.repair-reading>.text-link,.feedback .formula-reduced')){
     const range=document.createRange();
     range.selectNodeContents(action);
     const text=range.getBoundingClientRect();
     const box=rect(action);
     if(checkTargets&&action.closest('.feedback')){
      const label=action.innerText.trim();
      if(Math.min(box.width,box.height)<43.95)
       problem(phase,'small-target',{label,width:box.width,height:box.height});
      if(box.top<top-1||box.bottom>nav.top+1||box.left< -1||box.right>innerWidth+1)
       problem(phase,'covered-target',{label,top:box.top-top,bottom:nav.top-box.bottom});
      for(const other of targets){
       if(Math.min(other.box.right,box.right)-Math.max(other.box.left,box.left)>1&&
          Math.min(other.box.bottom,box.bottom)-Math.max(other.box.top,box.top)>1)
        problem(phase,'overlapping-targets',[other.label,label]);
      }
      targets.push({box,label});
     }
     if(text.top<nav.top-1&&text.bottom>nav.top+1){
      const label=action.textContent.trim();
      if(box.bottom-start>room)(record.tightLinks??=[]).push({phase,label});
      problem(phase,'covered-link',label);
     }
     if(text.top>=top && text.bottom<=nav.top){
      const over=document.elementFromPoint(box.left+box.width/2,box.top+box.height/2);
      if(!action.contains(over))problem(phase,'blocked-action',action.textContent.trim());
     }
    }
    // On a short screen the solution can legitimately displace the question.
    // Check both directions after measuring the layout as it first appeared.
    if(prompt && record.scrolledPrompt?.includes(phase)){
     // Finish the second #return-question alignment and its ResizeObserver
     // callback before simulating a new scroll. Both can run in this frame.
     await settle();
     const original=scrollY;
     const checkControl=()=>{
      const box=rect(next);
      if(!next.contains(document.elementFromPoint(...pos))||
         Math.abs(box.left-b.left)>2||Math.abs(box.top-b.top)>2)
       problem(phase,'moved-while-rereading',pos);
     };
     scrollBy({top:rect(prompt).top-top-8,behavior:'instant'});
     await settle();
     const title=rect(prompt);
     if(title.top<top-1||title.bottom>rect(next.parentElement).top+1)
      problem(phase,'cannot-reread',{top:title.top,bottom:title.bottom});
     checkControl();
     scrollTo({top:original,behavior:'instant'});
     await settle();
     if(Math.abs(scrollY-original)>1||all(scope).some(e=>{
      const box=rect(e);
      return box.height&&(box.top<top-2||box.bottom>nav.top+2);
     }))problem(phase,'lost-step-after-rereading',{original,after:scrollY});
     checkControl();
    }
   }
   record.phases.push(phase);
  }
  await inspect('question');
  if(review){
   const prompt=root.querySelector('.question-body>h3').textContent;
   const help=()=>all('button[aria-label="復習するところを探す"]')[0];
   help().click();
   await settle();
   const [probe]=all('.diagnostic-sequence');
   if(expectedChecks&&(probe?.dataset.checkId!==expectedChecks[0]))problem('repair','wrong-first-check',probe?.dataset.checkId);
   if(probe){
     record.first=probe.dataset.checkId;
     if(probe.querySelector('.step-next'))await inspect('diagnostic');
     const direct=all('.diagnostic-sequence button').find(b=>b.innerText==='問題の考え方を見る');
     direct.click();
     await settle();
   }
   const [local]=all('.local-repair,.warmup-repair');
   if(!local)throw Error(id+' no local repair');
   const parts=[];
   const last=Number(local.dataset.last??0);
   if(!(last>=0&&last<30))throw Error(id+' excessive or empty repair');
   for(let stage=0;stage<=last;stage++){
    if(stage)button().click();
    await inspect('repair-'+stage);
    const part=local.querySelector('.repair-card')?.dataset.part??'warmup';
    parts.push(part);
    if(Number(local.dataset.stage??0)!==stage)problem('repair-'+stage,'stage');
    if(part==='check'&&local.querySelector('.repair-solution'))problem('repair-'+stage,'early-solution');
    if(part==='diagram'&&!all('.repair-card svg:not(.katex *),.repair-card .m1alg-axis-track').some(e=>{const {width,height}=rect(e);return width>4&&height>0}))problem('repair-'+stage,'empty-figure');
    if(part==='diagram'){
     for(const axis of all('.repair-card .m1alg-axis')){
      const line=axis.querySelector('.m1alg-axis-track');
      const marks=[...axis.querySelectorAll('.m1alg-mark')];
      if(!visible(line)||!marks.length||!marks.every(m=>visible(m)&&m.querySelector('.katex')))problem('repair-'+stage,'empty-number-line');
     }
    }
    if(part==='solution'&&!all('.repair-solution').some(p=>p.textContent.trim()))problem('repair-'+stage,'empty-solution');
   }
   if(parts.includes('check')&&!parts.includes('solution'))problem('repair','missing-answer');
   record.parts=parts;
   // A closed disclosure is also available before retry. Reconstruct the
   // authored math from the displayed components, including the summaries.
   const norm=value=>value.replace(/\s/g,"").replace(/\\[dt]frac(?![a-zA-Z])/g,"\\frac").replace(/。$/,"");
   const source=node=>{
    const copy=node.cloneNode(true);
    for(const formula of copy.querySelectorAll(".formula[data-tex]"))formula.replaceWith("$"+formula.dataset.tex+"$");
    return copy.textContent;
   };
   const extras=[...local.querySelectorAll(".repair-additional .supplement")];
   record.extra=extras.length;
   if(local.querySelector(".repair-additional")&&!extras.length)problem("repair","empty-more-examples");
   for(const extra of extras){
    const title=source(extra.querySelector("summary"));
    const expression=extra.querySelector(":scope > .formula.display");
    const fields=[title,...source(extra.querySelector("p")).split("\n")];
    if(expression)fields.push(title+" $"+expression.dataset.tex+"$");
    if(fields.some(t=>norm(t)===norm(statement)))problem("repair","pending-answer-in-extra",title);
    if(extra.querySelector(".math-error"))problem("repair","hidden-math-error",title);
   }
   if(button().innerText!=='元の問いに戻る')problem('repair','missing-return');
   button().click();
   await inspect('retried');
   if(active()?.dataset.questionId!==id||active().querySelector('.question-body>h3')?.textContent!==prompt)
    problem('retried','changed-question');
   if(all('.review-guide,.feedback').length||!help())problem('retried','obstructed');
   output.push(record);
   continue;
  }
  const hint=()=>all('.question-aids button').find(b=>b.textContent.includes('ヒント'));
  let iHint=0;
  while(hint()&&iHint<=hints){
   hint().click();
   await inspect('hint-'+ ++iHint);
  }
  if(iHint<hints||hint())problem('hint','unavailable',iHint);
  button().click();
  for(let s=0;s<=steps;s++){
   await inspect('answer-'+(s+1));
   if(!root.querySelector('.feedback'))throw Error(id+' no feedback');
   if(paper&&/解けた$/.test(button().textContent)){
    if(iHint&&button().textContent==='自力で解けた')problem('answer','unassisted-after-hint');
    // The positive action moves straight to the next task. The other
    // route keeps the solution available, with a heading and repair link.
    const keep=all('.feedback .step-previous')[0];
    if(keep?.textContent!=='復習に残す'){
     problem('answer-'+(s+1),'missing-review-action');break;
    }
    keep.click();
    await inspect('answer-confirmed');
    if(!all('.feedback h4').length||button().textContent!=='次へ'||!all('.feedback .question-help button').length)
     problem('answer-confirmed','missing-review-route');
    const saved=JSON.parse(localStorage.getItem("mathcanvas.math2.progress.v1")).attempts.filter(a=>a.exerciseId===id);
    if(saved.length!==1||saved[0].outcome!=='retry'||saved[0].method!=='self')
     problem('answer-confirmed','wrong-review-attribution');
    break;
   }
   if(!paper&&s+1>=steps)break;
   if(s===steps){problem('answer','incomplete',button().textContent);break;}
   button().click();
  }
  if(record.phases.length<1+iHint+steps)problem('answer','missing step');
  output.push(record);
 }
 return output;
}
let index=0;
async function worker(){
 const context=await browser.newContext({...(engine==='webkit'&&width<=430?devices['iPhone 13']:{}),
  viewport:{width,height},deviceScaleFactor:1,reducedMotion,locale:'ja-JP'});
 await context.addInitScript(observeLessonEntry);
 await context.addInitScript(installFillCheck);
 await context.addInitScript(installPictureWait);
 // Never use or modify a student's storage.
 await context.addInitScript(()=>localStorage.removeItem("mathcanvas.math2.progress.v1"));
 let page,count=0,current;
 try{
  while(index<jobs.length){
   const job=jobs[index++];current=job.slug;
   if(!page||count++%24===0){
    if(page)await page.close();
    page=await context.newPage();
    page.on('pageerror',e=>errors.push({slug:current,error:e.message}));
   }
   try{
    const measure=async questions=>{
     const url=base+'/learn/'+current+ext+'?exercise='+questions[0].id+'#return-question';
     // An immediate recheck of the final batch item can have the same
     // fragment URL. Chromium can then keep the already solved question.
     if(page.url()===url)await page.reload({waitUntil:'domcontentloaded'});
     else await page.goto(url,{waitUntil:'domcontentloaded'});
     await page.locator('#return-question .question:visible').waitFor({timeout:15000});
     await verifyFirstPane(page,"return");
     const readings=await page.evaluate(measureBatch,questions);
     assert.deepEqual(readings.map(r=>r.id),questions.map(q=>q.id));
     assert.ok(readings.every(r=>r.reducedMotion===reducedMotion));
     return readings;
    };
    const batch=await measure(job.questions);
    // A synthetic popstate used to reuse one document can restore the old
    // scroll offset. Always open the real URL for such a candidate and keep
    // both readings. Never dismiss a failure on a direct navigation.
    for(let i=1;i<batch.length;i++){
     const synthetic=batch[i].problems;
     const shifted=keepPrompt?hiddenSteps(batch[i]):[];
     if(keepSavedPrompt&&savedOutOfView(batch[i]))shifted.push('answer-confirmed');
     if(!shifted.length&&!synthetic.some(p=>['fit','lost-prompt','partial-prompt','covered-result','overlapping-result','covered-link','blocked-action',
       'small-target','covered-target','overlapping-targets','clipped-introduction',
       'motion-switch-outside-grid','cannot-reread','moved-while-rereading','lost-step-after-rereading'].includes(p.issue)))continue;
     const [direct]=await measure([job.questions[i]]);
     batch[i]={...direct,synthetic,...(shifted.length?{syntheticHiddenSteps:shifted}:{})};
    }
    rows.push(...batch);
    await appendFile(ledger,batch.map(r=>JSON.stringify(r)).join('\n')+'\n');
    if(index%15===0)console.log(rows.length,'/',selected.length,'flagged',rows.filter(r=>r.problems.length).length);
   }catch(e){
    errors.push({slug:current,error:String(e).slice(0,300)});
    console.error(current,String(e).slice(0,190));
    if(errors.length>10)throw e;
   }
  }
 }finally{await context.close()}
}
try{
 await Promise.all(Array.from({length:Number(env.MATHCANVAS_WORKERS??1)},worker));
}finally{
 await browser.close();
 const hiddenDuringAnswer=rows.flatMap(row=>{
  const steps=hiddenSteps(row);
  return steps.length?[{id:row.id,steps}]:[];
 });
 const report={engine,width,height,reducedMotion,mode:name,expected:selected.length,observed:rows.length,lessons:byLesson.size,
  hiddenDuringAnswer,hiddenAfterSave:rows.filter(savedOutOfView).map(r=>r.id),
  scrolledPrompts:rows.reduce((n,r)=>n+(r.scrolledPrompt?.length??0),0),tightLinks:rows.reduce((n,r)=>n+(r.tightLinks?.length??0),0),
  phases:rows.reduce((n,r)=>n+r.phases.length,0),directRechecks:rows.filter(r=>r.synthetic).length,flagged:rows.filter(r=>r.problems.length),errors};
 await writeFile(output+'/'+name+'.json',JSON.stringify(report,null,2));
 console.log(engine,width,height,rows.length,name,report.phases,'states',report.flagged.length,'flagged',errors.length,'errors');
 assert.equal(rows.length,selected.length);
 assert.equal(new Set(rows.map(r=>r.id)).size,selected.length);
 assert.equal(errors.length,0);
 assert.equal(report.flagged.length,0);
 if(keepSavedPrompt)
  assert.deepEqual(report.hiddenAfterSave.slice(0,5),[],'Question moved above the header after saving');
 if(keepPrompt)
  assert.deepEqual(hiddenDuringAnswer.slice(0,5),[],'Question moved above the header during a worked answer');
}
