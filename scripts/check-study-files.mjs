// Run against the production Pages artifact. These assertions inspect what
// the browser actually requested, including a direct review and a failed fetch.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";

const env=process.env;
const {lessons,exercises}=await loadContent("lessons");
const {STORAGE_KEY}=await loadContent("../lib/progress-key");
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3013/Math-site").replace(/\/$/,"");
const engine=env.MATHCANVAS_ENGINE??"chromium";
const browser=await createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright")[engine]
  .launch({executablePath:env.MATHCANVAS_BROWSER});

function lessonFile(url){
  return new URL(url).pathname.match(/\/study-data\/([a-z0-9-]+)\.[0-9a-f]+\.json$/)?.[1];
}
const page=await browser.newPage({viewport:{width:390,height:844},locale:"ja-JP",reducedMotion:"reduce"});
const errors=[],requests=[];
async function capture(name){
  const dir=env.MATHCANVAS_SCREENSHOTS;
  if(!dir)return;
  await mkdir(dir,{recursive:true});
  await page.screenshot({path:dir+"/"+engine+"-"+name+".png"});
}
let block,damaged;
let hold=Promise.withResolvers();
const held=new Set();
page.on("pageerror",error=>errors.push(error.message));
page.on("response",response=>{if(response.status()>=400)errors.push(response.url());});
page.on("request",request=>{
  const slug=lessonFile(request.url());
  if(slug)requests.push(slug);
});
await page.route("**/study-data/*.json",async route=>{
  const slug=lessonFile(route.request().url());
  if(held.has(slug))await hold.promise;
  if(block&&slug===block){
    if(!damaged)return route.abort();
    const copy=await (await route.fetch()).json();
    if(damaged==="older")copy.questions[0].prompt+="（旧版）";
    else delete copy.options;
    return route.fulfill({json:copy});
  }
  return route.continue();
});
const wait=async selector=>{
  await page.locator(selector).first().waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForLoadState("networkidle");
  assert.deepEqual(errors,[]);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
};
const requested=expected=>{
  assert.deepEqual([...new Set(requests)].sort(),[...new Set(expected)].sort());
  requests.length=0;
};
const later=lessons.filter(l=>l.slug.startsWith("m3-")).slice(0,12);
const selected=later.map(l=>exercises.find(q=>q.lesson===l.slug&&q.stage==="practice"));
const history=selected.map((q,i)=>({
  id:"trial-"+i,exerciseId:q.id,at:Date.now()-500000+i,method:q.kind==="paper"?"self":"auto",outcome:"retry",
}));
const save=async()=>page.evaluate(([key,attempts])=>localStorage.setItem(key,JSON.stringify({version:1,attempts})),[STORAGE_KEY,history]);
try{
  await page.goto(base+"/learn/jr-signed-add.html");
  await wait(".task-pane:not([hidden]) .step-next");
  requested([]);
  await page.goto(base+"/record.html");
  await wait("main .empty");
  requested([]);
  await save();
  await page.reload();
  await wait(".review-start button");
  requested(selected.slice(0,10).map(q=>q.lesson));
  assert.equal(await page.locator(".record-row").count(),10);
  await page.locator(".review-start button").click();
  await wait(".review-session .question");
  requested([]);
  await page.locator(".review-leave").click();
  await wait(".review-start button");
  requested([]);
  await page.getByRole("button",{name:"次の10問"}).click();
  await wait(".review-start button");
  requested(selected.slice(10).map(q=>q.lesson));
  assert.equal(await page.locator(".record-row").count(),2);
  await page.getByRole("button",{name:"前の10問"}).click();
  await wait(".review-start button");
  requested([]);
  block=selected[2].lesson;
  await page.reload();
  await wait("main [role=alert]");
  assert.equal(await page.locator(".review-start button,.record-row").count(),0);
  assert.equal(await page.locator("#backup-file").count(),1);
  const failed=block;
  block=undefined;
  requested(selected.slice(0,10).map(q=>q.lesson));
  await page.getByRole("button",{name:"もう一度読み込む"}).click();
  await wait(".review-start button");
  assert.equal(await page.locator(".record-row").count(),10);
  requested([failed]);
  const stored=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts,STORAGE_KEY);
  assert.deepEqual(stored,history);
  // An HTTP success is not enough. An incomplete file, or a well-formed
  // copy of an older edition at the same URL, must take the same retry path.
  const tagged=await page.evaluate(()=>!!globalThis.crypto?.subtle);
  for(const problem of tagged?["incomplete","older"]:["incomplete"]){
    block=failed;
    damaged=problem;
    await page.reload();
    await wait("main [role=alert]");
    requested(selected.slice(0,10).map(q=>q.lesson));
    assert.equal(await page.locator(".review-start button,.record-row").count(),0);
    assert.equal(await page.locator("#backup-file").count(),1);
    block=damaged=undefined;
    await page.getByRole("button",{name:"もう一度読み込む"}).click();
    await wait(".review-start button");
    requested([failed]);
    assert.equal(await page.locator(".record-row").count(),10);
    assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts,STORAGE_KEY),history);
  }
  // On the very first visit, one failed request must not discard a
  // complete, consecutive group of five. Conversely the third record
  // failing above must still block the group, even if the others arrived.
  block=selected[5].lesson;
  held.add(block);
  await page.goto(base+"/review.html",{waitUntil:"domcontentloaded"});
  const rowIds=()=>page.locator(".record-row").evaluateAll(rows=>rows.map(row=>row.id));
  const initial=page.locator(".review-start button");
  await initial.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  assert.deepEqual(await rowIds(),selected.slice(0,5).map(q=>"record-"+q.id));
  assert.equal(await initial.innerText(),"5問を解く");
  assert.equal(await page.locator(".review-start [role=status]").innerText(),"全12問");
  // The retry control is below the fifth record, so compare the button in
  // document coordinates after Playwright scrolls to that control.
  const top=()=>initial.evaluate(el=>el.getBoundingClientRect().top+scrollY);
  const slot=await top();
  assert.ok(slot>0&&slot<page.viewportSize().height);
  await capture("first-five");
  await initial.click();
  const question='.review-session .question[data-question-id="'+selected[0].id+'"]';
  await page.locator(question).waitFor();
  // Failure of the sixth request must not interrupt an active question.
  const first=await page.locator(question).innerText();
  held.clear();
  hold.resolve();
  await wait(question);
  assert.equal(await page.locator(question).innerText(),first);
  assert.equal(await page.locator("main [role=alert]").count(),0);
  await page.locator(".review-leave").click();
  await wait(".review-hub [role=alert]");
  requested(selected.slice(0,10).map(q=>q.lesson));
  assert.deepEqual(await rowIds(),selected.slice(0,5).map(q=>"record-"+q.id));
  assert.equal(await top(),slot);
  assert.equal(await page.locator(".review-hub [role=alert] p").innerText(),"一部の問題を読み込めませんでした。");
  hold=Promise.withResolvers();
  const missing=block;
  block=undefined;
  await page.getByRole("button",{name:"もう一度読み込む"}).click();
  await wait(".record-row:nth-child(10)");
  requested([missing]);
  assert.deepEqual(await rowIds(),selected.slice(0,10).map(q=>"record-"+q.id));
  assert.equal(await top(),slot);
  assert.equal(await page.locator(".review-hub [role=alert]").count(),0);
  await initial.click();
  await wait(question);
  requested([]);
  assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts,STORAGE_KEY),history);

  // Finish a round on the due list. Entries 6–10 were already loaded.
  // Neither a stalled request for 11–12 nor a failure below those rows
  // should hide the second round or allow the original order to change.
  await page.reload();
  await wait(".review-start button");
  requested(selected.slice(0,10).map(q=>q.lesson));
  for(const q of selected.slice(10))held.add(q.lesson);
  const start=page.locator(".review-start button");
  await start.click();
  const current=q=>page.locator('.review-session .question[data-question-id="'+q.id+'"]');
  for(const q of selected.slice(0,5)){
    assert.equal(q.kind,"paper");
    const next=current(q).locator(".step-next:visible");
    for(let i=0;i<24;i++){
      const done=(await next.innerText())==="自力で解けた";
      await next.click();
      if(done)break;
    }
    await current(q).waitFor({state:"hidden"});
  }
  await start.waitFor({timeout:12000});
  await page.getByText("教材を読み込んでいます。",{exact:true}).waitFor();
  assert.equal(await page.locator(".record-row").count(),5);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>document.activeElement?.matches(".review-start button"));
  assert.equal(await start.innerText(),"5問を解く");
  assert.equal(await page.locator(".review-start [role=status]").innerText(),"全7問");
  const position=await start.boundingBox();
  assert.ok(position.y>=0&&position.y+position.height<=page.viewportSize().height);
  await capture("next-five");
  block=selected[10].lesson;
  held.clear();
  hold.resolve();
  await wait(".review-hub [role=alert]");
  requested(selected.slice(10).map(q=>q.lesson));
  assert.equal(await page.locator(".record-row").count(),5);
  assert.deepEqual(await start.boundingBox(),position);
  assert.ok(await start.evaluate(el=>el===document.activeElement));
  await start.click();
  await wait('.review-session .question[data-question-id="'+selected[5].id+'"]');
  requested([]);
  await capture("sixth");
  const earned=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts,STORAGE_KEY);
  assert.deepEqual(earned.slice(0,history.length),history);
  assert.deepEqual(earned.slice(history.length).map(a=>[a.exerciseId,a.outcome]),
    selected.slice(0,5).map(q=>[q.id,"independent"]));
  console.log(JSON.stringify({engine,normal:0,empty:0,first:10,second:2,reviewFetches:0,restored:stored.length,readyAtEntry:5,readyWithoutTail:5}));
}finally{hold.resolve();await browser.close();}
