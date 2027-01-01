// Use a fresh browser profile. No real records are read or overwritten.
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {loadContent} from "./content-module.mjs";

const env=process.env;
const {exerciseById,exercises,pairedReviews,lessons}=await loadContent("lessons");
const {legacyReviewFormats}=await loadContent("legacy-review-formats");
const {reviewPromptKey}=await loadContent("foundation-links");
const {reviewAlternateFor,reviewBatch,reviewRecords,MAX_ATTEMPTS,MAX_BACKUP_BYTES,
  DAY,STORAGE_KEY,parseBackup,backupJSON}=await loadContent("../lib/progress");
const engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const route=path=>base+path+(env.MATHCANVAS_STATIC==="1"?".html":"");
const now=Date.now();
const seed=(id,i=0,outcome="independent",reviewOf)=>({id:String(i).padStart(36,"0"),exerciseId:id,
  at:now-DAY*2+i,outcome,method:exerciseById[id].kind==="paper"?"self":"auto",...(reviewOf?{reviewOf}:{})});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
 viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP",acceptDownloads:true});
const page=await context.newPage();
const errors=[];
page.on("pageerror",e=>errors.push(e.message));
page.setDefaultTimeout(14000);
const button=page.locator(".question .step-next:visible");
const rows=page.locator(".record-row");
const notice=page.locator(".backups [role=status]");
const read=async()=>page.evaluate(key=>localStorage.getItem(key),STORAGE_KEY);
const write=async attempts=>page.evaluate(({key,raw})=>localStorage.setItem(key,raw),{key:STORAGE_KEY,raw:backupJSON(attempts)});
const settle=async()=>page.evaluate(async()=>{
  await document.fonts.ready;
  await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
});
const open=async(path,attempts)=>{
  await write(attempts);
  await page.goto(route(path),{waitUntil:"domcontentloaded"});
  await page.locator(".review-start button").waitFor();
  await settle();
};
const clipped=async()=>page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1||
  [...document.querySelectorAll(".math-error,.katex-error")].some(e=>e.offsetWidth));
const rowIds=()=>rows.evaluateAll(list=>list.map(r=>r.id.slice(7)));
const inspect=async()=>{
  await settle();
  assert.equal(await clipped(),false);
  assert.equal(await button.count(),1);
  const b=await button.boundingBox();
  assert.ok(b.x>=-1&&b.x+b.width<=width+1&&b.y>=0&&b.y+b.height<=height+1);
  return [b.x+b.width/2,b.y+b.height/2];
};
const questionId=async()=>page.locator(".question:visible").getAttribute("data-question-id");
const selectFile=async (raw,msg)=>{
  await page.setInputFiles("#backup-file",{name:"mathcanvas-record.json",mimeType:"application/json",buffer:Buffer.from(raw)});
  await page.waitForFunction(msg=>document.querySelector(".backups [role=status]")?.textContent.includes(msg)&&
    document.getElementById("backup-file").value==="",msg);
  assert.ok((await notice.innerText()).includes(msg));
  await settle();
  assert.equal(await clipped(),false);
};
const exportBackup=async()=>{
  const event=page.waitForEvent("download");
  await page.getByRole("button",{name:"記録を書き出す",exact:true}).click();
  const download=await event;
  assert.equal(download.suggestedFilename(),"mathcanvas-record.json");
  assert.equal(await download.failure(),null);
  return readFile(await download.path(),"utf8");
};
async function submit(exercise){
  if(exercise.kind==="number")await page.locator(".question .numeric").fill(String(exercise.correct));
  if(exercise.kind==="choice")await page.locator(".question .option").nth(exercise.correct).click();
  await button.click();
  for(let k=0;k<24;k++){
    await settle();
    const id=await page.locator(".question:visible").evaluateAll(q=>q[0]?.dataset.questionId);
    if(id!==exercise.id)return;
    await inspect();
    await button.click();
  }
  assert.fail("Could not finish "+exercise.id);
}
const results={engine,width,height};
try{
  await page.goto(route("/review"),{waitUntil:"domcontentloaded"});
  const ids=["r-guide-factor-v1","r-guide-domain-v1","r-practice-1-v1","r-practice-2-v1","r-practice-3-v1"];
  const rational=ids.map((id,i)=>seed(id,i+10));
  assert.equal(reviewAlternateFor(ids[3]).id,reviewAlternateFor(ids[4]).id);
  const other=exercises.filter(q=>q.lesson!=="rational").slice(0,10).map((q,i)=>seed(q.id,i));
  const entries=[...other,...rational];
  const expected=reviewBatch(reviewRecords(entries,"due",now).slice(10));
  assert.equal(new Set(expected.map(q=>reviewPromptKey(q.exercise))).size,5);
  await open("/review",entries);
  assert.deepEqual(await rowIds(),other.map(q=>q.exerciseId));
  await page.getByRole("button",{name:"次の10問"}).click();
  await rows.first().waitFor();
  await settle();
  assert.deepEqual(await rowIds(),ids);
  assert.equal(await page.evaluate(()=>document.activeElement.id),"record-"+ids[0]);
  await rows.last().getByRole("button",{name:"解き直す"}).click();
  assert.equal(await questionId(),ids[4]);
  await inspect();
  await page.locator(".review-leave").click();
  await settle();
  assert.equal(await page.evaluate(()=>document.activeElement.id),"record-"+ids[4]);
  assert.deepEqual(parseBackup(await read()),entries);
  await page.locator(".review-start button").click();
  const anchor=await inspect();
  for(const {exercise} of expected){
    assert.equal(await questionId(),exercise.id);
    const coords=await inspect();
    assert.ok(coords.every((v,i)=>Math.abs(v-anchor[i])<=2));
    await submit(exercise);
  }
  await rows.first().waitFor();
  await settle();
  assert.deepEqual(await rowIds(),other.map(q=>q.exerciseId));
  const fresh=parseBackup(await read()).slice(entries.length);
  assert.deepEqual(fresh.map(q=>q.reviewOf??q.exerciseId),ids);
  assert.ok(fresh.every(q=>q.outcome==="independent"));
  results.page2=fresh.map(q=>q.exerciseId);
  await page.goto(base+"/");
  const resume=page.locator(".home-review").filter({hasText:"前回の教材"});
  assert.ok((await resume.innerText()).includes(lessons.find(l=>l.slug==="rational").title));
  await resume.getByRole("link",{name:"教材を開く"}).click();
  await page.waitForURL(route("/learn/rational"));
  await page.locator(".task-pane:not([hidden]) .step-next:visible").first().waitFor();
  assert.equal(await clipped(),false);
  results.previousLesson="rational";
  for(const [i,outcome] of ["assisted","seen","retry","independent"].entries()){
    const id=ids[i],alt=reviewAlternateFor(id);
    await open("/review",[seed(alt.id,i,outcome,id)]);
    await page.locator(".review-start button").click();
    assert.equal(await questionId(),id);
  }
  results.priorVariant=4;
  // The volume solution displays precisely the other question's integral.
  // Both are overdue, but a single solution cannot clear both records.
  const volume="m3-integral-applications-check-review-14-v1";
  const setup="m3-integral-applications-check-review-25-v1";
  const pair=[seed(volume,0,"retry"),seed(setup,1,"retry")];
  await open("/review",pair);
  assert.deepEqual(await rowIds(),[volume,setup]);
  await page.locator(".review-start button").click();
  assert.equal(await questionId(),volume);
  await submit(exerciseById[volume]);
  await rows.first().waitFor();
  assert.deepEqual(await rowIds(),[setup]);
  const completed=parseBackup(await read());
  assert.deepEqual(completed.slice(0,2),pair);
  assert.equal(completed.length,3);
  assert.equal(completed[2].exerciseId,volume);
  assert.equal(completed[2].outcome,"independent");
  await page.locator(".review-start button").click();
  assert.equal(await questionId(),setup);
  await inspect();
  results.distinctIntegrals=[volume,setup];

  // The v1 review picker could save a paper response against a number
  // question. Reading that row must neither clear the history nor count
  // as independent mastery of the number question.
  const original=ids[0];
  const prior=[
    {...seed(original,1),at:now-2*DAY},
    {...seed("r-review-cancel-v1",2,"independent",original),at:now-DAY},
  ];
  await open("/record",prior);
  assert.deepEqual(await rowIds(),[original]);
  assert.equal(await rows.first().locator(".pill").innerText(),"もう一度");
  assert.deepEqual(parseBackup(await exportBackup()),prior);
  await page.locator(".review-start button").click();
  assert.equal(await questionId(),original);
  await inspect();
  await submit(exerciseById[original]);
  await rows.first().waitFor();
  const saved=parseBackup(await read());
  assert.deepEqual(saved.slice(0,2),prior);
  assert.equal(saved.length,3);
  assert.equal(saved[2].exerciseId,original);
  assert.equal(saved[2].outcome,"independent");
  assert.equal(saved[2].reviewOf,undefined);
  await page.reload({waitUntil:"domcontentloaded"});
  await rows.first().waitFor();
  assert.equal(await rows.first().locator(".pill").innerText(),"自力でできた");
  assert.deepEqual(parseBackup(await read()),saved);
  const mixed=[...legacyReviewFormats].flatMap(([id,others])=>others.map(q=>[q,id]))
    .map(([q,id],i)=>seed(q,i+10,"independent",id));
  await open("/record",mixed.slice(0,1));
  await selectFile(JSON.stringify({version:1,attempts:mixed},null,2),"記録を追加");
  assert.deepEqual(parseBackup(await read()),mixed);
  const recovered=await exportBackup();
  assert.deepEqual(parseBackup(recovered),mixed);
  const found=[];
  for(let i=0;i<legacyReviewFormats.size;i+=10){
    if(i)await page.getByRole("button",{name:"次の10問"}).click();
    await rows.first().waitFor();
    await settle();
    assert.equal(await clipped(),false);
    found.push(...await rowIds());
    assert.deepEqual(await rows.locator(".pill").allInnerTexts(),Array(await rows.count()).fill("もう一度"));
  }
  assert.deepEqual(found,exercises.filter(q=>legacyReviewFormats.has(q.id)).map(q=>q.id));
  await selectFile(backupJSON([{...prior[1],exerciseId:"r-practice-2-v1"}]),"読み込めません");
  assert.equal(await read(),recovered);
  results.mixedFormat={restored:mixed.length,originals:found.length,retried:original};
  // At 20,000 attempts the old formatted file can exceed 5 MB even when
  // localStorage still has ample space for the compact copy.
  const pairs=[...pairedReviews].filter(([id,q])=>id.length+q.id.length>=62&&id.length+q.id.length<=70).slice(0,19);
  assert.equal(pairs.length,19);
  const bank=Array.from({length:MAX_ATTEMPTS},(_,i)=>{
    const [id,q]=pairs[i%pairs.length];
    return seed(q.id,i,"independent",id);
  });
  const old=JSON.stringify({version:1,attempts:bank},null,2);
  assert.ok(Buffer.byteLength(old)>5_000_000&&Buffer.byteLength(old)<=MAX_BACKUP_BYTES);
  await open("/record",bank.slice(0,1));
  await selectFile(old,"記録を追加");
  assert.deepEqual(parseBackup(await read()),bank);
  const out=await exportBackup();
  assert.deepEqual(parseBackup(out),bank);
  assert.equal(out,backupJSON(bank));
  await open("/record",bank.slice(0,3));
  await selectFile(out,"記録を追加");
  assert.deepEqual(parseBackup(await read()),bank);
  await selectFile(backupJSON([{...bank[0],reviewOf:pairs[1][0]}]),"読み込めません");
  assert.equal(await read(),out);
  await selectFile(backupJSON([seed(ids[3],MAX_ATTEMPTS)]),"保存が完了していません");
  assert.equal(await read(),out);
  assert.match(await page.locator(".warning").innerText(),/保存上限/);
  await selectFile(" ".repeat(MAX_BACKUP_BYTES+1),"大きすぎます");
  assert.equal(await read(),out);
  results.backup={attempts:bank.length,legacyBytes:Buffer.byteLength(old),newBytes:Buffer.byteLength(out),
    wrongSource:"preserved",overflow:"preserved",oversize:"preserved"};
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify(results));
}finally{await browser.close()}
