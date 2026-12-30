// Watch the actual movement from #basics, then go back and repeat with
// motion reduced. The same mathematical endpoints must remain available.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";
import {sampleLinked} from "./linked-picture-probes.mjs";
import {installPictureWait} from "./picture-ready.mjs";

const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const out=env.MATHCANVAS_SCREENSHOTS;
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const {cevaExample,menelausExample}=await loadContent("../lib/triangle-ratios");
const {sineHeight}=await loadContent("../lib/sine-height");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const page=await browser.newPage({
  ...(engine==="webkit"&&width<700?devices["iPhone 13"]:{}),
  locale:"ja-JP",viewport:{width,height},deviceScaleFactor:1,reducedMotion:"no-preference",
});
const errors=[];
page.setDefaultTimeout(20000);
page.on("pageerror",e=>errors.push(String(e)));
await page.addInitScript(installPictureWait);
if(out)await mkdir(out,{recursive:true});

async function sine(svg,{y,left,right}){
  const start=performance.now(),rows=[];
  const radius=svg.querySelector("path").getBBox().width/2;
  const attr=(line,name)=>Number(line.getAttribute(name));
  for(;;){
    const [xAxis,yAxis,l,a,r,b]=svg.querySelectorAll("line");
    const X=(line,i)=>(attr(line,"x"+i)-attr(yAxis,"x1"))/radius;
    const Y=(line,i)=>(attr(xAxis,"y1")-attr(line,"y"+i))/radius;
    const near=(v,w)=>Math.abs(v-w)<.0001;
    for(const side of [l,r]){
      if(!near(X(side,1),0)||!near(Y(side,1),y)||!near(Y(side,2),y))throw Error("wrong height");
    }
    const x=X(r,2),foot=Y(a,2);
    if(!near(X(l,2),-x)||!near(Y(b,2),foot))throw Error("lost symmetry");
    for(const [sign,line] of [[-1,a],[1,b]]){
      if(!near(X(line,1),sign*x)||!near(X(line,2),sign*x)||!near(Y(line,1),y))throw Error("projection detached");
    }
    if(foot<y-.0001&&(!near(x,right)||!near(-x,left)))throw Error("left the circle early");
    const t=(x/right+1-foot/y)/2;
    if(rows.length&&t<rows.at(-1)[0]-.0001)throw Error("reversed projection");
    if(!rows.length||t!==rows.at(-1)[0])rows.push([t,0]);
    if(near(t,1))return rows;
    if(performance.now()-start>9500)throw Error("projection did not finish");
    await new Promise(requestAnimationFrame);
  }
}

function markers(svg){
  const origin=svg.closest(".formula-correspondence").getBoundingClientRect();
  const dots=[...svg.querySelectorAll("circle[data-corner]")];
  return Object.fromEntries(dots.map(node=>{
    const {x,y}=new DOMPoint(node.cx.baseVal.value,node.cy.baseVal.value).matrixTransform(node.getScreenCTM());
    return [node.dataset.corner,[x-origin.left,y-origin.top]];
  }));
}
function same(a,b){
  for(const key of Object.keys(a)){
    assert.ok(Math.abs(a[key][0]-b[key][0])<=1&&Math.abs(a[key][1]-b[key][1])<=1,"point moved "+key);
  }
}

let first;
try{
  for(const [slug,task] of [["ma-ceva",cevaExample],["ma-menelaus",menelausExample],["m1-trig-relations",null]]){
    await page.goto(base+"/learn/"+slug+(env.MATHCANVAS_STATIC==="1"?".html":"")+"#basics",{waitUntil:"domcontentloaded"});
    const root=page.locator(`[data-formula-lesson="${slug}"]:visible`);
    await root.waitFor();
    await page.waitForFunction(()=>{
      const el=document.querySelector(".task-pane:not([hidden]) [data-formula-lesson]");
      return el&&Object.keys(el).some(k=>k.startsWith("__reactProps$"));
    });
    await page.evaluate(async()=>{
      await window.waitForVisiblePictures();
      await document.fonts.ready;
    });
    const diagram=root.locator(".structure-diagram svg[role=img]:visible");
    const advance=async pos=>{
      await root.locator(".step-next").click();
      await page.locator(`[data-formula-lesson="${slug}"][data-stage="${pos}"]:visible`).waitFor();
    };
    const index=task?1:2;
    if(!task)await advance(1);
    const old=await diagram.evaluate(markers);
    if(task){
      assert.deepEqual(Object.keys(old).sort(),[..."ABCDEF"]);
      if(first)same(Object.fromEntries([..."ABCDE"].map(k=>[k,first[k]])),old);
      first=old;
    }
    await advance(index);
    const rows=task?await diagram.evaluate(sampleLinked,{kind:"cevian",task:{...task,intro:true}}):
      await diagram.evaluate(sine,sineHeight);
    assert.ok(rows.length>=10&&rows[0][0]<.25&&Math.abs(rows.at(-1)[0]-1)<.0001,slug+" short motion");
    assert.ok(rows.every(([,error])=>error<.001),slug+" ratios");
    const read=()=>diagram.evaluate(el=>[...el.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex));
    const labels=await read();
    if(task)same(old,await diagram.evaluate(markers));
    else for(const v of ["P","Q",sineHeight.sine,sineHeight.magnitude,"-"+sineHeight.magnitude])
      assert.ok(labels.includes(v.replace("\\frac","\\dfrac")),v);
    if(out)await page.screenshot({path:out+"/"+slug+"-end.png"});
    await root.locator(".formula-reduced input").check();
    await root.locator(".step-previous").click();
    await advance(index);
    assert.deepEqual(await read(),labels);
    if(task)same(old,await diagram.evaluate(markers));
    await advance(index+1);
    if(!task){
      assert.ok((await read()).includes("P")&&!(await read()).includes("Q"));
    }
    await root.locator(".step-previous").click();
    await root.locator(".formula-reduced input").uncheck();
    assert.deepEqual(errors,[]);
    console.log(engine,width,slug,rows.length,"positions");
  }
}finally{
  await browser.close();
}
