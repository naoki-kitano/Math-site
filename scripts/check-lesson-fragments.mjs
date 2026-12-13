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
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log({engine,width,height,checks:rows.length});
}finally{
 await writeFile(out+"/rows.json",JSON.stringify({rows,errors}));
 await browser.close();
}
