// Follow an explanation through changes in height. A short passage can
// inherit the scroll position of a taller one even with no overflow.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";
import {installPictureWait} from "./picture-ready.mjs";

const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const out=env.MATHCANVAS_SCREENSHOTS??`outputs/formulas-${engine}-${width}`;
const selected=env.MATHCANVAS_SLUGS?.split(",");
const {formulaCorrespondence:lessons}=await loadContent("formula-correspondence");
const targets=Object.entries(lessons).filter(([slug])=>!selected||selected.includes(slug));
assert.ok(targets.length);
if(selected)assert.equal(targets.length,selected.length);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
await mkdir(out,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const phone=width<700&&engine==="webkit";
const page=await browser.newPage({
  ...(phone?devices["iPhone 13"]:{}),
  viewport:{width,height},deviceScaleFactor:1,locale:"ja-JP",reducedMotion:env.MATHCANVAS_REDUCED_MOTION??"reduce",
});
page.setDefaultTimeout(12000);
await page.addInitScript(installPictureWait);

async function read(panel) {
  await window.waitForVisiblePictures();
  await document.fonts.ready;
  const frame=()=>new Promise(requestAnimationFrame);
  // A native fragment jump and a newly resolved drawing can arrive on
  // consecutive frames. Measure after the panel and its dock have settled.
  const box=node=>node.getBoundingClientRect();
  const position=()=>[box(panel).top,box(panel).height,box(panel.querySelector(".learning-step-controls")).top];
  let last=position(),steady=0;
  for(let n=0;n<12&&steady<3;n++){
    await frame();
    const current=position();
    steady=current.every((value,i)=>Math.abs(value-last[i])<.5)?steady+1:0;
    last=current;
  }
  if(steady<3)throw Error("Unstable formula panel");
  const title=box(panel.querySelector(":scope > h3"));
  const body=box(panel.querySelector("[data-step-content]"));
  const nav=box(panel.querySelector(".learning-step-controls"));
  const button=box(panel.querySelector(".step-next"));
  const preference=panel.querySelector(":scope > .formula-reduced:not([inert])");
  const toggle=preference?box(preference):null;
  const input=preference?box(preference.querySelector("input")):null;
  const top=box(document.querySelector(".topbar")).bottom;
  // A short right side can be left on its own line without overflow.
  // KaTeX breaks at .base boundaries. Read the real line transitions
  // for editorial review, including the few intentionally long displays.
  const wraps=[];
  for(const el of panel.querySelectorAll("[data-tex]")){
    const parts=[...el.querySelectorAll(".katex-html > .base")].filter(node=>node.getClientRects().length);
    const breaks=[];
    for(let i=1;i<parts.length;i++){
      const a=box(parts[i-1]),b=box(parts[i]);
      if(b.left<a.right-2&&b.bottom>a.bottom+2)breaks.push(i);
    }
    if(breaks.length)wraps.push({
      display:el.classList.contains("display"),tex:el.dataset.tex,
      parts:parts.map(n=>n.textContent),breaks,
    });
  }
  const issues=[];
  const fits=body.bottom-title.top<=nav.top-top-16;
  if(title.top<top-1&&(title.bottom>top+1||fits))issues.push("heading");
  if(body.top<top-1)issues.push("start");
  if(body.bottom>nav.top+1)issues.push("end");
  if(button.bottom>innerHeight+1||button.top<0)issues.push("button");
  // The system preference hides or removes the checkbox.
  // When it is present include its entire tap area above the fixed controls.
  if(toggle&&(toggle.height<44||toggle.bottom>nav.top+1||toggle.top<top-1
    ||!preference.contains(document.elementFromPoint(input.x+input.width/2,input.y+input.height/2)))){
    issues.push("motion-toggle");
  }
  // The reference follows the panel. It may be below the fold, but the
  // fixed controls must not cut the label in half on the last step.
  const note=panel.parentElement.querySelector(":scope > .original-explanation:not([open]) > summary");
  if(note){
    const range=document.createRange();
    range.selectNodeContents(note);
    const text=range.getBoundingClientRect();
    if(text.top<nav.top-1&&text.bottom>nav.top+1)issues.push("reference");
  }
  if(document.documentElement.scrollWidth>innerWidth+1)issues.push("page-width");
  if(panel.querySelector(".katex-error,.math-error"))issues.push("math");
  return {
    slug:panel.dataset.formulaLesson,index:Number(panel.dataset.stage),
    y:title.top,body:[body.top,body.bottom],viewport:[top,nav.top],fits,
    button:[button.left,button.top],issues,wraps,
    ...(toggle?{toggle:[toggle.top,toggle.bottom],input:[input.top,input.bottom]}:{}),
  };
}

// A reference can be taller than the available screen. At least its heading
// and first line must be readable. Closing it returns to the same equation.
async function readReference(page,state){
  const note=page.locator("#basics > .original-explanation");
  const summary=note.locator(":scope > summary");
  const toggle=()=>phone?summary.tap():summary.click();
  await summary.evaluate(el=>{
    const r=el.getBoundingClientRect();
    if(!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
      el.scrollIntoView({block:"center",behavior:"instant"});
  });
  const measure=async()=>note.evaluate(async el=>{
    const frame=()=>new Promise(requestAnimationFrame);
    await frame();await frame();await frame();
    const label=el.querySelector(":scope > summary");
    const a=label.getBoundingClientRect();
    const first=label.nextElementSibling.getBoundingClientRect().top;
    const header=document.querySelector(".topbar").getBoundingClientRect().bottom;
    const dock=el.parentElement.querySelector(".learning-step-controls").getBoundingClientRect().top;
    const box=el.getBoundingClientRect();
    return {open:el.open,y:scrollY,header,dock,first,top:a.top,bottom:box.bottom,height:box.height,
      active:label.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2))};
  });
  const before=await measure();
  await toggle();
  const after=await measure();
  state.reference={before,after};
  if(!after.open||!after.active||after.top<after.header-1||after.first>after.dock-22)
    state.issues.push("reference-start");
  if(after.height<=after.dock-after.header-16&&after.bottom>after.dock+1)
    state.issues.push("reference-end");
  if(after.open&&after.active){
    await toggle();
    const end=await measure();
    state.reference.closed=end;
    if(end.open||!end.active||Math.abs(before.y-end.y)>1)state.issues.push("reference-return");
  }
}

const states=[],failures=[];
page.on("pageerror",e=>failures.push(String(e)));
try{
  for(const [slug,{steps}] of targets){
    try{
      await page.goto(base+"/learn/"+slug+(env.MATHCANVAS_STATIC==="1"?".html":"")+"#basics",{waitUntil:"domcontentloaded"});
      const root=page.locator(`[data-formula-lesson="${slug}"]:visible`);
      await root.waitFor();
      // Static HTML precedes the effect that aligns #basics. The panel
      // must first be ready for the same click as the subsequent stages.
      await page.waitForFunction(()=> {
        const el=document.querySelector(".task-pane:not([hidden]) [data-formula-lesson]");
        return el&&Object.keys(el).some(k=>k.startsWith("__reactProps$"));
      });
      await root.evaluate(el=>document.fonts.ready.then(()=>el.dataset.stage));
      let slot;
      for(let i=0;i<steps.length;i++){
        if(i)await root.locator(".step-next").click();
        await page.waitForFunction(i=>document.querySelector(".task-pane:not([hidden]) [data-formula-lesson]")?.dataset.stage===String(i),i);
        const state=await root.evaluate(read);
        slot??=state.button;
        if(slot.some((v,j)=>Math.abs(v-state.button[j])>2))state.issues.push("slot");
        if(i===steps.length-1 && env.MATHCANVAS_READ_REFERENCES==="1")await readReference(page,state);
        if(state.issues.length){
          failures.push([slug,i,...state.issues]);
          if(failures.length<=10)await page.screenshot({path:`${out}/${slug}-${i}.png`});
        }
        states.push(state);
      }
      console.log(slug,states.length,failures.length);
    }catch(e){failures.push([slug,e.message]);console.error(slug,e.message.slice(0,220));}
    if(failures.length>=5&&!states.length)break;
  }
}finally{
  await writeFile(out+"/formulas.json",JSON.stringify({states,failures}));
  await browser.close();
}
const expected=targets.reduce((n,[,lesson])=>n+lesson.steps.length,0);
console.log({engine,width,height,lessons:targets.length,states:states.length,expected,failures:failures.length});
assert.equal(states.length,expected);
assert.equal(failures.length,0);
