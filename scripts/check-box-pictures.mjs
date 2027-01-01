// Measure the painted KaTeX glyphs, not just SVG text or centre coordinates.
// Use the real return path, including the chapter copies. A projection is
// allowed to cross an edge; a name printed on top of that edge is not.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";
import {installPictureWait} from "./picture-ready.mjs";

const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/boxes-"+engine+"-"+width;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const {questionBank,lessons}=await loadContent("lessons");
const examples=env.MATHCANVAS_BOX_EXAMPLES==="1";
const {movesBox}=await loadContent("../lib/box-geometry");
const source=examples?lessons.flatMap(l=>l.examples.map((e,i)=>({
 ...e,id:l.slug+"-"+(i+1),lesson:l.slug,anchor:i?"example-"+(i+1):"examples"
}))):questionBank;
const all=source.filter(q=>q.steps.some(s=>s.drawing?.kind==="box"));
const selected=all.filter(q=>!env.MATHCANVAS_BOX_FILTER||new RegExp(env.MATHCANVAS_BOX_FILTER).test(q.id));
assert.ok(selected.length);
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
 viewport:{width,height},deviceScaleFactor:1,reducedMotion:"no-preference",locale:"ja-JP"});
const page=await context.newPage();
await page.addInitScript(installPictureWait);
page.setDefaultTimeout(10000);
const failures=[],rows=[],sampled=new Set(),pictures=new Set();
const motion=env.MATHCANVAS_BOX_MOTION!=="0";
// Some exercises share a camera path. The full pass also checks it against
// each exercise's own labels and its position above the controls.
const playEveryBox=env.MATHCANVAS_BOX_ALL==="1";
const log=event=>{failures.push(event);console.error(JSON.stringify(event));};
page.on("pageerror",e=>log({error:String(e)}));
await mkdir(dir,{recursive:true});

async function sample(el,follow){
 const rect=e=>e.getBoundingClientRect(),svg=el.querySelector("svg");
 const visible=e=>{
  for(let n=e;n&&n!==el;n=n.parentElement)if(+getComputedStyle(n).opacity<.18)return false;
  return true;
 };
 const error=new Map();
 const warn=(description,detail)=>{
  if(!error.has(description))error.set(description,{description,...detail});
 };
 // Check the line segment against a box near the visible ink. Normal KaTeX
 // struts include ascender/descender space above and below single capitals.
 function crossing(a,b,r){
  let lo=0,hi=1;
  for(const [key,min,max] of [["x",r.left+.6,r.right-.6],["y",r.top+r.height*.2,r.bottom-r.height*.13]]){
    if(min>max)return false;
    const d=b[key]-a[key];
    if(!d){if(a[key]<min||a[key]>max)return false;continue;}
    const f=(min-a[key])/d,g=(max-a[key])/d;
    lo=Math.max(lo,Math.min(f,g));
    hi=Math.min(hi,Math.max(f,g));
  }
  return lo<=hi;
 }
 let frames=0,first=null,last=null,previous=-1,start=performance.now();
 let origin=null,drift=0;
 for(;;){
  const t=Number(svg.dataset.time);
  const B=rect(svg);
  // Allow initial scroll alignment while the picture is idle. Once the
  // sweep starts, the camera can move inside the SVG, not the page.
  if(origin===null||t===0)origin=B;
  drift=Math.max(drift,Math.abs(B.left-origin.left),Math.abs(B.top-origin.top));
  first??=t;last=t;
  if(previous!==t){
   previous=t;frames++;
   // A late fragment jump moves the whole SVG. Compare its bounds, edges
   // and the live KaTeX rectangles in the same frame and coordinate system.
   const matrix=svg.getScreenCTM();
   const pt=(x,y)=>new DOMPoint(x,y).matrixTransform(matrix);
   // MathCanvas uses the MathML output in browsers supporting math-style.
   const labels=[...svg.querySelectorAll("foreignObject [data-tex]")].filter(visible).map(n=>{
    const html=n.querySelector(".katex-html .base");
    const glyph=html&&rect(html).width?html:n.querySelector(".katex-mathml semantics > :first-child");
    return {name:n.dataset.tex,r:rect(glyph)};
   });
   if(!labels.length)warn("missing labels",{t});
   if(svg.querySelector('[data-section="PQR"]')&&t<=.46){
     for(const k of "APQR")if(!labels.some(l=>l.name===k))warn("missing cut vertex "+k,{t});
   }
   const lines=[...svg.querySelectorAll("line,polyline")].filter(visible).flatMap(n=>{
    const points=n.points?[...n.points].map(p=>pt(p.x,p.y)):
     [pt(n.x1.baseVal.value,n.y1.baseVal.value),pt(n.x2.baseVal.value,n.y2.baseVal.value)];
    return points.slice(1).map((b,i)=>[points[i],b,n.dataset.edge||n.tagName]);
   });
   for(const [i,{name,r}] of labels.entries()){
    if(r.width<1||r.left<B.left-1||r.right>B.right+1||r.top<B.top-1||r.bottom>B.bottom+1)
     warn(name+" outside",{t});
    for(const other of labels.slice(0,i)){
     const p=other.r;
     if(Math.min(r.right,p.right)-Math.max(r.left,p.left)>1&&Math.min(r.bottom,p.bottom)-Math.max(r.top,p.top)>1)
      warn(name+" on "+other.name,{t});
    }
    for(const [a,b,key] of lines){
     if(crossing(a,b,r))warn(name+" on "+key,{t,edge:[a.x,a.y,b.x,b.y].map(Math.round)});
    }
   }
  }
  if(!follow||t===1)break;
  if(performance.now()-start>8500){warn("incomplete",{t});break;}
  await new Promise(requestAnimationFrame);
 }
 const B=rect(svg),current=el.closest(".example,#return-question").querySelector(".step-next");
 const c=rect(current),bottom=rect(current.parentElement).top,above=rect(document.querySelector(".topbar")).bottom;
 const shown=current.contains(document.elementFromPoint(c.left+c.width/2,c.top+c.height/2));
 if(!shown||c.bottom>innerHeight+1||B.top<above-1||B.bottom>bottom+1)warn("frame or control",{top:B.top-above,bottom:bottom-B.bottom,shown});
 if(document.querySelector(".math-error,.katex-error")||document.documentElement.scrollWidth>innerWidth+1)warn("math or width",{});
 return {frames,first,last,drift,control:[c.left,c.top],failures:[...error.values()]};
}
const root=page.locator(examples?".task-pane:not([hidden]) .example":"#return-question"),next=root.locator(".step-next:visible");
async function sync(){
 await page.evaluate(async()=>{await document.fonts.ready;await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))});
}
async function run(q){
 const task=q.steps.find(s=>s.drawing?.kind==="box").drawing.task;
 const key=task.kind==="section"?task.kind+"-"+task.parallel:JSON.stringify(task);
 const play=motion&&movesBox(task)&&(playEveryBox||!sampled.has(key));
 const file=q.id.replace(/^ma-space-construction-check-ma-/,"chapter-");
 await page.emulateMedia({reducedMotion:play?"no-preference":"reduce"});
 const anchor=examples?q.anchor:"return-question";
 const target=(examples?"":"?exercise="+q.id)+"#"+anchor;
 const response=await page.goto(base+"/learn/"+q.lesson+(env.MATHCANVAS_STATIC==="1"?".html":"")+target,{waitUntil:"domcontentloaded"});
 if(!response)await page.reload({waitUntil:"domcontentloaded"});
 await page.waitForFunction(anchor=>{
  const el=document.getElementById(anchor)?.querySelector(".step-next");
  return el&&el.getClientRects().length>0&&Object.keys(el).some(k=>k.startsWith("__reactProps$"));
 },anchor);
 await next.waitFor();
 const result={id:q.id,task,play};
 const keep=examples||!pictures.has(task.kind)||!!env.MATHCANVAS_BOX_FILTER;
 if(!examples){
  const givens=root.locator(".box-givens:visible");
  await givens.waitFor();
  await sync();
  assert.equal(await givens.locator("[data-section],[data-angle],[data-copy],[data-right],[data-edge='travelling']").count(),0,q.id);
  result.question=await givens.evaluate(sample,false);
  if(keep)await page.screenshot({path:dir+"/"+file+"-q.png"});
 }
 const picture=root.locator(examples?".box-picture:visible":".feedback .box-picture:visible");
 for(let i=0;i<4;i++){
  // A disabled Next can become clickable as soon as this very drawing
  // appears. Check the current pane before scheduling another click.
  await page.evaluate(()=>window.waitForVisiblePictures());
  if(await picture.count())break;
  await next.click();
 }
 await picture.waitFor();await sync();
 result.solution=await picture.evaluate(sample,play);
 if(task.kind==="line-plane"&&task.face==="ABCD"){
  const [bottom,top]=task.edge,foot="ABCD"["EFGH".indexOf(top)];
  if("ABCD".includes(bottom)&&foot&&foot!==bottom){
   const projection=await picture.evaluate((box,{bottom,top,foot})=>{
    const svg=box.querySelector("svg"),arc=svg.querySelector("[data-angle]");
    const corners=arc?.dataset.angle;
    const base=svg.querySelector('[data-edge="'+bottom+foot+'"]');
    const side=svg.querySelector('[data-edge="'+top+foot+'"]');
    const vector=n=>[n.x2.baseVal.value-n.x1.baseVal.value,n.y2.baseVal.value-n.y1.baseVal.value];
    const a=vector(base),b=vector(side);
    const labels=[...svg.querySelectorAll("foreignObject [data-tex]")].map(n=>n.dataset.tex);
    return {corners,vertices:[top,bottom,foot].every(k=>labels.includes(k)),
      dot:a[0]*b[0]+a[1]*b[1],area:Math.abs(a[0]*b[1]-a[1]*b[0])};
   },{bottom,top,foot});
   assert.equal(projection.corners,top+bottom+foot,q.id);
   assert.ok(projection.area>0&&projection.vertices,q.id);
   if(play)assert.ok(Math.abs(projection.dot)<.01,"right triangle "+q.id);
  }
 }
 if(result.question&&result.solution.control.some((n,i)=>Math.abs(n-result.question.control[i])>1))log({id:q.id,button:"moved"});
 if(play){
  if(result.solution.frames<6||result.solution.first>.4||result.solution.last!==1)
   log({id:q.id,playback:result.solution});
  if(result.solution.drift>1)log({id:q.id,shiftDuringMotion:result.solution.drift});
  sampled.add(key);
  await picture.locator("input").check();await sync();
  result.reduced=await picture.evaluate(sample,false);
  if(result.reduced.first!==.46)log({id:q.id,reduced:"no complete section or projection"});
 }
 if(!play&&movesBox(task)){
  if(await picture.locator("input").count()||result.solution.first!==.46)log({id:q.id,system:"no reduced state"});
 }
 for(const stage of ["question","solution","reduced"]){
  const errors=result[stage]?.failures;
  if(errors?.length)log({id:q.id,stage,errors});
 }
 if(keep||result.solution.failures.length||result.question?.failures.length)
  await page.screenshot({path:dir+"/"+file+"-a.png"});
 if(play)await picture.locator("input").uncheck();
 pictures.add(task.kind);rows.push(result);
}
try{
 for(const q of selected){
  await run(q);
  if(rows.length%20===0)console.log("checked",rows.length,"/",selected.length);
 }
}finally{
 await browser.close();
 const totals={engine,width,height,base,source:examples?"examples":"questions",
   items:rows.length,played:rows.filter(r=>r.play).length,unique:sampled.size,
   frames:rows.reduce((n,r)=>n+r.solution.frames,0),failures:failures.length};
 await writeFile(dir+"/box-check.json",JSON.stringify({totals,rows,failures},null,1));
 console.log(totals);
}
assert.equal(failures.length,0);
