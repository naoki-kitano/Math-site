// Follow the same primary action from a question to its actual answer figure.
// The two legacy subject commands use this runner too. Include optional proof
// lemmas, which are available earlier and must never add a blank graph turn.
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadDisplay,catalogue as displayCatalogue} from './test-display-module.mjs';
import {loadContent} from './content-module.mjs';

const {distinctSteps}=await loadContent('../lib/step-heading');
const {default:Answer,answerPicture}=await loadDisplay('ExerciseAnswerDiagram');
const {questionBank:exercises}=displayCatalogue;
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const {devices,[engine]:driver}=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)('playwright');
const base=(process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000').replace(/\/$/,'');
const ext=process.env.MATHCANVAS_STATIC==='1'?'.html':'';
const output=process.env.MATHCANVAS_SCREENSHOTS;
const selected=new Set(process.env.MATHCANVAS_SLUGS?.split(',').filter(Boolean));
const shots=new Set([
 'm1-quadratic-graph-graph-vertex-form-2-v1','m1-histogram-draw-histogram-one-v1',
 'm1-boxplot-draw-boxplot-one-v1','m1-scatterplot-paired-points-1-v1',
 'm1-proof-contradiction-irrational-root-extra-1-v1','m1-simultaneous-inequalities-empty-1-v1',
 'inequality-regions-guided-half-plane-region-1-v1','trig-graphs-practice-negative-v1',
 'inequality-regions-practice-half-plane-region-3-v1','inequality-regions-review-half-plane-region-1-v1',
 'inequality-regions-practice-intersection-region-2-v1','inequality-regions-practice-intersection-region-3-v1',
 'inequality-regions-review-intersection-region-1-v1','chapter-three-check-practice-intersection-region-v1',
 'trig-equations-practice-double-v1','trig-equations-practice-product-v1',
 'trig-inequalities-review-tangent-v1','exponential-graph-practice-graph-read-v1',
]);

function measure(el){
 const shown=e=>e.getClientRects().length>0;
 const rect=e=>e.getBoundingClientRect();
 const bars=[...el.querySelectorAll('*')].filter(e=>e instanceof HTMLElement&&e.clientHeight&&e.clientWidth&&
   ((/auto|scroll/.test(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1)||
   (/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+1))).map(e=>e.className);
 const clipped=[...el.querySelectorAll('foreignObject')].filter(shown).flatMap(box=>{
  if(getComputedStyle(box).overflow==='visible')return [];
  const b=rect(box);
  // SVG labels switch to native MathML where supported. A hidden
  // KaTeX HTML copy reports a zero rectangle at the viewport origin.
  return [...box.querySelectorAll('.katex-html>.base,.katex-mathml semantics > :first-child')].filter(e=>{
   if(!shown(e))return false;
   const r=rect(e);
   return r.width&&r.height&&(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2);
  }).map(e=>e.closest('[data-tex]')?.getAttribute('data-tex'));
 });
 const used=[...new Set([...el.querySelectorAll('.katex-html span')].filter(s=>s.textContent.trim()&&shown(s))
  .map(s=>getComputedStyle(s).fontFamily.split(',')[0].replaceAll('"','')).filter(f=>f.startsWith('KaTeX_')))];
 const loaded=[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replaceAll('"',''));
 const next=[...el.querySelectorAll('.step-next')].filter(shown);
 const nav=rect(next[0].parentElement),button=rect(next[0]);
 const top=rect(document.querySelector('.topbar')).bottom;
 const parts=[...el.querySelectorAll('[data-step-content],.walkthrough-current,.walkthrough-visuals>*,.walkthrough-visuals>.focused-coordinate>*')].filter(shown);
 const up=Math.ceil(Math.max(0,...parts.map(e=>top-rect(e).top)));
 const down=Math.ceil(Math.max(0,...parts.map(e=>rect(e).bottom-nav.top)));
 const figure=el.querySelector('.feedback .example-walkthrough');
 const drawn=figure&&[...figure.querySelectorAll('.walkthrough-current,.walkthrough-visuals')].some(e=>
  [...e.querySelectorAll('figure,svg[role=img],.m1alg-number-lines')].some(shown));
 return {bars,clipped,up,down,mathErrors:el.querySelectorAll('.math-error,.katex-error').length,
  pageOverflow:document.documentElement.scrollWidth>innerWidth+1,fontReady:used.every(f=>loaded.includes(f)),
  drawn:!!drawn,action:next[0].innerText,count:next.length,
  center:[button.x+button.width/2,button.y+button.height/2],buttonVisible:button.bottom<=innerHeight+1&&button.top>=top};
}
export async function checkAnswers(subject){
 const cases=exercises.filter(q=>(!selected.size||selected.has(q.lesson))&&
  (!subject||(q.lesson.startsWith('m1-')?'数学I':'数学II')===subject)&&renderToStaticMarkup(React.createElement(Answer,{exercise:q})));
 assert.ok(cases.length,'No matching answer diagrams');
 if(output)await mkdir(output,{recursive:true});
 const browser=await driver.launch({executablePath:process.env.MATHCANVAS_BROWSER,headless:true});
 const results=[],failures=[];
 try{
  for(const width of (process.env.MATHCANVAS_WIDTHS??'320,390,1200').split(',').map(Number)){
   const height=Number(process.env.MATHCANVAS_HEIGHT)||(width<=320?568:width<=420?664:850);
   const page=await browser.newPage({...(engine==='webkit'&&width<=420?devices['iPhone 13']:{}),
    viewport:{width,height},deviceScaleFactor:1,locale:'ja-JP',reducedMotion:'reduce'});
   page.on('pageerror',e=>failures.push({width,error:e.message}));
   for(const q of cases){
    const picture=answerPicture(q),graph=!!picture,steps=distinctSteps(q.steps).length;
    // Walk through the entire solution. A construction can belong in the
    // middle of the proof. A narrow screen splits only optional pairings.
    const split=graph&&!picture.comparisons&&picture.pair!=="always"&&width<760&&height<=740;
    const count=graph?steps+Number(split):1;
    const expected=picture?.comparisons?[...picture.comparisons.keys()].map(i=>i+1):
      picture?[(picture.after??steps)+Number(split)]:[];
    const frames=[],id=q.id;
    try{
     await page.goto(base+'/learn/'+q.lesson+ext+'?exercise='+id+'#return-question',{waitUntil:'domcontentloaded'});
     const question=page.locator('[data-question-id="'+id+'"]:visible');
     await question.waitFor();
     assert.equal(await question.locator('.feedback').count(),0,id);
     const button=question.locator('.step-next:visible');
     const inspect=async n=>{
      await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
      const state=await question.evaluate(measure);
      const {bars,clipped,mathErrors,pageOverflow,fontReady,up,down,center,count,buttonVisible}=state;
      const moved=n&&center.some((x,i)=>Math.abs(x-frames[0].center[i])>2);
      if(bars.length||clipped.length||mathErrors||pageOverflow||!fontReady||up>2||down>2||count!==1||!buttonVisible||moved){
       failures.push({id,width,n,...state});
       if(output)await page.screenshot({path:output+'/'+id+'-'+width+'-'+n+'-fail.png'});
      }
      frames.push(state);
      return state;
     };
     await inspect(0);
     // Paper self-assessment and plain reveal should both reach the same graph.
     const self=q.kind==='paper'&&width<390;
     if(self)await button.click();
     else await question.getByRole('button',{name:/^(解答を見る|解説を見る)$/}).click();
     await question.locator('.feedback').waitFor();
     for(let i=1;i<=count;i++){
      const state=await inspect(i);
      assert.equal(state.drawn,expected.includes(i),id+" figure at frame "+i);
      if(!graph){
       const lemma=question.locator('.m1-logic-lemma');
       await lemma.locator('summary').click();
       await lemma.locator('p').waitFor();
       await page.evaluate(()=>document.fonts.ready);
       const open=await question.evaluate(measure);
       if(open.bars.length||open.clipped.length||open.mathErrors||open.pageOverflow||!open.fontReady)failures.push({id,width,lemma:open});
      }else if(self){
       assert.equal(state.action==="自力で解けた",i===count,id+" assessment at "+i);
      }
      if(output&&shots.has(id)&&(state.drawn||!graph))
        await page.screenshot({path:output+'/'+id+'-'+width+(expected.length>1?'-'+i:'')+'.png'});
      if(picture?.comparisons&&i===expected[0]){
       const walkthrough=question.locator(".example-walkthrough");
       const summary=walkthrough.locator("summary").first();
       await summary.evaluate(el=>el.scrollIntoView({block:"center"}));
       await summary.click();
       const both=walkthrough.locator("details[open] .moving-figure svg:visible");
       await both.last().waitFor();
       const overview=await both.evaluateAll(nodes=>nodes.map(n=>[
        1+[...n.closest(".comparison-steps").children].indexOf(n.closest(".comparison-steps > div")),
        n.dataset.time,
       ]));
       assert.deepEqual(overview,expected.map(n=>[n,"1"]),id+" overview");
       assert.equal(await walkthrough.locator(".formula-reduced:visible").count(),0,id);
       if(output&&shots.has(id))await page.screenshot({path:output+'/'+id+'-'+width+'-overview.png'});
       await summary.click();
       await walkthrough.locator(".walkthrough-current").waitFor();
       assert.equal(await walkthrough.getAttribute("data-step"),String(i-1),id);
       assert.equal((await question.evaluate(measure)).drawn,true,id);
       if(i>1){
        await walkthrough.locator(".step-previous").click();
        assert.equal(await walkthrough.getAttribute("data-step"),String(i-2),id);
        assert.equal((await question.evaluate(measure)).drawn,expected.includes(i-1),id);
        await button.click();
        await walkthrough.locator(".moving-figure").waitFor();
        assert.equal(await walkthrough.getAttribute("data-step"),String(i-1),id);
       }
      }
      if(i<count)await button.click();
     }
     assert.equal(frames.filter(f=>f.drawn).length,expected.length,id);
     assert.equal(frames.length,count+1,id);
     results.push({id,width,height,graph,frames});
    }catch(error){failures.push({id,width,error:String(error).slice(0,400)});}
   }
   await page.close();
  }
  const report={engine,cases:cases.length,states:results.reduce((n,row)=>n+row.frames.length,0),results,failures};
  if(output)await writeFile(output+'/results.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({engine,questions:cases.length,states:report.states,failures:failures.length}));
  assert.deepEqual(failures.slice(0,5),[]);
 }finally{await browser.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await checkAnswers();
