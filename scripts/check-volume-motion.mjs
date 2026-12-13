// The geometry tests prove disjointness at sampled positions in 3-D. This
// check visits the real lesson controls and verifies the projected faces.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";

const {cubeVolumes,visibleSides,corners}=await loadContent("../lib/cube-volumes");
const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const output=env.MATHCANVAS_SCREENSHOTS??`outputs/volume-${engine}-${width}`;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
await mkdir(output,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const page=await browser.newPage({
  ...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
  viewport:{width,height},deviceScaleFactor:1,locale:"ja-JP",
});
const failures=[],results=[];
page.setDefaultTimeout(12000);
page.on("pageerror",e=>failures.push(String(e)));
const root=page.locator("#math-operation .lesson-operation");
const next=root.locator(".step-next");
const prev=root.locator(".step-previous");

function surfaceCheck(el){
  const b=n=>n.getBoundingClientRect(),panel=el.querySelector(".operation-drawing"),svg=el.querySelector("svg");
  const boxes=[...svg.querySelectorAll("[data-tex]")].map(node=>{
    const html=node.querySelector(".katex-html");
    const text=b(html).width?html:node.querySelector(".katex-mathml semantics>:first-child");
    return {bounds:b(text),tex:node.dataset.tex};
  });
  const problems=[];
  for(const {bounds:r,tex} of boxes){
    const frame=b(svg);
    if(r.width<=0||r.x<frame.x||r.right>frame.right||r.y<frame.y||r.bottom>frame.bottom)problems.push("clipped "+tex);
    for(const other of boxes){
      const a=other.bounds;
      if(a!==r&&Math.max(a.x,r.x)<Math.min(a.right,r.right)-1&&Math.max(a.y,r.y)<Math.min(a.bottom,r.bottom)-1)
        problems.push(tex+" touches "+other.tex);
    }
    const inverse=svg.getScreenCTM().inverse();
    const faces=[...svg.querySelectorAll("polygon")];
    for(let y=r.top;y<=r.bottom;y+=1)for(let x=r.left;x<=r.right;x+=1){
      const p=new DOMPoint(x,y).matrixTransform(inverse);
      if(faces.some(f=>f.isPointInFill(p))){
        problems.push(tex+" on a piece");
        y=r.bottom+1;
        break;
      }
    }
  }
  const control=b(el.querySelector(".step-next"));
  const top=b(document.querySelector(".topbar")).bottom;
  const bottom=b(el.querySelector(".learning-step-controls")).top;
  if(b(panel).bottom>bottom+1||b(el.querySelector(".operation-captions")).top<top-1)problems.push("cropped proof");
  if(control.bottom>innerHeight+1||document.documentElement.scrollWidth>innerWidth+1)problems.push("viewport");
  if(document.querySelector(".katex-error,.math-error"))problems.push("typesetting");
  if(!boxes.length)problems.push("missing labels");
  return {problems,labels:boxes.map(b=>b.tex),x:control.x,y:control.y};
}

function record(el,end){
  const panel=el.querySelector(".operation-drawing");
  window.volumeFrames=[];
  function sample(){
    const t=Number(panel.dataset.position);
    window.volumeFrames.push({
      t,solids:[...panel.querySelectorAll("[data-solid]")].map(g=>({
        key:g.dataset.solid,opacity:Number(g.getAttribute("opacity")),
        faces:[...g.querySelectorAll("polygon")].map(p=>p.getAttribute("points")),
      })),
    });
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const k of [.25,.5,.75])assert.ok(frames.some(({t})=>Math.abs(t-from-k*(to-from))<.15),"undersampled transition");
  for(const {t,solids} of frames){
    const {pieces,project}=cubeVolumes(kind,t);
    assert.equal(solids.length,pieces.length);
    for(const [i,p] of pieces.entries()){
      const data=solids[i];
      assert.equal(data.key,p.key);
      assert.ok(Math.abs(data.opacity-p.opacity)<.0001);
      const vertices=corners(p).map(project);
      const sides=visibleSides(p);
      assert.equal(data.faces.length,sides.length);
      for(const [j,face] of data.faces.entries()){
        const a=face.split(/[ ,]/).map(Number);
        const b=sides[j].ids.flatMap(k=>vertices[k]);
        assert.equal(a.length,b.length);
        assert.ok(a.every((v,k)=>Math.abs(v-b[k])<.001),p.key+" at "+t);
      }
    }
  }
}

try{
  for(const [slug,kind,last] of [["cubic-expansion","expand",1],["cubic-factorization","factor",3]]){
    for(const reducedMotion of ["no-preference","reduce"]){
      await page.emulateMedia({reducedMotion});
      await page.goto(base+"/learn/"+slug+(env.MATHCANVAS_STATIC==="1"?".html":"")+"#math-operation",{waitUntil:"domcontentloaded"});
      await next.waitFor();
      const frame=async()=>page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      await frame();
      const slot=await next.boundingBox();
      let prevStage=0;
      for(const stage of Array.from({length:2*last+1},(_,i)=>last-Math.abs(last-i))){
        const tag=`${slug}-${stage}-${reducedMotion}`;
        const play=stage!==prevStage&&reducedMotion==="no-preference";
        if(play)await root.evaluate(record,stage);
        if(stage!==prevStage)await (stage>prevStage?next:prev).click();
        if(play&&stage>prevStage){
          await page.waitForFunction(end=>Number(document.querySelector(".operation-drawing").dataset.position)>=end-.52,stage);
          await page.screenshot({path:output+"/"+tag+"-mid.png"});
        }
        await root.locator(`.operation-drawing[data-position="${stage}"]`).waitFor();
        await frame();
        let count=0;
        if(play){
          const frames=await page.evaluate(()=>window.volumeFrames);
          checkFrames(frames,kind,prevStage,stage);
          count=frames.length;
        }
        const result=await root.evaluate(surfaceCheck);
        if(stage>=prevStage)await page.screenshot({path:output+"/"+tag+".png"});
        if(result.problems.length)failures.push([tag,result.problems]);
        assert.ok(Math.abs(slot.x-result.x)<2&&Math.abs(slot.y-result.y)<2,tag);
        results.push({slug,stage,reducedMotion,count,...result});
        prevStage=stage;
      }
    }
  }
  assert.deepEqual(failures,[]);
  console.log({engine,width,height,states:results.length,samples:results.reduce((n,r)=>n+r.count,0)});
}finally{
  await writeFile(output+"/volumes.json",JSON.stringify({results,failures}));
  await browser.close();
}
