// Visit the real primary control in both directions, including reduced motion.
// Each operation supplies its own mathematical checks for the moving frames.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";

function surfaceCheck(el,{topSelector,panelSelector,labelsOutside}){
  const b=n=>n.getBoundingClientRect(),panel=el.querySelector(panelSelector),svg=el.querySelector(".operation-drawing svg, .structure-diagram svg");
  const boxes=[...svg.querySelectorAll("[data-tex]")].map(node=>{
    const html=node.querySelector(".katex-html");
    const text=b(html).width?html:node.querySelector(".katex-mathml semantics>:first-child");
    return {bounds:b(text),tex:node.dataset.tex};
  });
  const problems=[];
  // An aligned derivation must start below its introduction at every width.
  const caption=el.querySelector(".operation-captions p[aria-hidden='false']");
  for(const formula of caption?.querySelectorAll(":scope > .formula")??[]){
    if(!formula.dataset.tex?.startsWith("\\begin{aligned}"))continue;
    const intro=formula.previousElementSibling;
    if(intro?.textContent.trim()&&b(formula).top<b(intro).bottom-1)
      problems.push("calculation beside the end of the sentence");
  }
  for(const {bounds:r,tex} of boxes){
    const frame=b(svg);
    if(r.width<=0||r.x<frame.x||r.right>frame.right||r.y<frame.y||r.bottom>frame.bottom)problems.push("clipped "+tex);
    for(const other of boxes){
      const a=other.bounds;
      if(a!==r&&Math.max(a.x,r.x)<Math.min(a.right,r.right)-1&&Math.max(a.y,r.y)<Math.min(a.bottom,r.bottom)-1)
        problems.push(tex+" touches "+other.tex);
    }
    const inverse=svg.getScreenCTM().inverse();
    const faces=labelsOutside?[...svg.querySelectorAll("polygon")]:[];
    for(let y=r.top;faces.length&&y<=r.bottom;y+=1)for(let x=r.left;x<=r.right;x+=1){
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
  if(b(panel).bottom>bottom+1||b(el.querySelector(topSelector)).top<top-1)problems.push("cropped operation");
  if(control.bottom>innerHeight+1||document.documentElement.scrollWidth>innerWidth+1)problems.push("viewport");
  if(document.querySelector(".katex-error,.math-error"))problems.push("typesetting");
  if(!boxes.length)problems.push("missing labels");
  return {problems,labels:boxes.map(b=>b.tex),x:control.x,y:control.y};
}

export async function checkOperations({prefix,cases,record,checkFrames,checkState,stepped=false}){
  const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
  const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
  const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
  const output=env.MATHCANVAS_SCREENSHOTS??`outputs/${prefix}-${engine}-${width}`;
  const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
  await mkdir(output,{recursive:true});
  const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
  const page=await browser.newPage({
    ...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
    viewport:{width,height},deviceScaleFactor:1,locale:"ja-JP",
  });
  const failures=[],results=[];
  page.setDefaultTimeout(12000);
  if(stepped)await page.clock.install();
  page.on("pageerror",e=>failures.push(String(e)));
  try{
    for(const [slug,kind,last,options={}] of cases){
      const {hash="math-operation",selector=".lesson-operation",panelSelector=".operation-drawing",
        topSelector=".operation-captions",labelsOutside=true,attr="data-position",suffix=""}=options;
      const root=page.locator("#"+hash+" "+selector);
      const next=root.locator(".step-next");
      const prev=root.locator(".step-previous");
      for(const reducedMotion of ["no-preference","reduce"]){
        await page.emulateMedia({reducedMotion});
        await page.goto(base+"/learn/"+slug+(env.MATHCANVAS_STATIC==="1"?".html":"")+"#"+hash,{waitUntil:"domcontentloaded"});
        await next.waitFor();
        const frame=async()=>page.evaluate(async()=>{
          await document.fonts.ready;
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        });
        await frame();
        const slot=await next.boundingBox();
        let prevStage=0;
        for(const stage of Array.from({length:2*last+1},(_,i)=>last-Math.abs(last-i))){
          const tag=`${slug}${suffix}-${stage}-${reducedMotion}`;
          const play=stage!==prevStage&&reducedMotion==="no-preference";
          // Step only the moving interval. Busy CI workers can otherwise miss
          // the whole middle of an operation between two animation frames.
          if(play&&stepped)await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+5000)));
          if(play)await root.evaluate(record,stage);
          if(stage!==prevStage)await (stage>prevStage?next:prev).click();
          if(play&&stepped){
            let middle=false,position=prevStage;
            for(let i=0;i<100&&position!==stage;i++){
              await page.clock.runFor(32);
              position=Number(await root.locator(panelSelector).getAttribute(attr));
              if(!middle&&stage>prevStage&&position>=stage-.52){
                middle=true;
                await page.screenshot({path:output+"/"+tag+"-mid.png"});
              }
            }
            await page.clock.resume();
          }else if(play&&stage>prevStage){
            await page.waitForFunction(({panel,attr,stage})=>
              Number(document.querySelector(panel)?.getAttribute(attr))>=stage-.52,
              {panel:"#"+hash+" "+selector+" "+panelSelector,attr,stage});
            await page.screenshot({path:output+"/"+tag+"-mid.png"});
          }
          await root.locator(`${panelSelector}[${attr}="${stage}"]`).waitFor();
          await frame();
          let count=0;
          if(play){
            const frames=await page.evaluate(()=>window.operationFrames);
            checkFrames(frames,kind,prevStage,stage);
            count=frames.length;
          }
          const result=await root.evaluate(surfaceCheck,{panelSelector,topSelector,labelsOutside});
          if(checkState)checkState(result,stage,kind);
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
    await writeFile(output+"/"+prefix+"s.json",JSON.stringify({results,failures}));
    await browser.close();
  }
}

export function recordDiagram(el,end){
  const svg=el.querySelector(".operation-drawing svg, .structure-diagram svg");
  const moving=svg.matches("[data-cuboid-plane]")?svg:el.querySelector(".operation-drawing");
  const rect=node=>node.getBoundingClientRect();
  const visible=node=>{
    for(let e=node;e&&e!==svg;e=e.parentElement)if(Number(getComputedStyle(e).opacity)<.22)return false;
    return true;
  };
  window.operationFrames=[];
  function sample(){
    const t=Number(moving.dataset.cuboidPlane??moving.dataset.position);
    const bounds=rect(svg);
    const probes=[...svg.querySelectorAll("[data-tex]")].filter(visible).map(node=>{
      const html=node.querySelector(".katex-html");
      const text=rect(html).width?html:node.querySelector(".katex-mathml semantics>:first-child");
      return {box:rect(text),tex:node.dataset.tex};
    });
    const problems=[];
    const wires=[...svg.querySelectorAll("line,polyline,path,polygon")].filter(visible)
      .filter(line=>line.getAttribute("stroke")&&line.getAttribute("stroke")!=="none");
    // A screen pixel cannot touch a distant stroke. Use a conservative
    // transformed bound before asking the browser for exact ink coverage.
    // This keeps the probe itself from stalling a frame with many ticks.
    const strokes=wires.map(line=>{
      const bounds=rect(line),style=getComputedStyle(line),matrix=line.getScreenCTM();
      const scale=Math.max(1,Math.hypot(matrix.a,matrix.b,matrix.c,matrix.d));
      const pad=scale*parseFloat(style.strokeWidth)*Math.max(1,Number(style.strokeMiterlimit)||4);
      return {line,bounds,pad};
    });
    const inverse=svg.getScreenCTM().inverse();
    for(const {box:b,tex} of probes){
      if(!b.width||b.left<bounds.left||b.right>bounds.right||b.top<bounds.top||b.bottom>bounds.bottom)
        problems.push("clipped "+tex);
      for(const {box:a,tex:other} of probes)
        if(b!==a&&Math.max(a.x,b.x)<Math.min(a.right,b.right)-1&&Math.max(a.y,b.y)<Math.min(a.bottom,b.bottom)-1)
          problems.push(tex+" touches "+other);
      // Only count strokes that actually enter a glyph box. Avoid using the
      // whitespace above the ascenders and below the baseline as ink.
      const nearby=strokes.filter(({bounds:a,pad})=>!Number.isFinite(pad)||
        (b.right+pad>=a.left&&a.right+pad>=b.left&&b.bottom+pad>=a.top&&a.bottom+pad>=b.top));
      if(!nearby.length)continue;
      let hit=false;
      for(let y=b.top+1;y<=b.bottom-1&&!hit;y+=1)for(let x=b.left+1;x<=b.right-1;x+=1){
        const p=new DOMPoint(x,y).matrixTransform(inverse);
        if(nearby.some(({line})=>line.isPointInStroke(p))){hit=true;break;}
      }
      if(hit)problems.push("line through "+tex);
    }
    const top=rect(document.querySelector(".topbar")).bottom,bottom=rect(el.querySelector(".learning-step-controls")).top;
    if(bounds.top<top-1||bounds.bottom>bottom+1)problems.push("figure behind controls");
    // Sample the rendered segments in SVG coordinates for independent
    // checks of ratios, projections and distances.
    const lines=[...svg.querySelectorAll("line")].map(line=>["1","2"].map(end=>
      [line["x"+end].baseVal.value,line["y"+end].baseVal.value]));
    const polygon=svg.querySelector("polygon")?.points;
    const triangle=polygon?Array.from({length:polygon.numberOfItems},(_,i)=>{
      const p=polygon.getItem(i);
      return [p.x,p.y];
    }):[];
    const labels=probes.map(({tex})=>tex);
    const records=[...svg.querySelectorAll("g[data-pair]")].map(row=>{
      const [first,second]=row.querySelectorAll("foreignObject");
      const dot=row.querySelector("circle");
      const center=(node,axis,side)=>node[axis].baseVal.value+node[side].baseVal.value/2;
      return {
        x:Number(first.querySelector("[data-tex]").dataset.tex),
        y:Number(second.querySelector("[data-tex]").dataset.tex),
        cy:center(second,"y","height"),
        point:[dot.cx.baseVal.value,dot.cy.baseVal.value],
        ink:getComputedStyle(second.firstElementChild).color,
        color:getComputedStyle(dot).fill,
      };
    });
    const participants=[...svg.querySelectorAll("g[data-participant]")].map(group=>{
      const tag=group.querySelector("text");
      const card=rect(group.querySelector("rect")),word=rect(tag);
      if(word.left<card.left||word.right>card.right||word.top<card.top||word.bottom>card.bottom)
        problems.push("name outside its card");
      return {label:tag.textContent,x:card.x,y:card.y,w:card.width,h:card.height};
    });
    window.operationFrames.push({t,labels,problems,lines,triangle,records,participants});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}
