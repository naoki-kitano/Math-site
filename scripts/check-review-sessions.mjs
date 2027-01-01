// Start with an isolated, two-day-old attempt and use the actual review
// screen, including persisted attribution. Never open real student storage.
import {installPictureWait} from "./picture-ready.mjs";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {loadContent} from "./content-module.mjs";

const env=process.env;
const {exerciseById,exercises,lessons,pairedReviews}=await loadContent("lessons");
const {localRepairFor}=await loadContent("local-repair");
const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
const {warmupRepairFor,reviewPromptKey}=await loadContent("foundation-links");
const {subjectForChapter}=await loadContent("chapters");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {reviewAlternateFor,makeAttempt,DAY,STORAGE_KEY,parseBackup,stateFor}=await loadContent("../lib/progress");
const engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/review-"+engine+"-"+width;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const ids=env.MATHCANVAS_CHECKS?.split(",");
// Run each audited pair by default. Include every existing family with
// MATHCANVAS_REVIEW_COVERAGE=all. Isolate a single route with MATHCANVAS_CHECKS.
// A tall sequence diagram sits just above the navigation until a paper
// assessment inserts its result heading. Include that transition by default.
const tallAnswer="mb-differences-odd-2-v1";
assert.ok(exerciseById[tallAnswer]);
const standard=new Set([...warmupRepairs.keys(),...pairedReviews.keys(),tallAnswer]);
const allItems=env.MATHCANVAS_REVIEW_COVERAGE==="all";
// Optional, disjoint shards for the larger run that retries every question.
const [shard,parts]=(env.MATHCANVAS_REVIEW_SHARD??"1/1").split("/").map(Number);
assert.ok(Number.isInteger(shard)&&Number.isInteger(parts)&&1<=shard&&shard<=parts&&(!ids||parts===1));
const bank=exercises.filter(q=>ids?ids.includes(q.id):allItems||standard.has(q.id))
.filter((_,i)=>i%parts===shard-1).map(({id})=>{
  const q=exerciseById[id],alt=reviewAlternateFor(id);
  assert.ok(alt&&alt.id!==id,id);
  const warm=warmupRepairFor(alt,q);
  const card=warm??localRepairFor(alt,[q]);
  return {id:q.id,next:alt.id,kind:q.kind,correct:alt.correct,warm:!!warm,repair:card.title,
    probe:!warm&&diagnosticChecksFor(alt)[0]?.id,subject:subjectForChapter(lessons.find(l=>l.slug===q.lesson).chapter)};
});
assert.ok(bank.length);
if(ids)assert.equal(bank.length,ids.length);
const jobs=[];
// A fresh history can contain several complete rounds. The older, untouched
// records come first. Keep a short round on its own so a new assisted record
// cannot fill the last slot. Never combine two identical next prompts.
const rounds=Number(env.MATHCANVAS_REVIEW_ROUNDS??1);
assert.ok(Number.isInteger(rounds)&&rounds>0&&rounds<=20);
function plan(mode,items){
  let batch=[],seen=new Set();
  function flush(){
    if(!batch.length)return;
    const last=jobs.at(-1);
    if(batch.length===5&&last?.mode===mode&&last.items.length%5===0&&last.items.length<rounds*5){
      last.items.push(...batch);
    }else jobs.push({mode,items:batch});
    batch=[];seen=new Set();
  }
  for(const item of items){
    const key=reviewPromptKey(exerciseById[item.next]);
    if(batch.length===5||seen.has(key))flush();
    batch.push(item);seen.add(key);
  }
  flush();
}
plan("independent",bank);
const cases=new Map();
for(const q of bank){
  const group=[q.subject,q.kind,q.warm?"warm":q.probe?"check":"local"].join("/");
  cases.set(env.MATHCANVAS_REVIEW_RETRIES==="all"||q.id===tallAnswer?q.id:group,q);
}
for(const mode of ["assisted","retry"])plan(mode,cases.values());
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const rows=[],errors=[];
let page;
async function freshPage(){
  if(page)await page.close();
  page=await browser.newPage({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
    viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
  await page.addInitScript(installPictureWait);
  page.on("pageerror",err=>errors.push(String(err).slice(0,200)));
  await page.goto(url("/review"),{waitUntil:"domcontentloaded"});
}
await mkdir(dir,{recursive:true});
const url=path=>base+path+(env.MATHCANVAS_STATIC==="1"?".html":"");
async function exercise({items,mode,key}){
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const wait=async()=>{await frame();await window.waitForVisiblePictures();await document.fonts.ready;await frame()};
  const live=e=>!!e?.getClientRects().length&&getComputedStyle(e).visibility!=="hidden";
  const rect=e=>e.getBoundingClientRect();
  const all=s=>[...document.querySelectorAll(s)].filter(live);
  const first=s=>all(s)[0];
  const button=()=>first(".question .step-next");
  const root=()=>first(".question");
  const records=()=>JSON.parse(localStorage.getItem(key)).attempts;
  const require=(ok,what)=>{if(!ok)throw Error(mode+" "+root()?.dataset.questionId+" "+what)};
  const click=async e=>{require(live(e)&&!e.disabled,"button inactive "+e?.innerText);e.click();await wait()};
  const center=e=>{const b=rect(e);return [b.left+b.width/2,b.top+b.height/2]};
  const rows=[];
  await wait();
  const start=first(".review-start button");
  require(first(".record-row")&&rect(start).bottom<=innerHeight,"start below fold");
  require(document.documentElement.scrollWidth<=innerWidth+1,"list horizontal overflow");
  await click(start);
  const anchor=center(button());
  let progress=-1;
  for(const [i,q] of items.entries()){
    require(root().dataset.questionId===q.next,"expected "+q.next);
    const id=q.id;
    require(!first(".record-row,.backups,.review-filters"),"overlaid list");
    const row={id,next:q.next,mode,states:[],failures:[]};
    function inspect(phase){
      const btn=button(),nav=rect(btn.parentElement),pos=center(btn),bounds=rect(btn);
      const top=rect(first(".topbar")).bottom;
      const meter=first('[role="progressbar"]');
      require(meter,"missing progress");
      const value=Number(meter.getAttribute("aria-valuenow"));
      require(value>=0&&value<=100,"bad progress");
      if(mode==="independent"){
        require(value>=progress,"progress went backwards");
        progress=value;
      }
      const content=phase.startsWith("answer")?
        ".question .walkthrough-current,.question .walkthrough-visuals>*,.question .walkthrough-visuals>.focused-coordinate>*":
        ".question [data-step-content]";
      const parts=all(content).map(rect).filter(b=>b.height>0);
      require(parts.length,"no content "+phase);
      const up=Math.ceil(Math.max(0,...parts.map(b=>top-b.top)));
      const down=Math.ceil(Math.max(0,...parts.map(b=>b.bottom-nav.top)));
      const wide=document.documentElement.scrollWidth-innerWidth;
      const drift=Math.max(...pos.map((v,i)=>Math.abs(v-anchor[i])));
      const covered=!btn.contains(document.elementFromPoint(...pos))||bounds.bottom>innerHeight+1||bounds.top<top||all(".step-next").length!==1;
      const issue={phase,up,down,wide,drift,covered,progress:value};
      if(up>2||down>2||wide>1||drift>2||covered||first(".math-error,.katex-error"))row.failures.push(issue);
      row.states.push(issue);
    }
    const enter=async(correct=true)=>{
      if(q.kind==="paper")return;
      if(q.kind==="choice"){
        const options=all(".question .option");
        await click(options[correct?q.correct:(q.correct+1)%options.length]);
      }else{
        const input=first(".question .numeric");
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(input,String(q.correct+(correct?0:1)));
        input.dispatchEvent(new Event("input",{bubbles:true}));
        await wait();
      }
    };
    const openGuide=async()=>{
      await click(first('button[aria-label="復習するところを探す"]'));
      if(q.probe){
        require(first(".diagnostic-sequence")?.dataset.checkId===q.probe,"wrong check");
        inspect("check");
        await click(all(".diagnostic-sequence button").find(e=>e.innerText==="問題の考え方を見る"));
      }
      require(first(q.warm?".warmup-repair":".local-repair"),"wrong guide");
      const title=first(".repair-card h3");
      require(title&&(q.repair.includes("$")||title.innerText===q.repair),"wrong repair "+title?.innerText);
      for(let k=0;k<24;k++){
        inspect("help-"+k);
        if(button().innerText==="元の問いに戻る")break;
        await click(button());
      }
      require(button().innerText==="元の問いに戻る","wrong return");
      await click(button());
      require(root().dataset.questionId===q.next&&!first(".review-guide"),"lost alternate");
      inspect("returned");
    };
    const submit=async(expected)=>{
      await click(button());
      for(let k=0;k<24;k++){
        inspect("answer-"+k);
        const label=button().innerText;
        if(q.kind==="paper"&&label.endsWith("解けた")){
          require(label===(expected==="assisted"?"説明で解けた":"自力で解けた"),"paper attribution");
          const action=expected==="retry"?all(".feedback button").find(e=>e.innerText==="復習に残す"):button();
          await click(action);
          if(expected==="retry")require(root()?.dataset.questionId===q.next&&first(".feedback h4"),"lost the worked step");
          else require(root()?.dataset.questionId!==q.next,"repeated answer after self-assessment");
        }
        const last=records().filter(a=>a.exerciseId===q.next&&a.reviewOf===id).at(-1);
        if(last?.outcome===expected)break;
        await click(button());
      }
      const last=records().filter(a=>a.exerciseId===q.next&&a.reviewOf===id).at(-1);
      require(last?.outcome===expected&&last.reviewOf===id,"wrong saved result");
    };
    inspect("question");
    await enter(mode!=="retry");
    if(q.kind!=="paper")inspect("entered");
    if(mode==="assisted"){
      await openGuide();
      if(q.kind==="number")require(first(".numeric").value===String(q.correct),"draft lost");
      if(q.kind==="choice")require(all(".option")[q.correct].getAttribute("aria-pressed")==="true","draft lost");
    }
    await submit(mode);
    if(mode==="retry"){
      await openGuide();
      if(q.kind==="number")require(first(".numeric").value==="","stale number");
      if(q.kind==="choice")require(!first('.option[aria-pressed="true"]'),"stale choice");
      await enter();
      await submit("assisted");
    }
    const attempts=records().filter(a=>a.exerciseId===q.next&&a.reviewOf===id);
    require(attempts.length===(mode==="retry"?2:1),"wrong attempt count "+attempts.length);
    for(let k=0;k<24&&root()?.dataset.questionId===q.next;k++){
      inspect("answer-next-"+k);
      await click(button());
    }
    if(i===items.length-1)require(!root()&&first(".review-hub"),"completion did not return to list");
    rows.push(row);
  }
  return {rows,saved:localStorage.getItem(key)};
}
try{
  for(const [n,job] of jobs.entries()){
    // Every job supplies its own history. Release WebKit's navigation cache.
    if(n%120===0)await freshPage();
    const {mode,items}=job;
    // These are successes on the current wording. Legacy imports and the
    // one-off recheck have their own route in check-revised-reviews.mjs.
    const at=Date.now()-DAY*2;
    const seed=items.map(({id},i)=>({
      ...makeAttempt(exerciseById[id],"independent",{id:"seed-"+i}),at:at+i,
    }));
    try{
      await page.evaluate(({key,seed})=>localStorage.setItem(key,JSON.stringify({version:1,attempts:seed})),{key:STORAGE_KEY,seed});
      await page.goto(url("/review")+"?sample="+n,{waitUntil:"domcontentloaded"});
      const completed=[];
      let saved;
      for(let offset=0;offset<items.length;offset+=5){
        // If the cached prefix cannot fill five distinct slots, wait for
        // the rest of the page to determine which tasks are actually next.
        await page.locator(".review-start button").waitFor({timeout:12000});
        const batch=items.slice(offset,offset+5);
        const result=await page.evaluate(exercise,{mode,items:batch,key:STORAGE_KEY});
        assert.deepEqual(result.rows.map(r=>r.id),batch.map(q=>q.id));
        completed.push(...result.rows);
        saved=result.saved;
      }
      const attempts=parseBackup(saved);
      // The variant can also have its own prior record in this batch.
      // Check new credit against the source, never treat that prior as new.
      assert.deepEqual(attempts.slice(0,seed.length),seed);
      const fresh=attempts.slice(seed.length);
      assert.equal(fresh.length,items.length*(mode==="retry"?2:1));
      for(const q of items){
        assert.equal(stateFor(q.id,attempts).retained,mode==="independent",q.id);
        const earned=fresh.filter(a=>a.reviewOf===q.id);
        assert.equal(earned.length,mode==="retry"?2:1,q.id);
        assert.ok(earned.every(a=>a.exerciseId===q.next));
        assert.equal(stateFor(q.next,earned).label,"未回答",q.id);
      }
      rows.push(...completed);
    }catch(e){
      errors.push({id:items[0].id,mode,message:String(e).slice(0,400)});
      console.log(errors.at(-1));
      if(errors.length<=4)await page.screenshot({path:dir+"/failed-"+n+".png"});
      if(errors.length>=5)break;
    }
    if(rounds>1||(n+1)%10===0)console.log(n+1,"of",jobs.length,"groups",rows.length,"trials");
  }
}finally{await browser.close()}
const failed=rows.filter(r=>r.failures.length);
const summary={engine,width,height,shard,parts,rounds,originals:bank.length,warmups:bank.filter(q=>q.warm).length,
  dedicated:bank.filter(q=>pairedReviews.has(q.id)).length,checked:rows.filter(r=>r.mode==="independent").length,
  assisted:rows.filter(r=>r.mode==="assisted").length,retried:rows.filter(r=>r.mode==="retry").length,
  states:rows.reduce((sum,r)=>sum+r.states.length,0),failed:failed.length,errors:errors.length};
await writeFile(dir+"/results.json",JSON.stringify({summary,rows,errors}));
console.log(summary,failed.slice(0,3));
assert.equal(errors.length,0);
assert.equal(summary.checked,bank.length);
assert.equal(summary.assisted,cases.size);
assert.equal(summary.retried,cases.size);
assert.equal(failed.length,0);
