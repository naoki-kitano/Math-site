import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadContent} from './content-module.mjs';
const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const {chromium}=require('playwright');
const {lessons}=await loadContent('lessons');
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000';
const isStatic=process.env.MATHCANVAS_STATIC==='1';
const url=slug=>`${base}/learn/${slug}${isStatic?'.html':''}`;
const browser=await chromium.launch(process.env.MATHCANVAS_BROWSER?{executablePath:process.env.MATHCANVAS_BROWSER,headless:true,args:['--no-sandbox']}:{channel:'msedge',headless:true});
const report=[];
try{
 for(const width of [1100,390]){
  const context=await browser.newContext({viewport:{width,height:950},reducedMotion:'reduce'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const visible=()=>page.locator('[data-task-pane]:visible').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-task-pane')));
  const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const next=root=>root.locator('.learning-step-controls:visible').getByRole('button',{name:'次へ',exact:true});
  const previous=root=>root.locator('.learning-step-controls:visible').getByRole('button',{name:'前へ',exact:true});
  const helpBack=()=>page.locator('.lesson-body > .learning-step-controls:visible').getByRole('button',{name:'前へ',exact:true});
  const progress=async()=>Number(await page.getByRole('progressbar').getAttribute('aria-valuenow'));
  const finishQuestions=async pane=>{
   for(let i=0;i<40;i++){
    if(!await pane.isVisible())return;
    const q=pane.locator('.question:visible').first();await q.waitFor();
    const reveal=q.getByRole('button',{name:/^(解答から確かめる|解説を見る)$/});
    if(await reveal.count())await reveal.click();
    const full=q.locator('.example-walkthrough > details');
    if(await full.count()&&!await full.evaluate(e=>e.open)){await full.locator('summary').click();await settle();}
    await next(q).click();await settle();
   }
   throw Error('Practice did not enter the next task within the expected number of questions');
  };
  await page.goto(url('logarithm-laws'),{waitUntil:'networkidle'});
  await page.locator('[data-task-pane="prepare"]').waitFor();assert.deepEqual(await visible(),['prepare']);
  assert.equal(await page.locator('.task-menu').count(),0);
  for(const name of ['まず図で確かめる','基本の説明','練習から'])assert.equal(await page.getByRole('link',{name,exact:true}).count(),0);
  assert.equal(await page.locator('[data-task-pane="prepare"] .review-check').isVisible(),true);
  assert.equal(await page.locator('[data-task-pane="prepare"] .option').first().isVisible(),true);
  const preparation=page.locator('[data-task-pane="prepare"]');
  for(const check of ['log','exponent']){
    assert.equal(await preparation.locator('.review-check').getAttribute('data-check-id'),check);
    await preparation.locator('.step-next').click();
    await preparation.getByRole('status').waitFor();
    await preparation.locator('.step-next').click();
  }
  const throughOperation=async slug=>{
    const drawing=page.locator('[data-task-pane="operation"]:visible [data-operation="'+slug+'"]');
    await drawing.waitFor();
    const last=Number(await drawing.getAttribute('data-last'));
    for(let i=0;i<=last;i++){
      assert.equal(Number(await drawing.getAttribute('data-stage')),i);
      await next(drawing).click();
    }
    assert.deepEqual(await visible(),['example-0']);
  };
  assert.equal(await page.locator('[data-task-pane="warmup"]').count(),0);
  assert.deepEqual(await visible(),['basics']);assert.equal(await page.locator('.formula-progress:visible').count(),0);
  assert.equal(await page.locator('.focused-navigation:visible').count(),0);
  const formula=page.locator('[data-formula-lesson="logarithm-laws"]');
  assert.equal(await formula.locator('.start-check:visible').count(),1);
  await next(formula).click();assert.equal(await formula.locator('.start-check:visible').count(),1);
  await formula.locator('path[marker-end]').first().waitFor();assert.equal(await formula.locator('path[marker-end]').count(),2);
  await next(formula).click();assert.equal(await formula.locator('.start-check:visible').count(),1);
  await next(formula).click();await throughOperation('logarithm-laws');
  const walkthrough=page.locator('#first-example .example-walkthrough');
  assert.equal(await walkthrough.locator('[aria-live] .step').count(),1);
  const initialExampleProgress=await progress();
  await walkthrough.getByText('解説をまとめて読む',{exact:true}).click();await settle();assert.ok(await progress()>initialExampleProgress);
  await walkthrough.getByText('解説をまとめて読む',{exact:true}).click();await settle();assert.equal(await progress(),initialExampleProgress);
  await next(walkthrough).click();assert.equal(await walkthrough.locator('[aria-live] .step').count(),1);
  await next(walkthrough).click();await next(walkthrough).click();assert.deepEqual(await visible(),['example-1']);
  const secondExample=page.locator('[data-task-pane="example-1"]');
  await secondExample.getByText('解説をまとめて読む',{exact:true}).click();await settle();await next(secondExample).click();assert.deepEqual(await visible(),['guided-all']);
  const guided=page.locator('[data-task-pane="guided-all"]');await finishQuestions(guided);assert.deepEqual(await visible(),['practice']);
  const question=page.locator('#practice .question:visible').first(),id=await question.getAttribute('data-question-id');
  const hint=question.getByRole('button',{name:'ヒント',exact:true});assert.equal(await hint.isEnabled(),true);
  await hint.click();await previous(question).click();assert.deepEqual(await visible(),['guided-all']);
  await next(guided).click();assert.deepEqual(await visible(),['practice']);
  assert.equal(await question.getAttribute('data-question-id'),id);assert.equal(await question.locator('.hint:visible').count(),1);
  assert.equal(await question.getByRole('button',{name:'ここまでにする',exact:true}).count(),0);
  await question.getByRole('button',{name:/^(解答から確かめる|解説を見る)$/}).click();
  await question.getByRole('button',{name:'ここまでにする',exact:true}).click();assert.deepEqual(await visible(),['help']);
  await helpBack().click();assert.deepEqual(await visible(),['practice']);
  await page.goto(url('m3-sequence-radical-limit')+'?exercise=m3-sequence-radical-limit-reciprocal-1-v1#return-question',{waitUntil:'networkidle'});
  const returned=page.locator('#return-question .question');await returned.waitFor();assert.deepEqual(await visible(),['return']);
  await returned.getByRole('button',{name:'復習するところを探す',exact:true}).click();assert.equal(await returned.locator('.review-guide:visible').count(),1);
  assert.equal(await returned.locator(':scope > div:first-child:visible').count(),0);
  await page.evaluate(()=>{location.hash='#basics';});await page.locator('[data-task-pane="basics"]:visible').waitFor();
  await page.getByRole('button',{name:'元の問題に戻る',exact:true}).click();assert.equal(await returned.locator('.review-guide:visible').count(),1);
  await returned.getByRole('button',{name:'閉じる',exact:true}).click();await returned.getByRole('button',{name:'答え合わせ',exact:true}).click();
  assert.equal(await returned.getByRole('button',{name:'説明で解けた',exact:true}).count(),0);
  await returned.locator('.feedback').getByText('解説をまとめて読む',{exact:true}).click();
  await returned.getByRole('button',{name:'説明で解けた',exact:true}).waitFor({state:'visible'});await returned.getByRole('button',{name:'説明で解けた',exact:true}).click();
  const records=await page.evaluate(()=>JSON.parse(localStorage.getItem('mathcanvas.math2.progress.v1')||'{"attempts":[]}').attempts);
  assert.ok(records.some(a=>a.exerciseId==='m3-sequence-radical-limit-reciprocal-1-v1'&&a.outcome==='assisted'));assert.ok(records.every(a=>a.outcome!=='independent'));
  await page.goto(url('m3-derivative-definition')+'#practice',{waitUntil:'networkidle'});
  const practice=page.locator('[data-task-pane="practice"]');await practice.locator('.question:visible').waitFor();
  assert.equal(await practice.getByRole('button',{name:'別の問題を解く',exact:true}).count(),0);
  await finishQuestions(practice);assert.deepEqual(await visible(),['help']);
  await helpBack().click();assert.deepEqual(await visible(),['practice']);await finishQuestions(practice);assert.deepEqual(await visible(),['help']);
  await page.locator('[data-task-pane="help"]').getByRole('button',{name:'別の問題を解く',exact:true}).click();
  assert.deepEqual(await visible(),['practice-extra']);assert.equal(await page.locator('.question:visible').count(),1);
  await page.goBack({waitUntil:'networkidle'});await page.locator('[data-task-pane="help"]:visible').waitFor();assert.deepEqual(await visible(),['help']);
  await page.goForward({waitUntil:'networkidle'});await page.locator('[data-task-pane="practice-extra"]:visible').waitFor();assert.deepEqual(await visible(),['practice-extra']);
  const extra=page.locator('[data-task-pane="practice-extra"]');await finishQuestions(extra);
  assert.deepEqual(await visible(),['help']);await helpBack().click();assert.deepEqual(await visible(),['practice-extra']);
  await page.goBack({waitUntil:'networkidle'});await page.locator('[data-task-pane="help"]:visible').waitFor();
  await helpBack().click();assert.deepEqual(await visible(),['practice-extra']);
  await page.goto(url('logarithm-laws')+'#example-2',{waitUntil:'networkidle'});
  await page.locator('[data-task-pane="example-1"]:visible').waitFor();assert.deepEqual(await visible(),['example-1']);
  await page.goto(url('m3-derivative-definition')+'#basics',{waitUntil:'networkidle'});
  const reader=page.locator('.basics-reader');await reader.waitFor();
  assert.equal(await reader.locator('.basic-passage:visible').count(),1);
  const lesson=lessons.find(l=>l.slug==='m3-derivative-definition'),passages=lesson.introduction.length+(lesson.introduction.includes(lesson.rule)?0:1);
  for(let i=1;i<passages;i++)await next(reader).click();assert.equal(await reader.locator('.basic-context:visible').count(),1);
  const completeReadingProgress=await progress();await previous(reader).click();const priorReadingProgress=await progress();assert.ok(priorReadingProgress<completeReadingProgress);
  await reader.getByText('説明をまとめて読む',{exact:true}).click();await settle();assert.equal(await progress(),completeReadingProgress);assert.equal(await reader.locator('.basic-passage:visible').count(),0);
  await reader.getByText('説明をまとめて読む',{exact:true}).click();await settle();assert.equal(await progress(),priorReadingProgress);
  await page.goto(url('logarithm-base-change'),{waitUntil:'networkidle'});
  assert.deepEqual(await visible(),['basics']);
  const baseFormula=page.locator('[data-formula-lesson="logarithm-base-change"]');await baseFormula.waitFor();
  const fraction=baseFormula.locator('.base-change-target');
  assert.equal(await fraction.isVisible(),false);
  await next(baseFormula).click();await fraction.waitFor();
  assert.equal(await baseFormula.getAttribute('data-stage'),'1');
  for(let i=0;i<2;i++)await next(baseFormula).click();
  assert.equal(await baseFormula.getAttribute('data-stage'),'3');assert.equal(await baseFormula.locator('.start-check:visible').count(),1);
  await next(baseFormula).click();await throughOperation('logarithm-base-change');
  for(const exampleId of ['example-0','example-1']){
   const walk=page.locator('[data-task-pane="'+exampleId+'"]:visible .example-walkthrough');
   await walk.getByText('解説をまとめて読む',{exact:true}).click();await settle();await next(walk).click();
  }
  assert.deepEqual(await visible(),['guided-all']);
  await finishQuestions(page.locator('[data-task-pane="guided-all"]'));
  assert.equal(await page.locator('#practice:visible .question').getAttribute('data-question-id'),'logarithm-base-change-ready-base-change-value-1-v1');
  await page.goto(url('logarithm-laws')+'#warmup',{waitUntil:'networkidle'});
  await page.locator('[data-formula-lesson="logarithm-laws"]:visible').waitFor();assert.deepEqual(await visible(),['basics']);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  assert.deepEqual(errors,[]);report.push({width,oneTaskAtATime:true,noJumpMenu:true,prerequisitesBeforeExplanations:true,applicationsAfterExamples:true,hintPreserved:true,reviewPreserved:true,paperRatingAfterExplanation:true,assistancePreserved:true,optionalExtraPractice:true,browserHistory:true,exampleDeepLink:true,baseChangeMotion:true,fullReadingProgress:true});
  await context.close();
 }
 console.log(JSON.stringify({isStatic,report}));
}finally{await browser.close();}
