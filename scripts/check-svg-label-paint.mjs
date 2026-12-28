import assert from "node:assert/strict";
import {createRequire} from "node:module";

const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??"webkit";
const browser=await require("playwright")[engine].launch({
  headless:true,
  executablePath:process.env.MATHCANVAS_BROWSER,
});
const base=process.env.MATHCANVAS_CHECK_URL??"http://localhost:3000";
const suffix=process.env.MATHCANVAS_STATIC==="1"?".html":"";
const routes=[
  ["jr-signed-add","examples"],["m1-special-angles","basics"],
  ["ma-circular-permutation","basics"],["trig-unit-circle","basics"],
  ["mb-normal-distribution","basics"],["m3-derivative-meaning","basics"],
  ["mc-vector-components","examples"],
  ["line-equations","return-question","line-equations-ready-line-through-points-1-v1"],
];

// Compare the same frame with each label black and then red. This locates its
// painted ink even if the engine reports correct positions for misplaced text.
async function checkFigure(figure,context) {
  await figure.evaluate(svg=>svg.scrollIntoView({block:"center",behavior:"instant"}));
  const page=figure.page();
  await page.evaluate(()=>document.fonts.ready);
  const labels=figure.locator("foreignObject");
  const count=await labels.count();
  assert.ok(count>0,context+" has diagram labels");
  const screenshot=async()=>(await figure.screenshot({scale:"css"})).toString("base64");
  const black=await screenshot();
  const positions=new Set(count<=4?Array.from({length:count},(_,i)=>i):[0,Math.floor(count/2),count-1]);
  let checked=0;
  for(const i of positions){
    const label=labels.nth(i);
    const expected=await label.evaluate(node=>{
      const svg=node.ownerSVGElement.getBoundingClientRect();
      // Firefox reports a one-line rectangle for inline math. Its presentation
      // child includes the full height of radicals, fractions and scripts.
      const boxes=[...node.querySelectorAll(".katex-html .base,.katex-mathml math,.katex-mathml semantics > :first-child")].filter(
        el=>el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&el.getBoundingClientRect().width
      ).map(el=>{
        const b=el.getBoundingClientRect();
        return [b.left-svg.left,b.top-svg.top,b.right-svg.left,b.bottom-svg.top];
      });
      return {boxes,tex:[...node.querySelectorAll("[data-tex]")].map(el=>el.dataset.tex).join(" ")};
    });
    if(!expected.boxes.length)continue;
    await label.evaluate(el=>el.style.setProperty("--qa-label-color","red"));
    const red=await screenshot();
    await label.evaluate(el=>el.style.removeProperty("--qa-label-color"));
    const {inside,outside}=await page.evaluate(async({black,red,boxes})=>{
      async function read(image) {
        const img=new Image();img.src="data:image/png;base64,"+image;await img.decode();
        const canvas=document.createElement("canvas");canvas.width=img.width;canvas.height=img.height;
        const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0);
        return ctx.getImageData(0,0,img.width,img.height);
      }
      const [before,after]=await Promise.all([read(black),read(red)]);
      let inside=0,outside=0;
      for(let y=0;y<after.height;y++)for(let x=0;x<after.width;x++){
        const p=(y*after.width+x)*4;
        if(after.data[p]-before.data[p]<30)continue;
        if(boxes.some(([l,t,r,b])=>x>=l-3&&x<=r+3&&y>=t-3&&y<=b+3))inside++;
        else outside++;
      }
      return {inside,outside};
    },{black,red,boxes:expected.boxes});
    const desc=context+" label "+i+" ("+expected.tex+")";
    assert.ok(inside>=2,desc+" has visible ink in its intended position");
    assert.ok(outside<=Math.max(2,inside*.05),desc+" has ink outside its intended position");
    checked++;
  }
  assert.ok(checked,context+" has painted mathematics");
  return checked;
}

// A complete glyph can include a separate mathematical mark. WebKit has
// painted a perfectly positioned A for the complement of A, losing the bar.
// Compare the painted centres. The layout box of a combining mark can be
// centred while its ink is displaced left or detached from the letter.
async function checkVectorAccents(page){
  await page.goto(base+"/learn/mc-vector-sum"+suffix+"#first-example",{waitUntil:"networkidle"});
  const labels=page.locator('.task-pane:not([hidden]) .vector-steps foreignObject:visible');
  await labels.first().waitFor();
  await page.addStyleTag({content:".vector-steps :is(line,polygon) {visibility:hidden} .vector-steps mover>mo {color:red!important} .vector-steps mover>mi {color:blue!important}"});
  await page.evaluate(()=>document.fonts.ready);
  for(const i of [1,2]){
    const png=(await labels.nth(i).screenshot({scale:"css"})).toString("base64");
    const rects=await page.evaluate(async data=>{
      const img=new Image();img.src="data:image/png;base64,"+data;await img.decode();
      const canvas=document.createElement("canvas");canvas.width=img.width;canvas.height=img.height;
      const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0);
      const rgba=ctx.getImageData(0,0,img.width,img.height).data;
      const boxes=[[img.width,img.height,-1,-1],[img.width,img.height,-1,-1]];
      for(let y=0;y<img.height;y++)for(let x=0;x<img.width;x++){
        const k=4*(img.width*y+x),d=rgba[k]-rgba[k+2];
        if(Math.abs(d)<48)continue;
        const b=boxes[d>0?0:1];
        b[0]=Math.min(x,b[0]);b[1]=Math.min(y,b[1]);
        b[2]=Math.max(x,b[2]);b[3]=Math.max(y,b[3]);
      }
      return boxes;
    },png);
    const [mark,letter]=rects;
    const context="Vector accent "+engine+" "+page.viewportSize().width+" "+JSON.stringify(rects);
    assert.ok(mark[2]>mark[0]&&letter[2]>letter[0],context+" missing ink");
    const height=letter[3]-letter[1]+1,offset=Math.abs(mark[0]+mark[2]-letter[0]-letter[2])/2;
    assert.ok(offset<=Math.max(1.5,.21*height),context+" off centre");
    assert.ok(mark[3]<=letter[1]+1&&letter[1]-mark[3]<=.55*height+1,context+" vertically displaced");
  }
}

async function checkOverbar(page,slug,hash) {
  await page.goto(base+"/learn/"+slug+suffix+"#"+hash,{waitUntil:"networkidle"});
  const pane=page.locator(".task-pane:not([hidden])#"+(hash==="first-example"?"examples":hash));
  await pane.waitFor({state:"visible",timeout:6000});
  const label=pane.locator('foreignObject [data-tex*="overline"],foreignObject [data-tex^="\\\\bar "]').first();
  const labelVisible=()=>label.waitFor({state:"visible",timeout:1000}).then(()=>true,()=>false);
  for(let n=0;n<2 && !await labelVisible();n++) {
    await pane.locator(".step-next:visible").first().click();
  }
  await label.waitFor({state:"visible",timeout:2500});
  await page.evaluate(()=>document.fonts.ready);
  const fo=label.locator('xpath=ancestor::*[local-name()="foreignObject"]');
  await fo.scrollIntoViewIfNeeded();
  const bounds=await label.evaluate(span=>{
    const origin=span.closest("foreignObject").getBoundingClientRect();
    const glyph=span.querySelector("mover mi").getBoundingClientRect();
    return {x:glyph.x-origin.x,y:glyph.y-origin.y,width:glyph.width};
  });
  const image=(await fo.screenshot({scale:"css"})).toString("base64");
  const longest=await page.evaluate(async({image,bounds})=>{
    const img=new Image();img.src="data:image/png;base64,"+image;await img.decode();
    const canvas=document.createElement("canvas");canvas.width=img.width;canvas.height=img.height;
    const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0);
    const {data}=ctx.getImageData(0,0,img.width,img.height);
    let longest=0;
    for(let y=0;y<Math.floor(bounds.y);y++){
      let run=0;
      for(let x=Math.floor(bounds.x);x<=Math.ceil(bounds.x+bounds.width);x++){
        const p=(y*img.width+x)*4;
        run=Math.min(data[p],data[p+1],data[p+2])<187 && data[p+3]>0 ? run+1 : 0;
        longest=Math.max(run,longest);
      }
    }
    return longest;
  },{image,bounds});
  assert.ok(bounds.width>0 && longest>=.75*bounds.width,slug+" needs a visible bar across the letter ("+longest+"/"+bounds.width+" px)");
}

// A fraction can have two complete digits and still be missing its rule.
// Measure the longest continuous stroke strictly between the two operands.
async function checkFractions(page,hash) {
  await page.goto(base+"/learn/mb-telescoping"+suffix+"#"+hash,{waitUntil:"networkidle"});
  const pane=page.locator(".task-pane:not([hidden])#"+(hash==="first-example"?"examples":hash));
  await pane.waitFor({state:"visible",timeout:6000});
  await pane.locator(".step-next:visible").first().click();
  const svg=pane.locator(".sum-columns svg:visible").first();
  await svg.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await svg.scrollIntoViewIfNeeded();
  const gaps=await svg.evaluate(root=>{
    const rect=root.getBoundingClientRect();
    return [...root.querySelectorAll("mfrac")].map(node=>{
      const box=node.getBoundingClientRect();
      const [above,below]=[...node.children].map(c=>c.getBoundingClientRect());
      return [box.left-rect.left,box.width,above.bottom-rect.top,below.top-rect.top];
    });
  });
  assert.equal(gaps.length,9,hash+" has four positive and five negative fractions");
  const image=(await svg.screenshot({scale:"css"})).toString("base64");
  const bars=await page.evaluate(async({image,gaps})=>{
    const img=new Image();img.src="data:image/png;base64,"+image;await img.decode();
    const canvas=document.createElement("canvas");canvas.width=img.width;canvas.height=img.height;
    const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0);
    const {data}=ctx.getImageData(0,0,img.width,img.height);
    return gaps.map(([l,w,t,b])=>{
      let longest=0;
      for(let y=Math.ceil(t);y<=Math.floor(b);y++){
        let run=0;
        for(let x=Math.floor(l);x<=Math.ceil(l+w);x++){
          const p=(y*img.width+x)*4;
          run=Math.min(data[p],data[p+1],data[p+2])<187&&data[p+3]>0?run+1:0;
          longest=Math.max(run,longest);
        }
      }
      return longest;
    });
  },{image,gaps});
  for(const [i,[,w]] of gaps.entries()){
    assert.ok(w>0&&bars[i]>=w*.75,hash+" fraction "+i+" needs a visible rule ("+bars[i]+"/"+w+" px)");
  }
}

// A label can be in the right place and still lose part of a glyph to
// its foreignObject. Compare the painted figure with only that clip lifted.
const labelChecks=[
  ["parallel-perpendicular",2,"svg:has([data-normal-line])",String.raw`y=-\dfrac12\,x+1`],
  ["m1-space-triangles",2,"svg[data-cuboid-plane]","AG=17"],
  ["mc-complex-rotation",0,"svg.rotation-board","-2"],
  ["m3-cross-section-volume",0,"svg.square-sections",String.raw`\dfrac12`],
  ["m3-cross-section-volume",1,"svg.square-sections",String.raw`\dfrac34`],
  ["m3-cross-section-volume",2,"svg.square-sections",String.raw`\Delta x`],
  ["m3-cross-section-volume",3,"svg.square-sections",String.raw`\dfrac34`],
];
async function checkCompleteLabel(page,[slug,step,selector,tex]) {
  // A second navigation to the same fragment can retain the previous step.
  const url=base+"/learn/"+slug+suffix+"#basics";
  if(page.url()===url)await page.goto("about:blank");
  await page.goto(url,{waitUntil:"networkidle"});
  const pane=page.locator("#basics:not([hidden])");
  await pane.waitFor();
  for(let i=0;i<step;i++)await pane.locator(".step-next:visible").click();
  if(slug==="m3-cross-section-volume"){
    const lesson=pane.locator("[data-formula-lesson]");
    assert.equal(await lesson.getAttribute("data-stage"),String(step));
  }
  const figure=pane.locator(selector);
  await figure.waitFor();
  const label=figure.locator("foreignObject").filter({
    has:page.locator("[data-tex="+JSON.stringify(tex)+"]"),
  });
  const context=slug+" "+tex+" at "+page.viewportSize().width+"px";
  assert.equal(await label.count(),1,context);
  await page.evaluate(()=>document.fonts.ready);
  // Removing a foreignObject clip can also rasterize the sloping edges
  // of the solid again in Chromium. Isolate the printed symbols without
  // moving any boxes or removing fraction bars inside a formula.
  if(slug==="m3-cross-section-volume")await figure.evaluate(svg=>{
    for(const shape of svg.querySelectorAll("path,polyline,polygon,rect,circle,ellipse,line")){
      if(!shape.closest("foreignObject"))shape.style.visibility="hidden";
    }
  });
  const actual=await figure.screenshot({animations:"disabled",scale:"css"});
  await label.evaluate(el=>el.style.setProperty("overflow","visible","important"));
  const whole=await figure.screenshot({animations:"disabled",scale:"css"});
  const changed=await page.evaluate(async images=>{
    async function pixels(src){
      const img=new Image();img.src="data:image/png;base64,"+src;await img.decode();
      const canvas=document.createElement("canvas");
      canvas.width=img.width;canvas.height=img.height;
      const ctx=canvas.getContext("2d");
      ctx.drawImage(img,0,0);
      return ctx.getImageData(0,0,img.width,img.height).data;
    }
    const [a,b]=await Promise.all(images.map(pixels));
    if(a.length!==b.length)throw new Error("The diagram moved during the comparison");
    let count=0;
    for(let i=0;i<a.length;i+=4){
      if(Math.max(...[0,1,2].map(ch=>Math.abs(a[i+ch]-b[i+ch])))>=17)count++;
    }
    return count;
  },[actual,whole].map(img=>img.toString("base64")));
  assert.equal(changed,0,"cropped "+context);
}

try {
  let checked=0;
  for(const width of [320,1100]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    for(const [slug,hash,exercise] of routes){
      const url=base+"/learn/"+slug+suffix+(exercise?"?exercise="+exercise:"")+"#"+hash;
      await page.goto(url,{waitUntil:"networkidle"});
      // A static page can briefly show its first preparation question before
      // processing a deep link. Only operate the intended task's controls.
      const active=page.locator(".task-pane:not([hidden])"+(exercise?'[data-task-pane="return"]':"#"+hash));
      await active.waitFor({state:"visible"});
      if(exercise){
        await active.locator(".step-next:visible").first().click();
        const printed=active.locator("[data-rule] [data-tex]:visible").first();
        await printed.waitFor();
        const copies=await printed.evaluate(node=>{
          const html=node.querySelector(".katex-html"),math=node.querySelector(".katex-mathml");
          return Number(html.getBoundingClientRect().width>0)+Number(getComputedStyle(math).position==="static"&&math.getBoundingClientRect().width>0);
        });
        assert.equal(copies,1,"exactly one visible block equation in an SVG");
      }
      console.log("Checking",slug,width);
      // In the narrow layout the numerical vector follows the introductory
      // arrow, while a wider layout can show both at once.
      const figure=active.locator("svg:has(foreignObject):visible").first();
      if(slug==="mc-vector-components"&&!await figure.count()){
        const task=await active.getAttribute("data-task-pane");
        await active.locator(".step-next:visible").first().click();
        await figure.waitFor();
        assert.equal(await active.getAttribute("data-task-pane"),task);
      }
      await figure.waitFor();
      await page.addStyleTag({content:"foreignObject, foreignObject * {color:var(--qa-label-color, black)!important}"});
      checked+=await checkFigure(figure,slug+" "+width+"px");
      if(slug==="ma-circular-permutation"){
        await active.getByRole("button",{name:"次へ",exact:true}).click();
        checked+=await checkFigure(figure,slug+" after rotation "+width+"px");
      }
    }
    for(const spec of labelChecks)await checkCompleteLabel(page,spec);
    await checkVectorAccents(page);
    await checkOverbar(page,"m1-set-operations","example-3");
    await checkOverbar(page,"mc-complex-point","example-2");
    await checkOverbar(page,"mb-sample-mean","example-2");
    await checkFractions(page,"first-example");
    await checkFractions(page,"example-2");
    await page.close();
  }
  console.log("Verified SVG label paint ("+checked+" labels, "+labelChecks.length+" clipping checks, 2 vector accents, 3 overbars and 18 fraction rules at each of 2 widths).");
}finally{await browser.close();}
