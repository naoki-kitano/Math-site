// Replay both preparation branches, then try the warm-up's own short check.
// No saved student data are used. The browser context is disposable.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { loadContent } from './content-module.mjs';

const { lessons, exercises } = await loadContent('lessons');
const { preparationChecks } = await loadContent('prerequisite-checks');
const { lessonQuestionOrder } = await loadContent('lesson-question-order');
const byLesson = Map.groupBy(exercises, item => item.lesson);
const selected = process.env.MATHCANVAS_SLUGS?.split(',');
const tasks = lessons.filter(lesson=>!selected || selected.includes(lesson.slug)).map(lesson=>({
  slug: lesson.slug,
  checks: preparationChecks(lesson.slug),
  warmup: lessonQuestionOrder(lesson, byLesson.get(lesson.slug)).warmup.map(q=>q.id),
})).filter(l=>l.checks.length || l.warmup.length);
assert.ok(tasks.length, 'No preparation or warm-up tasks');
const base = (process.env.MATHCANVAS_CHECK_URL ?? 'http://localhost:3000').replace(/\/$/, '');
const ext = process.env.MATHCANVAS_STATIC === '1' ? '.html' : '';
const [width,height] = (process.env.MATHCANVAS_VIEWPORT ?? '320x568').split('x').map(Number);
const out = process.env.MATHCANVAS_SCREENSHOTS ?? 'outputs/entry-repair';
const engine = process.env.MATHCANVAS_ENGINE ?? 'webkit';
const playwright = createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)('playwright');
const browser = await playwright[engine].launch({executablePath: process.env.MATHCANVAS_BROWSER});
const records = [], errors = [];
await mkdir(out,{recursive:true});

// Executed inside the page to avoid accidental scrolling by the test driver.
async function walk({checks,warmup}) {
  const active = ()=>document.querySelector('.task-pane:not([hidden])');
  const visible = el=>el && el.getClientRects().length>0;
  const settle = async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  };
  const button = (el,end)=>[...el.querySelectorAll('button')].find(b=>visible(b) && b.innerText.endsWith(end));
  const click = async el=>{
    if (!visible(el)||el.disabled) throw Error('Missing or inactive control '+el?.textContent);
    el.click();
    await settle();
  };
  const next = ()=>[...active().querySelectorAll('.step-next')].find(visible);
  const advance = ()=>click(next());
  const edge = el=>Math.ceil(el.getBoundingClientRect().bottom - next().parentElement.getBoundingClientRect().top);
  const health = ()=>{
    if (active().querySelector('.math-error,.katex-error')) throw Error('Math rendering');
    if (document.documentElement.scrollWidth>innerWidth+2) throw Error('Horizontal overflow');
  };
  const result = [];
  await settle();
  health();
  // Check the fresh view before anything in the page has been clicked.
  // A later click can scroll a hidden choice back into view.
  const current = active();
  const firstCard = current.querySelector(':scope > .panel, :scope > .question');
  if (!visible(firstCard)||!visible(next())) throw Error('Missing opening question or action');
  const opening = {
    top: Math.round(current.querySelector('h2').getBoundingClientRect().top),
    edge: edge(firstCard),
    scroll: Math.round(scrollY),
    choices: firstCard.querySelectorAll('.option').length
  };
  if (innerWidth>=320 && innerWidth<760 && innerHeight>=568 && innerHeight<=740) {
    const bar=document.querySelector('.topbar').getBoundingClientRect();
    if (opening.edge>2 || opening.top<bar.bottom-2 || opening.scroll>2)
      throw Error('Opening question does not fit: '+JSON.stringify(opening));
  }
  for (const check of checks) {
    for (const branch of ['skip','wrong']) {
      const el = active().querySelector('[data-check-id]');
      if (el?.dataset.checkId!==check.id) throw Error('Unexpected preparation '+check.id);
      const prompt = el.querySelector('p').textContent;
      if (branch==='wrong') await click(el.querySelectorAll('.option')[(check.correct+1)%check.options.length]);
      await advance();
      const link = button(active(),'を復習する');
      if (!link) throw Error('No related check '+check.id);
      const row = {id:check.id,branch,edge:edge(link)};
      await click(link);
      const card = active().querySelector('.repair-card');
      row.help = card.querySelector('h3').innerText;
      const reading=active().querySelector('.repair-reading');
      const parts=[];
      const last=Number(reading?.dataset.last);
      if(!Number.isInteger(last)||last<2)throw Error('Missing repair '+check.id);
      row.pages=last+1;
      row.answerEdge=-Infinity;
      row.top=0;
      for(let stage=0;stage<=last;stage++){
        if(Number(reading.dataset.stage)!==stage)throw Error('Wrong repair stage '+check.id);
        const item=reading.querySelector('.repair-card');
        parts.push(item.dataset.part);
        const content=item.getBoundingClientRect();
        const top=document.querySelector('.topbar').getBoundingClientRect().bottom;
        row.top=Math.max(row.top,Math.ceil(top-content.top));
        row.answerEdge=Math.max(row.answerEdge,edge(item));
        health();
        if(stage<last)await advance();
      }
      if(!parts.includes('check')||!parts.includes('solution'))throw Error('No question and answer '+check.id);
      if(row.top>2||row.answerEdge>2)throw Error('Repair layout '+check.id+' '+JSON.stringify(row));
      await advance();
      const back = active().querySelector('[data-check-id]');
      if (back?.dataset.checkId!==check.id || back.querySelector('p').textContent!==prompt ||
          back.querySelector('.option[aria-pressed=true],.option:disabled')) throw Error('Return '+check.id);
      result.push(row);
    }
    await click(active().querySelectorAll('.option')[check.correct]);
    await advance();
    await advance();
  }
  const question = ()=>active().querySelector('[data-question-id]');
  for (const id of warmup) {
    const q=question();
    if (q?.dataset.questionId!==id) throw Error('Unexpected warm-up '+id);
    const prompt=q.querySelector('h3').textContent;
    const link=button(q,'復習する');
    if (!link) throw Error('No explanation '+id);
    const row={id,branch:'warmup',edge:edge(link)};
    await click(link);
    const guide=active().querySelector('.review-guide');
    row.diagnostic=guide.querySelector('.review-check')?.dataset.checkId;
    if (row.diagnostic) await click(button(guide,'問題の考え方を見る'));
    const card=guide.querySelector('.warmup-repair .repair-card');
    if (!visible(card)) throw Error('Missing repair '+id);
    row.help=card.querySelector('h3').innerText;
    if(card.querySelector('.warmup-diagram')){
      const figure=card.querySelector('.warmup-diagram');
      const bounds=figure.getBoundingClientRect();
      if(!bounds.width||!bounds.height||bounds.left<0||bounds.right>innerWidth||edge(figure)>2)
        throw Error('Warm-up figure outside the visible area '+id);
      await window.captureWarmup?.(id);
    }
    row.checkEdge=edge(card);
    await click(card.querySelector('.repair-exercise summary'));
    await settle();
    if (!visible(card.querySelector('details[open] p'))) throw Error('No answer '+id);
    row.answerEdge=edge(card);
    health();
    await advance();
    const back=question();
    if (back?.dataset.questionId!==id || !visible(back.querySelector('h3')) ||
        back.querySelector('h3').textContent!==prompt) throw Error('Return '+id);
    for (let n=0;question()?.dataset.questionId===id;n++) {
      if(n>=24) throw Error('Could not leave '+id);
      await advance();
    }
    result.push(row);
  }
  if (!['basics','example-0'].includes(active().dataset.taskPane)) throw Error('Missing introduction');
  return {rows:result,opening};
}
try {
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,locale:'ja-JP',
    reducedMotion:'reduce',hasTouch:width<760,isMobile:width<760});
  let page;
  for(const [index,task] of tasks.entries()){
    if(index%20===0){
      await page?.close();
      page=await context.newPage();
      if(process.env.MATHCANVAS_ENTRY_SHOTS==="1"){
        const tab=page;
        await tab.exposeFunction("captureWarmup",async id=>{
          assert.ok(/^[a-z0-9-]+$/.test(id));
          await tab.screenshot({path:out+"/"+id+".png"});
        });
      }
      page.on('pageerror',e=>errors.push({url:page.url(),message:e.message}));
    }
    const {slug}=task;
    try {
      await page.goto(base+'/learn/'+slug+ext,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>{
        const e=document.querySelector('.task-pane:not([hidden]) :is(.review-check,.question)');
        return e && Object.keys(e).some(k=>k.startsWith('__reactProps$'));
      });
      const {rows,opening}=await page.evaluate(walk, task);
      assert.equal(rows.length,task.checks.length*2+task.warmup.length);
      records.push({slug,opening,rows});
      for(const row of rows)if(row.edge>2 || row.checkEdge>2 || row.answerEdge>2)errors.push({slug,...row});
    }catch(error){
      await page.screenshot({path:out+'/'+slug+'.png'}).catch(()=>{});
      errors.push({slug,message:String(error).slice(0,300)});
    }
    if(index%25===0)console.log(index+1,tasks.length,errors.length);
  }
}finally{
  await browser.close();
  await writeFile(out+'/entry-repair.json',JSON.stringify({base,engine,width,height,records,errors},null,2));
}
console.log({lessons:records.length,branches:records.flatMap(r=>r.rows).length,failures:errors.length});
assert.deepEqual(errors.slice(0,10),[]);
