// Check the actual moving cut, its projection onto the axis, and the
// upper sums read back from the edges of the prisms in the displayed SVG.
import assert from "node:assert/strict";
import {mkdir, writeFile} from "node:fs/promises";
import {createRequire} from "node:module";

const env=process.env;
const pw=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const suffix=env.MATHCANVAS_STATIC==="1"?".html":"";
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/square-sections-"+engine;
const sizes=env.MATHCANVAS_DIMENSIONS??(engine==="webkit"?"320x568,390x664,390x844":"1200x850");
await mkdir(dir,{recursive:true});
const browser=await pw[engine].launch({executablePath:env.MATHCANVAS_BROWSER});
const results=[];
const near=(a,b)=>assert.ok(Math.abs(a-b)<0.001,JSON.stringify({a,b}));

function measure(panel){
  const svg=panel.querySelector("svg.square-sections");
  const box=e=>e.getBoundingClientRect();
  const plate=svg.querySelector("polygon.square-section-plane");
  const marker=svg.querySelector("line[stroke-dasharray]");
  const edge=plate?.points;
  const prisms=[...svg.querySelectorAll(".section-prism")].map(prism=>{
    const [wall,,face]=[...prism.querySelectorAll("polygon")].map(el=>el.points);
    // The x-axis from 0 to 1 projects to 183 units. At x=1 the
    // upright edge of the square spans 85 and its depth projects to 44.
    const right=((face[0].x+face[3].x)/2-44)/183;
    const width=(wall[2].x-wall[1].x)/183;
    const height=(face[0].y-face[1].y)/85;
    const depth=(face[2].x-face[1].x)/44;
    return {right,width,height,depth,highlight:prism.getAttribute("stroke")==="#905411"};
  });
  const outline=svg.querySelector(".square-section-rim");
  const rim=outline?[...outline.points].map(p=>[p.x,p.y]):[];
  const above=outline&&[...svg.querySelectorAll(".section-prism")].every(el=>
    el.compareDocumentPosition(outline)&Node.DOCUMENT_POSITION_FOLLOWING);
  const point=svg.querySelector("circle");
  const cut=plate?{
    x:((edge[0].x+edge[3].x)/2-44)/183,
    side:(edge[0].y-edge[1].y)/85,
    depth:(edge[2].x-edge[1].x)/44,
    gap:Math.hypot(marker.x1.baseVal.value-(edge[0].x+edge[3].x)/2,
      marker.y1.baseVal.value-(edge[0].y+edge[3].y)/2),
    foot:Math.hypot(point.cx.baseVal.value-marker.x1.baseVal.value,
      point.cy.baseVal.value-154,marker.x2.baseVal.value-marker.x1.baseVal.value,
      marker.y2.baseVal.value-154),
  }:null;
  const controls=box(panel.querySelector(".learning-step-controls"));
  const line=panel.querySelector(".formula-correspondence-lines");
  const crop=line?line.scrollWidth-line.clientWidth:0;
  const content=box(panel.querySelector("[data-step-content]"));
  const labels=[...svg.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex);
  const words=Array.from(panel.querySelectorAll(".formula-correspondence-readout>p [data-tex]"),e=>e.dataset.tex);
  const rule=panel.querySelector(".formula-correspondence-lines [data-tex]")?.dataset.tex;
  const over=Array.from(svg.querySelectorAll("foreignObject"),part=>{
    const frame=box(part),ink=box(part.querySelector(".katex"));
    if(!ink.width)throw new Error('Missing math label');
    return Math.max(frame.left-ink.left,ink.right-frame.right);
  });
  return {stage:Number(panel.dataset.stage),cut,prisms,rim,above,labels,words,rule,top:content.top-box(document.querySelector(".topbar")).bottom,
    bottom:controls.top-content.bottom,wide:document.documentElement.scrollWidth-innerWidth,
    over:Math.max(...over,crop,0),bad:!!panel.querySelector(".katex-error,.math-error")};
}

async function check(size){
  const [width,height]=size.split("x").map(Number);
  const page=await browser.newPage({...(engine==="webkit"&&width<=430?pw.devices["iPhone 13"]:{}),
    viewport:{width,height},deviceScaleFactor:1,reducedMotion:"no-preference",locale:"ja-JP"});
  page.setDefaultTimeout(60000);
  const errors=[];
  page.on("pageerror",e=>errors.push(String(e)));
  const panel=page.locator('[data-formula-lesson="m3-cross-section-volume"]:visible');
  const click=selector=>panel.evaluate((p,s)=>p.querySelector(s).click(),selector);
  const shot=tag=>page.screenshot({path:dir+"/"+size+"-"+tag+".png"});
  const advance=()=>click(".step-next");
  const back=()=>click(".step-previous");
  let n=0,cutFrames=0,extrusionFrames=0;
  const volumes=[];
  async function sample(ms=90){
    await page.clock.fastForward(ms);
    const r=await panel.evaluate(measure);
    assert.ok(!r.bad&&r.wide<=1&&r.over<=1,JSON.stringify(r));
    if(r.cut){
      near(r.cut.x,r.cut.side);near(r.cut.x,r.cut.depth);
      near(r.cut.gap,0);near(r.cut.foot,0);
      assert.ok(r.cut.x>=0.4999&&r.cut.x<=0.7501);
      if(r.cut.x>0.501&&r.cut.x<0.749)cutFrames++;
    }
    for(const b of r.prisms)near(b.height,b.depth);
    if(r.prisms.length){
      // The upper and lower edges of the original pyramid stay visible.
      assert.ok(r.above);
      assert.deepEqual(r.rim,[[205,142.5],[44,81],[205,57.5]]);
    }
    if(r.prisms.length===1){
      const b=r.prisms[0];
      assert.ok(b.highlight);
      near(b.right,r.cut.x);near(b.height,r.cut.x);
      assert.ok(b.width>0&&b.width<0.2501);
      if(b.width<0.249)extrusionFrames++;
    }
    if(r.prisms.length>=4){
      const count=r.prisms.length;
      assert.ok(count===4||count===16);
      let volume=0;
      for(const [i,b] of r.prisms.entries()){
        near(b.right,(i+1)/count);near(b.width,1/count);
        assert.equal(b.highlight,b.right>0.5&&b.right<=0.75);
        assert.ok(b.height>=b.right-0.0001);
        volume+=b.width*b.height*b.depth;
      }
      volumes.push(volume);
    }
    n++;
    return r;
  }
  async function settled(k,tag,expectedX){
    await page.clock.runFor(105);
    const r=await sample();
    assert.equal(r.stage,k);
    assert.ok(r.top>=-2&&r.bottom>=-2,JSON.stringify(r));
    assert.ok(r.labels.includes("\\dfrac12")&&r.labels.includes("\\dfrac34"));
    if(k>=2)assert.ok(r.words.includes("\\Delta x"),r.words.join(","));
    if(k<3){
      near(r.cut.x,expectedX);
      assert.equal(r.labels.filter(tex=>tex==="x").length,2);
      assert.equal(r.prisms.length,k===2?1:0);
      if(k===2){near(r.prisms[0].width,1/4);assert.ok(r.labels.includes("\\Delta x"))}
    }else{
      assert.ok(r.words.includes("x_k"));
      for(const term of ["\\sum","x_k^2","\\Delta x","\\int_0^1","\\dfrac13"])assert.ok(r.rule.includes(term),r.rule);
      assert.equal(r.prisms.length,16);
      for(const b of r.prisms)near(b.height,b.right);
      near(volumes.at(-1),187/512);
    }
    await shot(tag);
  }
  try{
    await page.clock.install();
    await page.goto(base+"/learn/m3-cross-section-volume"+suffix+"#basics",{waitUntil:"networkidle"});
    await panel.waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+3000)));
    await settled(0,"start",0.5);
    await advance();
    for(let i=0;i<6;i++)await sample();
    await shot("move");
    await back();
    for(let i=0;i<14;i++)await sample();
    await settled(0,"back",0.5);
    await advance();
    for(let i=0;i<14;i++)await sample();
    await settled(1,"cut",0.75);
    await advance();
    for(let i=0;i<6;i++)await sample();
    await shot("growing");
    for(let i=0;i<9;i++)await sample();
    await settled(2,"width",0.75);
    assert.ok(cutFrames>3&&extrusionFrames>2);
    await advance();
    for(let i=0;i<20;i++){
      await sample();
      if(i===0)await shot("four");
      if(i===9)await shot("split");
    }
    await settled(3,"sixteen");
    near(volumes[0],15/32);
    assert.ok(volumes.every((v,i)=>i===0||v<=volumes[i-1]+0.0001));
    assert.ok(new Set(volumes.map(t=>t.toFixed(4))).size>=6);
    await back();
    await settled(2,"undo",0.75);
    await click('.formula-reduced input');
    await back();
    await settled(1,"reduced-cut",0.75);
    await back();
    await settled(0,"reduced-start",0.5);
    for(let k=1;k<=3;k++){await advance();await settled(k,"reduced-"+k,0.75)}
    assert.deepEqual(errors,[]);
    results.push({size,frames:n,cutFrames,extrusionFrames,volumes});
  }finally{await page.close()}
}
try{
  for(const size of sizes.split(","))await check(size);
  await writeFile(dir+"/sections.json",JSON.stringify({engine,base,results},null,2));
  for(const r of results)console.log(engine,r.size,r.frames,"checks",r.cutFrames,"moving",r.extrusionFrames,"extruding");
}finally{await browser.close()}
