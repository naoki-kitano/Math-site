import assert from "node:assert/strict";
import {createRequire} from "node:module";

const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??"chromium";
const executablePath=process.env.MATHCANVAS_BROWSER??(engine==="chromium"?"/usr/bin/chromium":undefined);
const browser=await require("playwright")[engine].launch({executablePath,headless:true});
const base=process.env.MATHCANVAS_CHECK_URL??"http://localhost:3000";
const route=base+"/learn/logarithm-base-change"+(process.env.MATHCANVAS_STATIC==="1"?".html":"");
const report=[];

// Check the painted ink, not just the browser's reported glyph boxes. WebKit may
// lay an SVG foreignObject out correctly and still paint its HTML elsewhere.
async function checkInk(scene,stage,flying) {
  const screenshot=await scene.screenshot({scale:"css"});
  const metrics=await scene.evaluate(async(root,png)=>{
    const image=new Image();image.src="data:image/png;base64,"+png;await image.decode();
    const canvas=document.createElement("canvas");canvas.width=image.width;canvas.height=image.height;
    const ctx=canvas.getContext("2d");ctx.drawImage(image,0,0);
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    const origin=root.getBoundingClientRect();
    const rect=element=>{
      const b=element.getBoundingClientRect();
      return {x:b.left-origin.left,y:b.top-origin.top,w:b.width,h:b.height,cx:(b.left+b.right)/2-origin.left,cy:(b.top+b.bottom)/2-origin.top};
    };
    const visible=el=>{
      for(let parent=el;parent&&parent!==root;parent=parent.parentElement){
        const style=getComputedStyle(parent);
        if(style.display==="none"||style.visibility==="hidden"||Number(style.opacity)===0)return false;
      }
      return el.getBoundingClientRect().width>0;
    };
    const bounds={};
    for(const [letter,ink] of Object.entries({a:[147,97,20],b:[23,108,130],c:[118,82,157]})){
      const glyphs=[...root.querySelectorAll(".katex-html .mathnormal")]
        .filter(el=>el.textContent===letter&&visible(el)&&getComputedStyle(el).color!=="rgba(0, 0, 0, 0)").map(rect).sort((a,b)=>a.x-b.x||a.y-b.y);
      const painted=glyphs.map(()=>0);
      let outside=0;
      for(let i=0;i<pixels.length;i+=4){
        if(!ink.every((value,c)=>Math.abs(pixels[i+c]-value)<28))continue;
        const x=i/4%canvas.width,y=Math.floor(i/4/canvas.width);
        // The screenshot clip is rounded to whole pixels and may include the neighboring border.
        if(x<2||y<2||x>=canvas.width-2||y>=canvas.height-2)continue;
        const slot=glyphs.findIndex(g=>x>=g.x-2&&x<=g.x+g.w+2&&y>=g.y-2&&y<=g.y+g.h+2);
        if(slot===-1)outside++;else painted[slot]++;
      }
      bounds[letter]={glyphs,painted,outside};
    }
    const barNode=root.querySelector(".base-change-target .frac-line");
    const bar=barNode&&visible(barNode)?rect(barNode):null;
    let lineInk=0;
    if(bar){
      for(let y=Math.max(0,Math.floor(bar.y)-2);y<Math.min(canvas.height,Math.ceil(bar.y+bar.h)+2);y++){
        let dark=0;
        for(let x=Math.ceil(bar.x);x<Math.floor(bar.x+bar.w);x++){
          const i=4*(y*canvas.width+x);if(Math.max(pixels[i],pixels[i+1],pixels[i+2])<185)dark++;
        }
        lineInk=Math.max(lineInk,dark);
      }
    }
    const equals=root.querySelector(".base-change-equals");
    const viewport=document.documentElement.clientWidth;
    const formulaBoxes=[...root.querySelectorAll(".katex-html")].filter(visible).map(rect);
    const fits=origin.left>=-1&&origin.right<=viewport+1&&document.documentElement.scrollWidth<=viewport+1&&
      formulaBoxes.every(box=>box.x>=-1&&box.x+box.w<=origin.width+1);
    return {left:origin.left,top:origin.top,bounds,bar,lineInk,equals:equals&&visible(equals)?rect(equals):null,fits};
  },screenshot.toString("base64"));

  const {bounds,bar,lineInk,equals}=metrics;
  assert.ok(metrics.fits,`stage ${stage}: the formula fits inside the scene and viewport`);
  for(const [symbol,count] of [["a",stage>=2?2:1],["b",stage>=1?2:1],["c",stage===3?2:0]]){
    const {glyphs,painted,outside}=bounds[symbol];
    assert.equal(glyphs.length,symbol===flying?2:count,`stage ${stage}: visible ${symbol} slots`);
    assert.ok(painted.every(n=>n>=2),`stage ${stage}: missing ${symbol} ink in its position`);
    assert.equal(outside,0,`stage ${stage}: ${symbol} ink painted outside its positions`);
  }
  if(flying)return;
  const [baseA,denominatorA]=bounds.a.glyphs,[argumentB,numeratorB]=bounds.b.glyphs;
  assert.ok(baseA.cx<argumentB.cx&&baseA.cy>argumentB.cy&&baseA.h<argumentB.h,"left subscript and argument");
  assert.equal(!!bar,stage>=1,"visible fraction bar");
  assert.equal(!!equals,stage===3,"the completed equality");
  if(bar){
    assert.ok(lineInk>bar.w*.75,"painted fraction bar");
    assert.ok(numeratorB.x>bar.x&&numeratorB.cx<bar.x+bar.w&&numeratorB.cy<bar.y,"b is in the numerator");
    assert.ok(argumentB.cx<bar.x,"source stays left of the fraction");
  }
  if(denominatorA)assert.ok(denominatorA.x>bar.x&&denominatorA.cx<bar.x+bar.w&&denominatorA.cy>bar.y,"a is in the denominator");
  if(equals)assert.ok(argumentB.cx<equals.cx&&equals.cx<bar.x&&Math.abs(equals.cy-bar.cy)<argumentB.h*.5,"equals aligns to the fraction axis");
  if(stage===3){
    const ordered=bounds.c.glyphs.toSorted((a,b)=>a.y-b.y);
    for(const [c,argument] of [[ordered[0],numeratorB],[ordered[1],denominatorA]]){
      assert.ok(c.cx<argument.cx&&c.cy>argument.cy&&c.h<argument.h,"c is a subscript of its logarithm");
    }
  }
  return metrics;
}

async function checkFlight(scene,symbol,forward,reduction) {
  const trace=await scene.evaluate((root,letter)=>{
    const copy=root.querySelector(`.base-change-flight[data-symbol="${letter}"]`);
    const animation=copy.getAnimations()[0];
    if(!animation)return null;
    animation.pause();
    const glyph=part=>[...part.querySelectorAll(".katex-html .mathnormal")].find(node=>node.textContent===letter);
    const center=el=>{
      const r=el.getBoundingClientRect();
      return [r.x+r.width/2,r.y+r.height/2,r.height];
    };
    const duration=Number(animation.effect.getComputedTiming().duration);
    const point=fraction=>{animation.currentTime=duration*fraction;return center(glyph(copy));};
    const start=point(0),end=point(.9999),middle=point(.5);
    const target=root.querySelector(".base-change-target");
    const logs=[...target.querySelectorAll(".katex-html .mop")].filter(el=>el.textContent==="log")
      .sort((top,bottom)=>center(top)[1]-center(bottom)[1]);
    const receivingLog=letter==="b"?logs[0]:logs.at(-1);
    return {start,end,middle,source:center(glyph(root.querySelector(".base-change-source"))),target:center(glyph(target)),
      receivingLogHidden:!!receivingLog&&!receivingLog.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})};
  },symbol);
  if(reduction!=="none"){assert.equal(trace,null,"reduced motion has no flight");return;}
  assert.ok(trace,"expected a moving symbol");
  if(forward)assert.ok(trace.receivingLogHidden,"the receiving logarithm waits for its argument to arrive");
  const from=forward?trace.source:trace.target,to=forward?trace.target:trace.source;
  const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  assert.ok(distance(trace.start,from)<2&&distance(trace.end,to)<2,"flight meets the typeset slots in both directions");
  assert.ok(Math.abs(trace.start[2]-from[2])<2&&Math.abs(trace.end[2]-to[2])<2,"symbol scales to fit its slot");
  for(const point of [from,to])assert.ok(distance(trace.middle,point)>.15*distance(from,to),"actual intermediate position");
  await checkInk(scene,Number(await scene.getAttribute("data-stage")),symbol);
  await scene.evaluate(el=>el.getAnimations({subtree:true}).forEach(a=>a.finish()));
}

const waitForRest=scene=>scene.evaluate(async el=>{
  await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
  await Promise.all(el.getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{})));
});
try{
  for(const [width,height,reduction] of [[320,568,"none"],[390,844,"none"],[1100,850,"none"],[390,844,"system"],[320,568,"manual"]]){
    const page=await browser.newPage({viewport:{width,height},reducedMotion:reduction==="system"?"reduce":"no-preference"});
    // Both the initial HTML and the interactive component draw stage 0.
    // Hold the drawing script to check the first separately. Network idle
    // cannot tell us which of the two is about to be replaced.
    const gate=Promise.withResolvers();
    const isStatic=process.env.MATHCANVAS_STATIC==="1";
    if(isStatic)await page.route(/\/BaseChangeDiagram-[\w-]+\.js(?:\?|$)/,async request=>{
      await gate.promise;
      await request.continue();
    });
    const panel=page.locator('[data-formula-lesson="logarithm-base-change"]'),scene=panel.locator(".base-change-scene");
    let initial;
    try{
      await page.goto(route,{waitUntil:"domcontentloaded"});
      if(isStatic){
        await page.locator("main:not([data-resolving-lesson]) #basics [data-first-picture] .base-change-scene").waitFor();
        assert.ok(await panel.locator(".step-next").isDisabled());
        await page.evaluate(()=>document.fonts.ready);
        initial=await checkInk(scene,0);
      }
    }finally{gate.resolve();}
    await panel.locator(".step-next:enabled").waitFor();
    assert.equal(await panel.locator("[data-first-picture],[data-picture-failure]").count(),0);
    await scene.waitFor();await page.evaluate(()=>document.fonts.ready);
    if(reduction==="manual")await panel.getByLabel("動きを減らす").check();
    for(const stage of [0,1,2,3,2,1,0]){
      const old=Number(await panel.getAttribute("data-stage"));
      if(old!==stage)await panel.getByRole("button",{name:stage>old?"次へ":"前へ",exact:true}).click();
      if(old!==stage&&Math.max(old,stage)<3)await checkFlight(scene,Math.max(old,stage)===1?"b":"a",stage>old,reduction);
      assert.equal(await panel.getAttribute("data-stage"),String(stage));
      await waitForRest(scene);
      const ink=await checkInk(scene,stage);
      if(initial){
        for(const letter of ["a","b"]){
          const from=initial.bounds[letter].glyphs[0],to=ink.bounds[letter].glyphs[0];
          const dx=initial.left+from.cx-ink.left-to.cx,dy=initial.top+from.cy-ink.top-to.cy;
          assert.ok(Math.hypot(dx,dy)<=1&&Math.abs(from.h-to.h)<=1,
            letter+" moved while loading at width "+width+": "+[dx,dy]);
        }
        initial=undefined;
      }
    }
    if(width===390&&reduction==="none"){
      await panel.getByRole("button",{name:"次へ",exact:true}).click();
      await page.setViewportSize({width:320,height:568});
      await waitForRest(scene);await checkInk(scene,1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"no overflow after resizing mid-flight");
      await panel.getByRole("button",{name:"次へ",exact:true}).click();
      await panel.getByRole("button",{name:"前へ",exact:true}).click();
      await waitForRest(scene);await checkInk(scene,1);
    }
    report.push({width,reduction,stages:7});
    await page.close();
  }
  console.log(JSON.stringify(report));
}finally{await browser.close();}
