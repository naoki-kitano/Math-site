// Verify the step *after* a successful cross-page retry, including the
// origin of credit. Use only fresh, isolated browser profiles.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";
import {observeLessonEntry,verifyFirstPane} from "./lesson-entry-probe.mjs";

const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const route=s=>base+"/"+s+(env.MATHCANVAS_STATIC==="1"?".html":"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"390x844").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/rejoin-"+engine+"-"+width;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const {exerciseById,exercises}=await loadContent("lessons");
const {reviewBatch,reviewRecords,parseBackup,backupJSON,DAY,STORAGE_KEY}=await loadContent("../lib/progress");

const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
  viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
const page=await context.newPage();
page.setDefaultTimeout(10000);
await page.addInitScript(observeLessonEntry);
const errors=[],rows=[];
page.on("pageerror",e=>errors.push(String(e)));
await mkdir(dir,{recursive:true});
const question=page.locator(".question[data-question-id]:visible").first();
const next=page.locator(".step-next:visible");
const params=()=>new URL(page.url()).searchParams;
const photo=async tag=>page.screenshot({path:dir+"/"+tag+".png"});
const seed=(id,i)=>({id:"test-"+i,exerciseId:id,at:Date.now()-3*DAY+i,outcome:"independent",
  method:exerciseById[id].kind==="paper"?"self":"auto"});
const records=async()=>parseBackup(await page.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));

async function open(path,bank=[]){
  await page.goto(base+"/",{waitUntil:"domcontentloaded"});
  await page.evaluate(({key,data})=>{localStorage.setItem(key,data);sessionStorage.clear();},
    {key:STORAGE_KEY,data:backupJSON(bank)});
  await page.goto(path,{waitUntil:"domcontentloaded"});
}
async function at(id){
  await page.locator('[data-question-id="'+id+'"]:visible').first().waitFor();
  assert.equal(await question.getAttribute("data-question-id"),id);
}
async function check(){
  await next.first().waitFor();
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(ok))))});
  assert.equal(await next.count(),1,page.url());
  const result=await next.evaluate(b=>{
    const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    const visible=r.bottom<=innerHeight+1&&r.top>=0&&b.contains(document.elementFromPoint(x,y));
    const math=document.querySelectorAll(".math-error,.katex-error").length;
    return {x,y,visible,math,wide:document.documentElement.scrollWidth-innerWidth};
  });
  assert.ok(result.visible&&result.wide<2&&!result.math,JSON.stringify(result));
  return result;
}
async function detour(id,queue,{deep=false,save=""}={}){
  await at(id);
  const start=await check();
  await question.getByRole("button",{name:"復習するところを探す",exact:true}).click();
  const diag=question.locator(".diagnostic-sequence");
  const unsure=async()=>diag.getByRole("button",{name:"解説を見る",exact:true}).click();
  await unsure();
  if(deep){
    await diag.getByRole("button",{name:"先に必要なところを確かめる"}).click();
    await unsure();
  }
  await diag.locator("a.step-next").click();
  const targeted=page.locator("#targeted-review:visible");
  await targeted.waitFor();
  await verifyFirstPane(page,"target");
  const token=params().get("queue");
  if(queue instanceof RegExp)assert.match(token,queue);
  else assert.equal(token,queue);
  assert.equal(params().get("from"),id);
  if(save){await check();await photo(save+"-review");}
  for(let i=0;i<28&&await targeted.count();i++){
    const link=await next.getAttribute("href");
    await next.click();
    if(link&&link.includes("#targeted-review"))await targeted.waitFor();
    else if(link)break;
  }
  // A warm-up can have the same ID as the first server-rendered question.
  // Verify the actual return pane before measuring its action and credit.
  const resume=token.startsWith("review.")||token.startsWith("record.")?".review-session":"#return-question";
  await page.locator(resume+' [data-question-id="'+id+'"]:visible').waitFor();
  if(resume==="#return-question")await verifyFirstPane(page,"return");
  await at(id);
  assert.equal(params().get("afterHelp"),"1");
  assert.equal(params().get("queue"),token);
  const returned=await check();
  if(save)await photo(save+"-back");
  assert.ok(Math.abs(returned.x-start.x)<2&&Math.abs(returned.y-start.y)<2,JSON.stringify([start,returned]));
  await answer(id,true);
  return token;
}
async function answer(id,assisted){
  assert.equal(exerciseById[id].kind,"paper");
  let recorded=false;
  for(let i=0;i<16;i++){
    const label=(await next.innerText()).trim();
    if(/解けた/.test(label)){
      assert.equal(label,assisted?"説明で解けた":"自力で解けた");
      recorded=true;
    }
    await next.click();
    if(recorded){
      await page.locator(`[data-question-id="${id}"]:visible`).waitFor({state:"hidden"});
      return;
    }
  }
  assert.fail("did not finish "+id);
}
const radical="m3-sequence-radical-limit",functions="m3-functions-check";
const ex=(slug,n)=>slug+"-"+n+"-v1";
const r=n=>ex(radical,n);
async function topic(slug,hash,queue,current,destination,options={}){
  const id=ex(slug,current);
  console.log("begin",queue,id);
  await open(route("learn/"+slug)+"#"+hash,options.bank);
  await detour(id,queue,options);
  if(typeof destination==="number")await at(ex(slug,destination));
  else await page.locator('[data-task-pane="'+destination+'"]:visible').waitFor();
  if(destination!=="help")await check();
  if(options.save)await photo(options.save+"-continued");
  assert.ok(!params().has("exercise")&&!params().has("queue")&&!params().has("afterHelp"),page.url());
  const attempts=(await records()).filter(a=>a.exerciseId===id);
  assert.deepEqual(attempts.map(a=>a.outcome),["seen","assisted"]);
  assert.ok(!attempts.some(a=>a.reviewOf));
  rows.push({id,queue,destination});
}
async function batch(routeName){
  const bank=[r(5),r(6),r(7)].map(seed);
  const list=reviewBatch(reviewRecords(bank,routeName==="review"?"due":"all"));
  const [one,two,three]=list.map(q=>q.exercise.id);
  console.log("begin",routeName,one,two,three);
  await open(route(routeName),bank);
  const select=page.getByLabel("科目の絞り込み");
  await select.selectOption("数学III");
  await page.locator(".review-start button").click();
  await at(one);await answer(one,false);await at(two);
  await detour(two,new RegExp("^"+routeName+"\\."),{save:routeName});
  await at(three);await check();
  const attempts=(await records()).filter(a=>a.exerciseId===two);
  assert.ok(attempts.slice(-2).every(a=>a.reviewOf===list[1].reviewOf));
  assert.deepEqual(attempts.slice(-2).map(a=>a.outcome),["seen","assisted"]);
  await answer(three,false);
  await select.waitFor();
  assert.equal(await select.inputValue(),"数学III");
  assert.equal(params().has("queue"),false);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem("mathcanvas.review.queue.v1")),null);
  rows.push({id:two,queue:routeName,destination:three,owner:list[1].reviewOf});
}
try{
  await topic(radical,"practice","practice:all",5,6,{deep:true,save:"practice"});
  await topic(radical,"warmup","warmup",1,2);
  await topic(radical,"guided","guided-0",3,"example-1");
  await topic(functions,"guided","guided-all",3,4);
  await topic(functions,"practice","practice:core",6,10);
  await topic(radical,"practice-extra","practice-extra",11,12);
  const bank=exercises.filter(q=>q.lesson===radical&&q.stage==="practice"&&q.id!==r("reciprocal-2")).map((q,i)=>seed(q.id,i));
  await topic(radical,"practice","practice:all","reciprocal-2","help",{bank});
  await batch("review");await batch("record");
  assert.deepEqual(errors,[]);
  console.log({engine,width,height,checked:rows.length});
}catch(e){
  console.error(page.url());
  console.error(errors);
  await photo("failed");
  throw e;
}finally{
  await writeFile(dir+"/rejoin.json",JSON.stringify({engine,width,height,rows,errors}));
  await browser.close();
}
