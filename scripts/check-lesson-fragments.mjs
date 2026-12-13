import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";

// An anchored jump within the same document can occur after React has placed
// the next task. Recreate both a fresh open and a return to a visited pane.
const env=process.env;
const engine=env.MATHCANVAS_ENGINE??"webkit";
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const out=env.MATHCANVAS_SCREENSHOTS??"outputs/fragments-"+width;
const playwright=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await playwright[engine].launch({executablePath:env.MATHCANVAS_BROWSER});
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const url=slug=>base+"/learn/"+slug+(env.MATHCANVAS_STATIC==="1"?".html":"");
const rows=[],errors=[];
await mkdir(out,{recursive:true});
try{
 for(const motion of ["reduce","no-preference"]){
  const page=await browser.newPage({
    ...(width<700&&engine==="webkit"?playwright.devices["iPhone 13"]:{}),
    viewport:{width,height},deviceScaleFactor:1,reducedMotion:motion,locale:"ja-JP"
  });
  page.setDefaultTimeout(12000);
  page.on("pageerror",e=>errors.push(String(e)));
  const next=page.locator(".task-pane:visible .step-next:visible").first();
  const wait=async hash=>{
    await page.waitForFunction(hash=>{
      const pane=document.querySelector(".task-pane:not([hidden])");
      const btn=pane?.querySelector(".step-next");
      return pane?.id===hash&&btn&&Object.keys(btn).some(k=>k.startsWith("__reactProps$"));
    },hash);
    await page.evaluate(()=>document.fonts.ready);
    await next.waitFor();
  };
  const go=async (slug,hash)=>{
    await page.goto(url(slug)+"#"+hash,{waitUntil:"domcontentloaded"});
    await wait(hash);
  };
  const read=async (hash,label)=>{
    await wait(hash);
    // A late scroll restoration can cover the end even if it was visible
    // on mount. Measure a second time after it has had time to settle.
    for(const ms of [170,430]){
      await page.waitForTimeout(ms);
      const row=await page.evaluate(()=>{
        const pane=document.querySelector(".task-pane:not([hidden])");
        const bounds=e=>e.getBoundingClientRect();
        const visible=q=>[...pane.querySelectorAll(q)].find(e=>e.getClientRects().length);
        const toolbar=bounds(visible(".learning-step-controls"));
        const button=visible(".step-next"),b=bounds(button);
        const top=bounds(document.querySelector(".topbar")).bottom;
        const parts=[...pane.querySelectorAll(".walkthrough-current,.moving-figure,svg[role=img],.basic-passage,.formula-correspondence-readout")].filter(n=>n.getClientRects().length).map(bounds);
        return {n:parts.length,over:Math.max(...parts.map(r=>r.bottom))-toolbar.top,
          up:top-Math.min(...parts.map(r=>r.top)),sx:document.documentElement.scrollWidth-innerWidth,
          control:b.bottom<=innerHeight+1&&button.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2)),
          primary:[b.x,b.y,b.width],math:pane.querySelectorAll(".math-error,.katex-error").length};
      });
      rows.push({motion,hash,label,ms,...row});
      if(ms===170)await page.screenshot({path:out+"/"+motion+"-"+label+".png"});
      if(!row.n||row.over>1||row.up>1||row.sx>1||!row.control||row.math)errors.push(rows.at(-1));
    }
  };
  const unit="trig-unit-circle";
  await go(unit,"basics");
  await next.click();await next.click();
  await go(unit,"examples");
  await read("examples","same-document");
  await go(unit,"example-2");
  await read("example-2","second");
  await page.goBack();
  await read("examples","back");
  await page.goForward();
  await read("example-2","forward");
  await go("trig-radians","examples");
  await read("examples","fresh-radians");
  await go(unit,"basics");
  for(let i=0;i<3;i++)await next.click();
  await read("examples","ordinary");
  // The same comparison is read one move at a time, or as two stills.
  await go("trig-angle-change","examples");
  const walkthrough=page.locator(".task-pane:visible .example-walkthrough:visible").first();
  const back=walkthrough.locator(".step-previous");
  const summary=walkthrough.locator("summary").first();
  const comparison=async (label,stage,rule)=>{
    await read("examples",label);
    assert.equal(await walkthrough.getAttribute("data-step"),String(stage));
    assert.equal(await walkthrough.locator(".moving-figure:visible").count(),1);
    assert.equal(await walkthrough.locator(".formula-reduced:visible").count(),Number(motion!=="reduce"));
    assert.equal(await walkthrough.locator(".moving-figure:visible [data-transfer='"+rule+"']").count(),1);
  };
  await comparison("reflect-y",0,"-x");
  const first=rows.at(-1).primary;
  await next.click();
  await comparison("reflect-x",1,"-y");
  assert.deepEqual(rows.at(-1).primary,first);
  await back.click();
  await comparison("reflect-y-again",0,"-x");
  await summary.evaluate(el=>el.scrollIntoView({block:"center"}));
  await summary.click();
  await walkthrough.locator("details[open] .moving-figure").last().waitFor();
  await page.waitForTimeout(220);
  await page.screenshot({path:out+"/"+motion+"-expanded.png"});
  assert.equal(await walkthrough.locator(".walkthrough-current:visible").count(),0);
  assert.equal(await walkthrough.locator("input:visible").count(),0);
  assert.deepEqual(await walkthrough.locator("details .moving-figure svg:visible").evaluateAll(els=>els.map(el=>el.dataset.time)),["1","1"]);
  const overview=await summary.evaluate(el=>{
    const bounds=el.getBoundingClientRect(),title=el.closest("details").querySelector(".steps");
    const header=document.querySelector(".topbar").getBoundingClientRect().bottom;
    const top=title.getBoundingClientRect().top;
    const bottom=el.closest(".example-walkthrough").querySelector(".learning-step-controls").getBoundingClientRect().top;
    const figures=[...el.closest("details").querySelectorAll(".moving-figure")].map(e=>e.getBoundingClientRect());
    return {summary:bounds.top,first:top,header,over:figures[0].bottom-bottom,
      both:figures[1].bottom-bottom,paired:Math.abs(figures[0].left-figures[1].left)>150,sx:document.documentElement.scrollWidth-innerWidth};
  });
  if(overview.summary<overview.header-1||overview.first<overview.header||overview.sx>1||overview.over>1||
      (width>=1000&&height>=820&&(!overview.paired||overview.both>1)))errors.push({motion,overview});
  await summary.click();
  await comparison("collapse",0,"-x");
  await next.click();
  await next.click();
  assert.notEqual(await page.locator(".task-pane:visible").first().getAttribute("id"),"examples");
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log({engine,width,height,checks:rows.length});
}finally{
 await writeFile(out+"/rows.json",JSON.stringify({rows,errors}));
 await browser.close();
}
