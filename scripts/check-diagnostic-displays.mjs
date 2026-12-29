// Exercise each active diagnosis from a real question. Check the question,
// marked response, suggested destination, nested checks and return.
// check-targeted-review.mjs opens the destination and walks its content.
import {installPictureWait} from "./picture-ready.mjs";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {loadContent} from "./content-module.mjs";

const env=process.env;
const {exercises}=await loadContent("lessons");
const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
const {prerequisiteById,prerequisitesOf}=await loadContent("prerequisite-checks");
const {reviewLesson}=await loadContent("../lib/return-to-question");
const engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/checks-"+engine+"-"+width;
const url=path=>base+(env.MATHCANVAS_STATIC==="1"?path.replace("?",".html?"):path);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const candidates=new Map(),edges=new Map();
const simple=c=>({id:c.id,answer:c.correct,count:c.options.length});
function consider(checks,index,prefix,root,trail){
 const t=checks[index];
 const route=[...prefix,...checks.slice(0,index).map(c=>({...simple(c),pass:true}))];
 const best=candidates.get(t.id);
 if(best&&best.route.length<=route.length)return;
 const path=[...trail,t.id];
 const check={...simple(t),route,origin:root.id,lesson:root.lesson,goal:reviewLesson(t.lesson,root,root,undefined,path),responses:[]};
 candidates.set(t.id,check);
 for(const choice of [null,...t.options.keys()]){
  const child=choice===t.correct?[]:prerequisitesOf(t,choice);
  check.responses.push({choice,deeper:child.map(simple)});
  for(const [i,c] of child.entries()){
   edges.set(t.id+"/"+c.id,true);
   assert.ok(!path.includes(c.id),"Cyclic prerequisite at "+t.id);
   consider(child,i,[...route,{...simple(t),choice}],root,path);
  }
 }
}
for(const root of exercises){
 const checks=diagnosticChecksFor(root);
 checks.forEach((_,index)=>consider(checks,index,[],root,[]));
}
const slugs=env.MATHCANVAS_CHECKS?.split(",");
const tasks=[...candidates.values()].filter(c=>!slugs||slugs.includes(c.id));
assert.ok(tasks.length);
await mkdir(dir,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
 viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
await context.addInitScript(installPictureWait);
const page=await context.newPage();
const entries=[],errors=[];
page.on("pageerror",err=>errors.push(String(err).slice(0,180)));
async function run(t){
 const root=document.querySelector("#return-question .question");
 const frame=()=>new Promise(r=>requestAnimationFrame(r));
 const settle=async()=>{await frame();await window.waitForVisiblePictures();await document.fonts.ready;await frame()};
 const rect=e=>e.getBoundingClientRect();
 const visible=e=>!!e?.getClientRects().length&&getComputedStyle(e).visibility!=="hidden";
 const get=s=>[...root.querySelectorAll(s)].filter(visible);
 const first=s=>get(s)[0];
 const panel=()=>first(".diagnostic-sequence");
 const control=()=>first(".step-next");
 const readout=[],faults=[];
 const require=(ok,label)=>{if(!ok)throw Error(t.id+" "+label)};
 const click=async e=>{require(visible(e)&&!e.disabled,"inactive "+e?.tagName);e.click();await settle()};
 const center=e=>{const b=rect(e);return [b.left+b.width/2,b.top+b.height/2]};
 await settle();
 require(root.dataset.questionId===t.origin,"origin");
 const start=center(control());
 const check=(id,phase,choice)=>{
  const p=panel(),btn=control(),current=p?.dataset.checkId;
  require(id===current,"expected "+id+" saw "+current);
  require(btn&&get(".step-next").length===1,"primary");
  const b=rect(btn),nav=rect(btn.parentElement),top=rect(document.querySelector(".topbar")).bottom;
  const pos=center(btn);
  const task=p.querySelector("[data-step-content]");
  const parts=[task,...task.querySelectorAll(".katex-html>.base,.option,.note,p")].filter(visible).map(rect);
  const up=Math.ceil(Math.max(0,...parts.map(a=>top-a.top)));
  const down=Math.ceil(Math.max(0,...parts.map(a=>a.bottom-nav.top)));
  const wide=Math.ceil(Math.max(0,document.documentElement.scrollWidth-innerWidth,...parts.flatMap(a=>[-a.left,a.right-innerWidth])));
  const shifted=Math.max(...pos.map((x,i)=>Math.abs(x-start[i])));
  const blocked=!btn.contains(document.elementFromPoint(...pos))||b.bottom>innerHeight+1||b.top<top-1;
  const previous=p.querySelector(".step-previous");
  require(!previous||previous.contains(document.elementFromPoint(...center(previous))),id+" secondary control");
  const links=[...p.querySelectorAll("button.text-link")].filter(visible).map(rect);
  const linksBelow=Math.ceil(Math.max(0,...links.map(a=>a.bottom-nav.top)));
  const row={id,phase,choice,up,down,wide,shifted,blocked,linksBelow};
  if(up>2||down>2||wide>1||shifted>2||linksBelow>2||blocked||task.querySelector(".math-error,.katex-error"))faults.push(row);
  readout.push(row);
 };
 const answer=async(c,choice,phase)=>{
  const id=c.id;
  const options=get(".diagnostic-sequence .option");
  require(options.length===c.count&&options.every(e=>!e.disabled),id+" options");
  require(control().innerText==="解説を見る",id+" empty action");
  check(id,phase+"-initial",choice);
  if(choice!==null){
   await click(options[choice]);
   require(control().innerText==="確かめる"&&options[choice].getAttribute("aria-pressed")==="true",id+" chosen");
   check(id,phase+"-choice",choice);
  }
  await click(control());
  const result=first(".diagnostic-sequence .note[role=status]");
  require(visible(result)&&result.querySelector("p")?.innerText.trim(),id+" feedback");
  require(panel().querySelector(".review-check").dataset.result===(choice===null?"unknown":choice===c.answer?"correct":"incorrect"),id+" wrong feedback");
  require(!!first(".review-recommendation a")===(choice!==c.answer),id+" recommendation");
  require(get(".correct-option").length===1,id+" correct answer");
  require(get(".not-correct").length===Number(choice!==null&&choice!==c.answer),id+" marked answer");
  check(id,phase+"-feedback",choice);
 };
 const deeper=()=>get(".diagnostic-sequence button.text-link").find(e=>e.innerText==="先に必要なところを確かめる");
 for(const {choice,deeper:children} of t.responses){
  await click(first('button[aria-label="復習するところを探す"]'));
  for(const parent of t.route){
   await answer(parent,parent.pass?parent.answer:parent.choice,"path");
   await click(parent.pass?control():deeper());
  }
  await answer(t,choice,"probe");
  if(choice!==t.answer){
   const next=control().getAttribute("href");
   require(new URL(next,location.href).href===t.expected,"wrong destination "+next);
   require(Boolean(deeper())===(children.length>0),"wrong children");
   if(children.length){
    await click(deeper());
    for(const child of children){
     await answer(child,child.answer,"child");
     await click(control());
    }
    check(t.id,"restored",choice);
    require(control().getAttribute("href")===next,"parent destination");
    require(get(".not-correct").length===Number(choice!==null),"parent response");
   }
  }else{
   await click(control());
   require(panel()?.dataset.checkId!==t.id&&(panel()||first(".repair-reading,.warmup-repair")),"correct path");
  }
  // A nested check goes back to the previous one. Close the root
  // to recover the draft in one step, including after a correct answer.
  for(let i=0;i<=t.route.length&&first(".review-guide");i++){
    await click(first(".review-guide .step-previous")??first(".warmup-repair .step-next"));
  }
  require(!first(".review-guide")&&root.dataset.questionId===t.origin,"close");
 }
 return {id:t.id,origin:t.origin,states:readout,faults};
}
try{
 for(const check of tasks){
  try{
   await page.goto(url("/learn/"+check.lesson+"?exercise="+check.origin+"#return-question"),{waitUntil:"domcontentloaded"});
   await page.locator("#return-question .question:visible").waitFor({timeout:15000});
   entries.push(await page.evaluate(run,{...check,expected:url(check.goal)}));
  }catch(err){
   errors.push({id:check.id,message:String(err).slice(0,320)});
   if(errors.length<6)await page.screenshot({path:dir+"/failed-"+check.id+".png"});
  }
  if((entries.length+errors.length)%20===0)console.log(entries.length,errors.length,"errors",entries.flatMap(e=>e.faults).length,"flags");
  if(errors.length>=8)break;
 }
}finally{await browser.close()}
const inactive=[...prerequisiteById.keys()].filter(k=>!candidates.has(k));
const issues=entries.flatMap(e=>e.faults);
const summary={engine,width,height,active:candidates.size,edges:edges.size,inactive,checked:entries.length,states:entries.reduce((n,e)=>n+e.states.length,0),issues:issues.length,errors:errors.length};
await writeFile(dir+"/results.json",JSON.stringify({summary,entries,issues,errors},null,1));
console.log(summary,issues.slice(0,2),errors.slice(0,2));
assert.equal(errors.length,0);
assert.equal(entries.length,tasks.length);
assert.equal(issues.length,0);
