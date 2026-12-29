// Run against the production Pages artifact. These assertions inspect what
// the browser actually requested, including a direct review and a failed fetch.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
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
let block;
page.on("pageerror",error=>errors.push(error.message));
page.on("response",response=>{if(response.status()>=400)errors.push(response.url());});
page.on("request",request=>{
  const slug=lessonFile(request.url());
  if(slug)requests.push(slug);
});
await page.route("**/study-data/*.json",route=>{
  if(block&&lessonFile(route.request().url())===block)return route.abort();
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
  console.log(JSON.stringify({engine,normal:0,empty:0,first:10,second:2,reviewFetches:0,restored:stored.length}));
}finally{await browser.close();}
