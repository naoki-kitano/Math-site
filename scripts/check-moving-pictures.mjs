// Open the actual question, step into its solution and sample the actual marks
// during playback. Use page time (never a replacement animation timeline).
import assert from "node:assert/strict";
import {sampleLinked} from "./linked-picture-probes.mjs";
import {createRequire} from "node:module";
import {appendFile,mkdir,readFile,writeFile} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";
const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/pictures-"+engine+"-"+width;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const {exerciseById,questionBank,lessons}=await loadContent("lessons");
const {slices,roundTrips}=await loadContent("../lib/integral-pictures");
const {variation}=await loadContent("../lib/polynomial-variation");
const group=env.MATHCANVAS_PICTURE_GROUP??"all";
function areaFor(q){return q.steps.find(s=>s.drawing?.kind==="probability")?.drawing.task;}
// Every step-bound animation enters this audit by default. Boxes have
// their own camera test, probability areas use the sampler below.
const linked=q=>q.steps.find(s=>s.drawing&&!["box","probability","straight-angle"].includes(s.drawing.kind))?.drawing;
const basics=env.MATHCANVAS_PICTURE_SOURCE==="basics";
const examples=env.MATHCANVAS_PICTURE_SOURCE==="examples"||basics;
const {readingPassages}=await loadContent("reading-passages");
const {distinctSteps}=await loadContent("../lib/step-heading");
const {shortScreen}=await loadContent("../lib/example-diagram-order");
function eachDrawing(id,{steps:source,...meta}){
  const steps=distinctSteps(source);
  const count=steps.filter(s=>s.drawing).length;
  return steps.flatMap((s,j)=>{
    if(!s.drawing)return [];
    // Keep the original index even if the same exercise has two animations.
    const item={...meta,steps:steps.map((v,k)=>k===j?v:{...v,drawing:undefined}),comparison:count>1};
    if(!linked(item)&&!areaFor(item))return [];
    return [[count>1?id+"-step-"+(j+1):id,item]];
  });
}
const selected=basics?
  lessons.flatMap(l=>(l.readingFigures??[]).map(({text,drawing})=>{
    const steps=readingPassages(l.slug,l.introduction,l.rule);
    const i=steps.findIndex(s=>s.text===text);
    assert.equal(steps.filter(s=>s.text===text).length,1,l.slug);
    return [l.slug+"-passage-"+(i+1),{lesson:l.slug,anchor:"basics",steps:steps.map((s,k)=>i===k?{...s,drawing}:s)}];
  })):examples?
  lessons.flatMap(l=>l.examples.flatMap((e,i)=>eachDrawing(l.slug+"-"+(i+1),
    {lesson:l.slug,steps:e.steps,anchor:i?"example-"+(i+1):"examples"}))):
  [...Object.keys(slices),...Object.keys(roundTrips)].map(id=>[id,exerciseById[id]])
    .concat(questionBank.filter(q=>areaFor(q)||linked(q)).flatMap(q=>eachDrawing(q.id,q)));
const catalogue=Object.fromEntries(selected);
assert.equal(Object.keys(catalogue).length,selected.length);
const selectedIds=new Set(env.MATHCANVAS_PICTURE_IDS?.split(",").filter(Boolean));
const targets=Object.keys(catalogue).filter(id=>{
 if(selectedIds.size&&!selectedIds.has(id))return false;
 const q=catalogue[id],picture=linked(q);
 if(group==="waves")return picture?.kind==="wave"||picture?.kind==="poles";
 if(group==="identities")return picture?.kind==="sign"||picture?.kind==="trig-cancel";
 if(group==="reference-triangles")return picture?.kind==="unit"&&picture.task.kind==="special"&&picture.task.degrees%90!==0;
 if(group==="lines")return picture?.kind==="slope"||picture?.kind==="fixed";
 if(group==="working")return picture?.workingTex!==undefined;
 if(group==="ordinate")return picture?.kind==="variation"&&picture.task.goal==="graph-sketch"&&picture.task.curve[2]!==0;
 return group==="all"||(group==="linked"&&picture)||(picture?.kind??(areaFor(q)?"probability":"integral"))===group;
});
assert.equal(new Set(targets).size,targets.length);
for(const id of selectedIds)assert.ok(targets.includes(id),"Unknown diagram "+id+" in "+group);
// Keep the default checks in real time, with screenshots and both ways to
// reduce motion. The optional full run can replay one disjoint part at a time.
// Use a separate output directory per part, viewport and source.
const timed=env.MATHCANVAS_TIMED_FRAMES==="1";
const part=env.MATHCANVAS_PICTURE_PART??"1/1";
const [index,parts]=part.split("/").map(Number);
assert.ok(/^\d+\/\d+$/.test(part)&&index>=1&&index<=parts&&parts<=targets.length);
const cases=targets.filter((_,i)=>i%parts===index-1);
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
  viewport:{width,height},deviceScaleFactor:1,reducedMotion:"no-preference",locale:"ja-JP"});
const errors=[],rows=[];
await mkdir(dir,{recursive:true});
const task=basics?'#basics .basics-reader':examples?'.task-pane:not([hidden]) .example':"#return-question .feedback";
const ledger=dir+"/timed.jsonl";
const source=basics?"basics":examples?"examples":"questions";
let page,figure,svg,next;
async function newPage(){
  await page?.close();
  page=await context.newPage();
  page.setDefaultTimeout(timed?90000:12000);
  page.on("pageerror",e=>errors.push(String(e)));
  // A malformed SVG path can vanish without throwing a page error.
  page.on("console",e=>{
    if(e.type()==="error"&&/SVG|<path>|attribute d:|Error parsing.*path/i.test(e.text()))errors.push(e.text());
  });
  figure=page.locator(task+" .moving-figure:visible");
  svg=figure.locator("svg[data-sweep],svg[data-time]");
  next=page.locator((examples?task:"#return-question")+" .step-next:visible");
}
// An example can start animating as soon as it mounts. Wait for its own
// active step in the browser, before any round trips for fonts or controls.
// A second drawing may use the same URL as the first one.
function follow({selector,step,passage,scene}){
  if(window.top!==window||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  function begin(){
    const node=document.querySelector(selector);
    const panel=node?.closest(".example-walkthrough");
    if(!node?.getClientRects().length||(step>=0&&Number(panel?.dataset.step)!==step)){
      requestAnimationFrame(begin);
      return;
    }
    const result=scene?window.watchLinked(node,scene):window.watchSweep(node);
    window.motionCapture={node,result:result.then(frames=>({frames}),e=>({error:String(e)}))};
  }
  // A preceding passage can have its own animation in this same reader.
  if(passage>0){
    document.addEventListener("click",event=>{
      if(event.target.closest(".basics-reader .step-next")&&--passage===0)requestAnimationFrame(begin);
    },true);
  }else requestAnimationFrame(begin);
}
async function waitForPicture(id){
  const current=page.locator(task);
  await current.locator("[data-picture-loading]:visible").first().waitFor({state:"hidden"});
  assert.equal(await current.locator("[data-picture-failure]:visible").count(),0,id+" picture import failed");
}
async function open(id) {
  const slug=catalogue[id].lesson;
  const anchor=examples?catalogue[id].anchor:"return-question";
  const target=(examples?"":"?exercise="+catalogue[id].id)+"#"+anchor;
  const response=await page.goto(base+"/learn/"+slug+(env.MATHCANVAS_STATIC==="1"?".html":"")+target,{waitUntil:"domcontentloaded"});
  // Chromium can reuse the document (and the current step) for fragment
  // navigation. Test the next construction from the start of the question.
  if(!response)await page.reload({waitUntil:"domcontentloaded"});
  await page.waitForFunction(anchor=>{
    const t=document.getElementById(anchor)?.querySelector(".step-next");
    return t&&t.getClientRects().length>0&&Object.keys(t).some(k=>k.startsWith("__reactProps$"));
  },anchor);
  await next.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const action=await next.boundingBox();
  const steps=catalogue[id].steps;
  const drawingIndex=steps.findIndex(s=>s.drawing);
  const limit=drawingIndex<0?steps.length+1:drawingIndex+1;
  if(!examples)assert.equal(await page.locator(task).count(),0,id+" reopened on a solved step");
  if(basics){
    for(let i=0;i<drawingIndex;i++)await next.click();
  }else if(catalogue[id].comparison){
    if(!examples)await next.click();
    for(let i=0;i<drawingIndex;i++)await next.click();
    assert.equal(await page.locator(task+" .example-walkthrough").getAttribute("data-step"),String(drawingIndex),id);
  }else{
    // On a short screen a drawing may be a separate page immediately
    // after its calculation. Never scan ahead for a different drawing.
    const short=await page.evaluate(query=>matchMedia(query).matches,shortScreen);
    const separate=short&&drawingIndex>=0;
    const presses=limit+(separate?1:0)-(examples&&drawingIndex>=0?1:0);
    for(let i=0;i<presses;i++){
      // A deferred figure may already belong to this step. Waiting only
      // for the button would schedule a click as soon as the import ends.
      await waitForPicture(id);
      if(await figure.count())break;
      await next.click();
    }
    if(drawingIndex>=0){
      const panel=page.locator(task+" .example-walkthrough:visible");
      const standalone=await panel.getAttribute("data-visual-step")==="true";
      assert.ok(!standalone||separate,id+" unexpected standalone drawing");
      if(steps[drawingIndex].drawing.keepWithText){
        assert.ok(!standalone,id+" missing the explanation of the interval");
        assert.ok(await panel.locator(".walkthrough-current").isVisible(),id+" hidden explanation");
      }
      assert.equal(await panel.getAttribute("data-step"),String(drawingIndex+Number(standalone)),id+" visual step");
    }
  }
  await waitForPicture(id);
  assert.equal(await figure.count(),1,id+" missing diagram at step "+limit);
  await svg.waitFor();
  const work=steps.find(s=>s.drawing?.workingTex!==undefined);
  if(work){
    const printed=await page.locator(task+" .walkthrough-current [data-tex]").evaluateAll(els=>els.map(n=>n.dataset.tex));
    assert.ok(!printed.includes(work.tex),id+" result printed before the motion");
    if(work.drawing.workingTex)assert.ok(printed.includes(work.drawing.workingTex),id+" missing working: "+printed.join(" / "));
  }
  return action;
}
async function layout(at,description){
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))});
  const actual=await next.boundingBox();
  assert.ok(Math.abs(actual.x-at.x)<2&&Math.abs(actual.y-at.y)<2,description+" control");
  const info=await figure.evaluate(el=>{
    const rect=e=>e.getBoundingClientRect(),b=rect(el),btn=el.closest(".example,.question,.basics-reader").querySelector(".step-next");
    const B=rect(btn),above=rect(document.querySelector(".topbar")).bottom;
    const painted=btn.contains(document.elementFromPoint(B.x+B.width/2,B.y+B.height/2));
    const collisions=[];
    // KaTeX emits two representations. Measure the one in use, including
    // native MathML inside foreignObject in WebKit.
    const glyphs=[...el.querySelectorAll("foreignObject [data-tex]")].map(formula=>{
      const html=formula.querySelector(".katex-html");
      return rect(html).width?html:formula.querySelector(".katex-mathml semantics>:first-child");
    });
    // Some diagrams (e.g. coin sequences) are entirely in Japanese. A
    // foreignObject includes spare space, so compare the painted text.
    for(const words of el.querySelectorAll("foreignObject .moving-label")){
      if(words.querySelector("[data-tex]")||!words.textContent.trim())continue;
      const text=document.createRange();
      text.selectNodeContents(words);
      glyphs.push({textContent:words.textContent,getBoundingClientRect:()=>text.getBoundingClientRect()});
    }
    if(!glyphs.length||glyphs.some(t=>!t||!rect(t).width))collisions.push(["missing label"]);
    for(const [i,a] of glyphs.entries()){
      const p=rect(a);
      for(const t of glyphs.slice(0,i)){
        const r=rect(t);
        // Adjacent decimal ticks must not read as one longer number.
        const gap=a.closest?.("[data-normal-tick]")&&t.closest?.("[data-normal-tick]")?3:-1;
        if(Math.min(r.right,p.right)-Math.max(r.left,p.left)>-gap&&Math.min(r.bottom,p.bottom)-Math.max(r.top,p.top)>1)
          collisions.push([a.textContent,t.textContent]);
      }
    }
    const walkthrough=el.closest(".example-walkthrough");
    const compact=el.closest("article.example")&&matchMedia("(min-width:320px) and (max-width:440px) and (max-height:740px)").matches;
    const action=walkthrough?.querySelector(".question-help>.text-link") ??
      (compact&&walkthrough?.querySelector(":scope > .supplement:not([open]) > summary"));
    const reduced=el.querySelector(".formula-reduced");
    if(action&&reduced&&rect(action).width&&rect(reduced).width){
      const p=rect(action),q=rect(reduced);
      if(p.height<43||q.height<43||Math.min(p.right,q.right)>Math.max(p.left,q.left)+1&&
         Math.min(p.bottom,q.bottom)>Math.max(p.top,q.top)+1)collisions.push(["secondary controls"]);
      for(const item of [action,reduced]){
        const {x,y,width,height}=rect(item);
        if(y>=above&&y+height<=B.top-2&&!item.contains(document.elementFromPoint(x+width/2,y+height/2)))
          collisions.push(["inactive action",item.className]);
      }
    }
    const marks=el.querySelectorAll("[data-extent]");
    for(const path of marks)for(const t of glyphs){
      const p=rect(path),r=rect(t);
      if(Math.min(r.right,p.right)>Math.max(r.left,p.left)&&Math.min(r.bottom,p.bottom)>Math.max(r.top,p.top))
        collisions.push(["extent",t.textContent]);
    }
    const heading=rect(el.closest(".question")?.querySelector(".question-body>h3")??el.closest(".example,.basic-passage").querySelector("p"));
    const allowance=compact&&reduced&&innerHeight<=650?12:16;
    const skipped=b.bottom-heading.top<=rect(btn.parentElement).top-above-allowance&&heading.top<above-1;
    return {skipped,wide:document.documentElement.scrollWidth-innerWidth,errors:document.querySelectorAll(".math-error,.katex-error").length,
      top:b.top-above,bottom:rect(btn.parentElement).top-b.bottom,
      control:painted&&B.bottom<=innerHeight+1&&B.top>=above,collisions};
  });
  assert.ok(info.wide<=1&&info.top>=-2&&info.bottom>=-2&&info.errors===0&&info.control,description+" "+JSON.stringify(info));
  assert.deepEqual(info.collisions,[],description);
  assert.ok(!info.skipped,description+" prompt fits above the controls but is scrolled away");
  return info;
}
async function sample(el){
  const attr=(item,key)=>Number(item.getAttribute(key));
  const pts=s=>[...el.querySelectorAll(s)];
  const trip=!!el.querySelector("[data-position]");
  const rows=[];
  const start=performance.now();
  for(;;){
    const f=attr(el,"data-sweep");
    if(el.querySelector("[data-area]")){
      const box=el.querySelector('rect[data-area="shrinking"]'),edge=el.querySelector("[data-edge]");
      if(box){
        const left=(attr(box,"x")-50)/266,width=attr(box,"width")/266;
        rows.push([f,left,left+width,(attr(edge,"x1")-50)/266]);
      }else{
        const ticks=pts("line").filter(l=>attr(l,"y1")===126&&attr(l,"y2")>126);
        if(!ticks.length||ticks.some(l=>attr(l,"y2")>132))throw Error("normal axis tick extends into the number labels");
        const zone=el.querySelector('rect[data-area="given"]');
        const second=el.querySelector('rect[data-area="add"],rect[data-area="remove"]');
        const lo=(attr(zone,"x")-180)/48;
        rows.push([f,lo,lo+attr(zone,"width")/48,attr(second,"width")/48,
          edge?(attr(edge,"x1")-180)/48:0,edge?attr(edge,"y2"):21]);
      }
    }else if(trip){
      const [[ox,oy],[x,y],[cx,cy],[cursor]]=pts("circle").map(c=>[attr(c,"cx"),attr(c,"cy")]);
      const measures=pts("line[data-measure]").map(l=>(attr(l,"x2")-attr(l,"x1"))/180);
      rows.push([f,(cx-ox)/(x-ox),(cy-oy)/(y-oy),(cursor-103)/180,...measures]);
    }else{
      const line=el.querySelector("[data-cut] line");
      const end=pts("polygon")[0].points,shape=pts("polygon")[1].points;
      const p=(l,i)=>l.getItem(i);
      const low=p(end,0),high=p(end,1),dest=p(end,3),width=dest.x-low.x,height=dest.y-low.y;
      const delta=(u,x,y)=>Math.hypot(u.x-x,u.y-y);
      const [x,y,u,v]=["x1","y1","x2","y2"].map(key=>attr(line,key));
      const dots=pts("[data-cut] circle");
      const at=i=>[attr(dots[i],"cx"),attr(dots[i],"cy")];
      rows.push([f,(x-low.x)/width,(y-low.y)/height,(u-high.x)/width,(v-high.y)/height,
        delta(p(shape,2),u,v),delta(p(shape,3),x,y),
        delta({x,y},...at(0)),delta({x:u,y:v},...at(1))]);
    }
    if(f>=1||performance.now()-start>7500)break;
    await new Promise(ok=>requestAnimationFrame(ok));
  }
  return rows;
}
// Derive the expected positions from the interval, independently of the SVG
// drawing code. The only truncated endpoint is the far right of a tail.
function expectedProbability(area,f){
  if(area.kind==="point"){
    const left=area.left/area.end;
    const right=left+(area.right-area.left)/area.end*Math.min(1,(1-f)*1.3);
    return [left,right,right];
  }
  const [far,edge]=area.kind==="tail"?[3.4,area.boundary]:
    area.kind==="middle"?[area.distance,-area.distance]:
    area.lo<0?[area.lo,area.hi]:[area.hi,area.lo];
  const at=edge*Math.max(0,Math.min(1,(f-.23)/.66));
  return [Math.min(0,far),Math.max(0,far),Math.abs(at),at,126-105*Math.exp(-(at**2)/2)];
}
const stopped=scene=>svg.evaluate((el,x)=>window.watchLinked(el,x),scene);
const photo=async tag=>page.screenshot({path:dir+"/"+tag+".png"});
const see=async (fraction,replaying=false)=>page.waitForFunction(([f,again,selector])=>{
  const data=document.querySelector(selector+" .moving-figure svg")?.dataset;
  const t=Number(data?.sweep??data?.time);
  return again?t<f:t>=f;
},[fraction,replaying,task]);
// Start from the complete, reduced drawing so that a slow page load cannot
// hide the beginning of a sweep. The checkbox invokes the app's own handler.
// Only the browser clock is stepped. The coordinates are read from the SVG.
async function timedPlayback(scene,id,action,timer){
  const stop=figure.getByRole("checkbox",{name:"動きを減らす"});
  assert.ok(await stop.isChecked(),id+" initial preference");
  assert.equal(await svg.getAttribute(timer),"1",id);
  await layout(action,id+" reduced");
  if(scene)assert.ok((await stopped(scene))[0][1]<.001,id);
  await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+3600)));
  try{
    await stop.evaluate(el=>el.click());
    for(let i=0;i<5;i++){
      await page.clock.runFor(48);
      if(Number(await svg.getAttribute(timer))===0)break;
    }
    assert.equal(await svg.getAttribute(timer),"0",id+" start");
    await svg.evaluate((element,scene)=>{
      window.measurement=null;
      // Fading a label can resize the nested grid and scroll the example
      // away from its heading. Endpoint checks miss a jump that reverses.
      const origin=element.getBoundingClientRect();
      let drift=0;
      function checkFrame(){
        const r=element.getBoundingClientRect();
        drift=Math.max(drift,Math.abs(r.left-origin.left),Math.abs(r.top-origin.top),
          Math.abs(r.width-origin.width),Math.abs(r.height-origin.height));
        if(!window.measurement)requestAnimationFrame(checkFrame);
      }
      if(element.closest(".example"))checkFrame();
      const watching=scene?window.watchLinked(element,scene):window.watchSweep(element);
      // WebKit's stack can omit the actual assertion and its time.
      watching.then(frames=>{window.measurement={frames,drift};},e=>{window.measurement={error:String(e)+" "+(e.stack||"")};});
    },scene??null);
    for(let i=0;i<105;i++){
      await page.clock.fastForward(100);
      const result=await page.evaluate(()=>window.measurement);
      if(!result)continue;
      if(result.error)throw Error(id+' '+result.error);
      assert.ok(result.drift<=1,id+" example frame moved "+result.drift+"px");
      return result.frames;
    }
    throw Error(id+" unfinished measurement");
  }finally{
    await page.clock.resume();
  }
}

let active;
try{
  if(timed){
    if(env.MATHCANVAS_RESUME==="1"){
      for(const line of (await readFile(ledger,"utf8")).trim().split("\n").filter(Boolean)){
        const r=JSON.parse(line);
        assert.ok(rows.length<cases.length,"More prior observations than targets");
        assert.deepEqual([r.base,r.engine,r.width,r.height,r.source,r.part,r.id],
          [base,engine,width,height,source,part,cases[rows.length]]);
        assert.ok(r.frames>=10&&r.span.length===r.frames&&r.span[0]===0&&r.span.at(-1)===1&&r.peak<.001,
          "Invalid prior observation "+r.id);
        rows.push(r);
      }
    }else await writeFile(ledger,"");
  }
  await context.addInitScript({content:`
    if (window.top===window && /^https?:$/.test(location.protocol)) {
      if (${timed})sessionStorage.setItem("mathcanvas:reduce-motion","1");
      window.watchLinked=(${sampleLinked.toString()});
      window.watchSweep=(${sample.toString()});
    }
  `});
  for(const id of cases.slice(rows.length)){
    active=id;
    if(!page||!timed){
      await newPage();
      if(timed)await page.clock.install();
    }else if(timed&&rows.length%24===0)await newPage();
    const area=areaFor(catalogue[id]);
    const scene=linked(catalogue[id]),timer=scene?"data-time":"data-sweep";
    const tag=scene?.kind==="tangent"?"tangent-"+(1+Math.sign(scene.task.p**2+scene.task.c-scene.task.q)):
      scene&&!["variation","confidence"].includes(scene.kind)?scene.kind+"-"+id:
      scene?.kind==="variation"?"variation-"+variation(scene.task.curve).kind+"-"+scene.task.goal:
      scene?"confidence-"+scene.task.from+"-"+scene.task.to:null;
    const trip=!!roundTrips[id],key=tag??(area?area.kind+(
      area.kind==="tail"?(area.boundary<0?"-add":"-subtract"):
      area.kind==="between"?(area.lo<0?"-left":"-right"):""
    ):trip?"trip":slices[id].variable);
    if(!timed){
      const q=catalogue[id];
      const root=basics?task:examples?"#"+q.anchor+":not([hidden]) .example":task;
      const at=q.steps.findIndex(s=>s.drawing);
      await page.addInitScript(follow,{
        selector:root+" .moving-figure svg["+timer+"]",
        step:q.comparison?at:-1,passage:basics?at:0,
        scene:scene??null,
      });
    }
    const action=await open(id);
    if(!timed)await page.waitForFunction(()=>!!window.motionCapture);
    const shot=!timed&&!rows.some(r=>r.kind===key);
    const intercept=scene?.kind==="variation"&&scene.task.goal==="graph-sketch"&&scene.task.curve[2]!==0;
    if(shot){
      await photo(key+"-first");
      for(const [name,f] of tag?.startsWith("variation-turns")?[["left",.253],["half",.47],["right",.67]]:trip?[["going",.21],["origin",.487],["return",.76]]:[["half",.48]]){
        await see(f);
        await photo(key+"-"+name);
      }
    }
    const frames=timed?await timedPlayback(scene,id,action,timer):await svg.evaluate(async el=>{
      const {node,result}=window.motionCapture;
      if(node!==el)throw Error("Measured a different diagram");
      const {frames,error}=await result;
      if(error)throw Error(error);
      return frames;
    });
    const span=frames.map(([t])=>Math.round(t*1000)/1000);
    assert.ok(frames[0][0]<.28&&frames.at(-1)[0]===1&&frames.length>=10,"short playback "+id+" "+span);
    assert.ok([.25,.5,.75].every(f=>frames.some(([at])=>Math.abs(at-f)<.125)),"incomplete playback "+id+" "+span);
    let peak=0,last=0;
    for(const [f,...values] of frames){
      assert.ok(f>=last&&f<=1,id);
      last=f;
      const t=2*f-1,t2=t*t;
      const expected=scene?[0]:area?expectedProbability(area,f):trip?[t2,t2,f,(t<=0?1-t2:1)/2,(1+Math.sign(t)*t2)/2]:[f,f,f,f,0,0,0,0];
      assert.equal(values.length,expected.length,id);
      for(const [i,x] of values.entries())peak=Math.max(peak,Math.abs(x-expected[i]));
    }
    assert.ok(peak<.001,id+" error "+peak);
    const info=await layout(action,id);
    if(shot)await photo(key+"-end");
    if(timed){
      assert.deepEqual(errors,[]);
      const row={id,base,source,part,engine,width,height,kind:scene?.kind??(area?"probability":trip?"trip":"slice"),
        frames:frames.length,span,peak,info};
      await appendFile(ledger,JSON.stringify(row)+"\n");
      rows.push(row);
      if(rows.length%10===0||rows.length===cases.length)console.log(rows.length,cases.length,id,span.length);
      continue;
    }
    if(intercept)await photo("intercept-"+id);
    const stop=figure.getByRole("checkbox",{name:"動きを減らす"});
    await stop.check();
    await see(1);
    await stop.uncheck();
    await see(.9,true);
    await stop.check();
    assert.equal(await svg.getAttribute(timer),"1");
    await layout(action,id+" manual");
    if(scene)assert.ok((await stopped(scene))[0][1]<.001,id+" stopped");
    await stop.uncheck();
    await page.emulateMedia({reducedMotion:"reduce"});
    const other=await open(id);
    assert.equal(await svg.getAttribute(timer),"1");
    assert.equal(await stop.count(),0);
    await layout(other,id+" system");
    if(scene)assert.ok((await stopped(scene))[0][1]<.001,id+" system");
    if(shot)await photo(key+"-still");
    await page.emulateMedia({reducedMotion:"no-preference"});
    rows.push({id,kind:key,frames:frames.length,range:[span[0],span.at(-1)],peak,info});
    console.log(id,frames.length,peak);
  }
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({engine,width,height,checked:rows.length,frames:rows.reduce((n,r)=>n+r.frames,0),maxError:Math.max(...rows.map(r=>r.peak))}));
}catch(error){
  console.error("Failed at",active);
  await page?.screenshot({path:dir+"/failed.png",timeout:5000}).catch(()=>{});
  throw error;
}finally{
  await writeFile(dir+"/playback.json",JSON.stringify({rows:timed?rows.map(({span,...summary})=>({...summary,range:[span[0],span.at(-1)]})):rows,errors}));
  await browser.close();
}
