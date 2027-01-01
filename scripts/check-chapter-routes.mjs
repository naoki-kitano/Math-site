// Exercise the real chapter entry, one primary action, saved attribution,
// continuing with unanswered problems, section order and the full bank.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { loadContent } from './content-module.mjs';

const { lessons, exercises } = await loadContent('lessons');
const { lessonPath, firstPracticeGroup, practiceForGroup } = await loadContent('../lib/lesson-layout');
const storage = "mathcanvas.math2.progress.v1";
const base = (process.env.MATHCANVAS_CHECK_URL ?? 'http://localhost:3000').replace(/\/$/, '');
const ext = process.env.MATHCANVAS_STATIC === '1' ? '.html' : '';
const engine = process.env.MATHCANVAS_ENGINE ?? 'webkit';
const { [engine]: driver } = createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)('playwright');
const executablePath = process.env.MATHCANVAS_BROWSER;
const widths = (process.env.MATHCANVAS_WIDTHS ?? '390,320,1200').split(',').map(Number);
const output = process.env.MATHCANVAS_SCREENSHOTS ?? 'outputs/chapter-routes';
const filter = process.env.MATHCANVAS_SLUGS?.split(',');
const chapters = lessons.filter(l=>firstPracticeGroup(l)==='core' && (!filter || filter.includes(l.slug)));
assert.ok(chapters.length);
await mkdir(output, {recursive:true});
const browser = await driver.launch({executablePath});
const records=[],errors=[];

async function inspect(page,lesson,record) {
  const {practice}=lessonPath(lesson,exercises.filter(q=>q.lesson===lesson.slug),false);
  const core=practiceForGroup(lesson,'core',practice);
  const rest=practice.filter(q=>!core.includes(q));
  const groupIds=lesson.practiceGroups?.map(g=>g.id)??[];
  // One real cross-lesson repeat. The chapter ID has not been answered,
  // but two plus negative five was already displayed in the main lesson.
  const seenCopy=lesson.slug==='jr-numbers-check';
  if(seenCopy){
    await page.goto(base+'/',{waitUntil:'domcontentloaded'});
    await page.evaluate(key=>{
      const state=JSON.parse(localStorage.getItem(key)??'{"version":1,"attempts":[]}');
      state.attempts.push({id:'earlier-practice',exerciseId:'jr-signed-add-add-2-v1',method:'self',outcome:'seen',at:Date.now()-60000});
      localStorage.setItem(key,JSON.stringify(state));
    },storage);
  }
  const current=page.locator('#practice:visible [data-practice-group]:visible .question');
  await page.goto(base+'/learn/'+lesson.slug+ext+'#practice',{waitUntil:'domcontentloaded'});
  await current.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const answer=async()=>{
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const control=current.locator('.step-next:visible');
    assert.equal(await control.count(),1);
    const {x,y,label,visible}=await control.evaluate(b=>{
      const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
      return {x,y,label:b.textContent,visible:b.contains(document.elementFromPoint(x,y))};
    });
    assert.ok(visible,'primary action must be tappable');
    if(!record.slot)record.slot={x,y};
    assert.ok(Math.abs(x-record.slot.x)<=1 && Math.abs(y-record.slot.y)<=1, 'primary action moved');
    // Produce no synthetic independent successes. Paper problems use the
    // secondary reassessment key after their solution has been displayed.
    if(label==='自力で解けた')await current.locator('.step-previous:visible').click();
    else await control.click();
  };
  const progress=()=>page.getByRole('progressbar').getAttribute('aria-valuenow').then(Number);
  const checkPrompt=async id=>{
    await current.waitFor();
    assert.equal(await current.getAttribute('data-question-id'),id);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const metrics=await current.evaluate(q=>{
      const nav=q.querySelector('.learning-step-controls').getBoundingClientRect();
      const header=document.querySelector('.topbar').getBoundingClientRect().bottom;
      const heading=q.querySelector('h3').getBoundingClientRect();
      const bottom=q.querySelector('.question-aids').getBoundingClientRect().bottom;
      return {
        overlap: Math.ceil(bottom-nav.top), clipped: Math.ceil(header-heading.top),
        math:q.querySelectorAll('.math-error,.katex-error').length,
        wide:document.documentElement.scrollWidth-innerWidth,
      };
    });
    assert.equal(metrics.math,0);
    assert.ok(metrics.wide<=1,'horizontal overflow at '+id);
    record.questions.push({id,...metrics});
  };
  for(const q of core){
    await checkPrompt(q.id);
    let count=0;
    while(await current.count() && await current.getAttribute('data-question-id')===q.id){
      assert.ok(++count<24,'no exit from '+q.id);
      await answer();
    }
  }
  await page.locator('#help:visible').waitFor();
  assert.equal(await progress(),100);
  const attempts=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts,storage);
  const ids=new Set(core.map(q=>q.id));
  const saved=attempts.filter(a=>ids.has(a.exerciseId));
  assert.equal(saved.length,ids.size,'one attempt per question');
  assert.ok(saved.every(a=>!a.reviewOf && ['seen','retry'].includes(a.outcome)));
  record.saved=saved.length;
  if(rest.length){
    await page.getByRole('button',{name:'この章の練習を続ける'}).click();
    const first=rest[Number(seenCopy)].id;
    await checkPrompt(first);
    assert.equal(await current.locator('..').getAttribute('data-practice-group'),'remaining');
    record.remaining=first;
  } else await page.locator('[data-task-pane="help"] .step-previous').click();
  for(const [i,id] of [...groupIds,'all'].entries()){
    await page.locator('#practice>details>summary').click();
    await page.locator('#practice .page-tools button').nth(i+1).click();
    const items=practiceForGroup(lesson,id,practice);
    const expected=items.find(item=>!ids.has(item.id))??items[0];
    await checkPrompt(expected.id);
    record.groups.push(id);
  }
}

try{
  for(const width of widths){
    const context=await browser.newContext({viewport:{width,height:width<=320?568:width<=430?844:850},isMobile:width<=430,hasTouch:width<=430,locale:'ja-JP',reducedMotion:'reduce'});
    const page=await context.newPage();
    page.setDefaultTimeout(12000);
    page.on('pageerror',e=>errors.push({url:page.url(),message:e.message}));
    for(const lesson of chapters){
      const row={slug:lesson.slug,width,questions:[],groups:[]};
      records.push(row);
      try{await inspect(page,lesson,row);}
      catch(error){
        errors.push({width,slug:lesson.slug,message:String(error)});
        console.error(lesson.slug,width,String(error).slice(0,300));
        await page.screenshot({path:output+'/'+lesson.slug+'-'+width+'.png'}).catch(()=>{});
      }
      await writeFile(output+'/chapter-routes.json',JSON.stringify({engine,records,errors}));
    }
    await context.close();
  }
}finally{await browser.close();}
const positions=records.flatMap(r=>r.questions);
const crowded=positions.filter(s=>s.clipped>2||s.overlap>2);
console.log({engine,widths,chapters:chapters.length,states:positions.length,crowded:crowded.length,errors:errors.length});
assert.equal(errors.length,0);
assert.deepEqual(crowded,[]);
