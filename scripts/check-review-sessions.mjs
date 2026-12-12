// Start with an isolated, two-day-old attempt and use the actual review
// screen, including persisted attribution. Never open real student storage.
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {loadContent} from "./content-module.mjs";

const env=process.env;
const {exerciseById,lessons}=await loadContent("lessons");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {reviewAlternateFor,DAY,STORAGE_KEY,parseBackup,stateFor}=await loadContent("../lib/progress");
const engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/review-"+engine+"-"+width;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const ids=env.MATHCANVAS_CHECKS?.split(",");
const bank=[...warmupRepairs.keys()].filter(id=>!ids||ids.includes(id)).map(id=>{
  const q=exerciseById[id],alt=reviewAlternateFor(id);
  assert.ok(alt&&alt.id!==id,id);
  return {id:q.id,next:alt.id,kind:q.kind,correct:alt.correct,repair:warmupRepairs.get(id).title,
    subject:lessons.find(l=>l.slug===q.lesson).subject??"数学II"};
});
assert.ok(bank.length);
if(ids)assert.equal(bank.length,ids.length);
const jobs=[];
for(let i=0;i<bank.length;i+=5)jobs.push({mode:"independent",items:bank.slice(i,i+5)});
const cases=new Map();
for(const q of bank)cases.set(q.subject+"/"+q.kind,q);
for(const q of cases.values()){
  jobs.push({mode:"assisted",items:[q]});
  jobs.push({mode:"retry",items:[q]});
}
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
 viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
const page=await context.newPage();
const rows=[],errors=[];
page.on("pageerror",err=>errors.push(String(err).slice(0,200)));
await mkdir(dir,{recursive:true});
const url=path=>base+path+(env.MATHCANVAS_STATIC==="1"?".html":"");
async function exercise({items,mode,key}){
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const wait=async()=>{await frame();await document.fonts.ready;await frame()};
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
      require(first(".warmup-repair h3")?.innerText===q.repair,"wrong repair");
      require(button().innerText==="元の問いに戻る","wrong return");
      inspect("help");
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
          const action=expected==="retry"?all(".feedback button").find(e=>e.innerText==="もう一度解く"):button();
          await click(action);
        }
        const last=records().filter(a=>a.exerciseId===q.next).at(-1);
        if(last?.outcome===expected)break;
        await click(button());
      }
      const last=records().filter(a=>a.exerciseId===q.next).at(-1);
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
    const attempts=records().filter(a=>a.exerciseId===q.next);
    require(attempts.length===(mode==="retry"?2:1),"wrong attempt count "+attempts.length);
    if(mode==="independent"){
      for(let k=0;k<24&&root()?.dataset.questionId===q.next;k++){
        inspect("answer-next-"+k);
        await click(button());
      }
      if(i===items.length-1)require(!root()&&first(".review-hub"),"completion did not return to list");
    }
    rows.push(row);
  }
  return {rows,saved:localStorage.getItem(key)};
}
try{
  await page.goto(url("/review"),{waitUntil:"domcontentloaded"});
  for(const [n,job] of jobs.entries()){
    const {mode,items}=job;
    const seed=items.map((item,i)=>({id:"seed-"+i,exerciseId:item.id,at:Date.now()-DAY*2+i,
      outcome:"independent",method:item.kind==="paper"?"self":"auto"}));
    try{
      await page.evaluate(({key,seed})=>localStorage.setItem(key,JSON.stringify({version:1,attempts:seed})),{key:STORAGE_KEY,seed});
      await page.goto(url("/review")+"?sample="+n,{waitUntil:"domcontentloaded"});
      await page.locator(".review-start button").waitFor({timeout:12000});
      const result=await page.evaluate(exercise,{...job,key:STORAGE_KEY});
      const attempts=parseBackup(result.saved);
      for(const q of items){
        assert.equal(stateFor(q.id,attempts).retained,mode==="independent",q.id);
        assert.equal(stateFor(q.next,attempts).label,"未回答",q.id);
      }
      rows.push(...result.rows);
    }catch(e){
      errors.push({id:items[0].id,mode,message:String(e).slice(0,400)});
      console.log(errors.at(-1));
      if(errors.length<=4)await page.screenshot({path:dir+"/failed-"+n+".png"});
      if(errors.length>=5)break;
    }
    if((n+1)%10===0)console.log(n+1,"of",jobs.length,"groups",rows.length,"trials");
  }
}finally{await browser.close()}
const failed=rows.filter(r=>r.failures.length);
const summary={engine,width,height,originals:bank.length,checked:rows.filter(r=>r.mode==="independent").length,
  assisted:rows.filter(r=>r.mode==="assisted").length,retried:rows.filter(r=>r.mode==="retry").length,
  states:rows.reduce((sum,r)=>sum+r.states.length,0),failed:failed.length,errors:errors.length};
await writeFile(dir+"/results.json",JSON.stringify({summary,rows,errors}));
console.log(summary,failed.slice(0,3));
assert.equal(errors.length,0);
assert.equal(summary.checked,bank.length);
assert.equal(failed.length,0);
