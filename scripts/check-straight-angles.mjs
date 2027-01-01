// Check the angle at B, the side on which it is printed, and which number
// is still unknown when a learner opens the question.
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { loadContent } from "./content-module.mjs";
import { installPictureWait } from "./picture-ready.mjs";

const env = process.env;
const engine = env.MATHCANVAS_ENGINE ?? "webkit";
const {devices, [engine]:driver} = createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE ?? import.meta.url)("playwright");
const [width,height] = (env.MATHCANVAS_VIEWPORT ?? "320x568").split("x").map(Number);
const base = (env.MATHCANVAS_CHECK_URL ?? "http://localhost:3000").replace(/\/$/, "");
const dir = env.MATHCANVAS_SCREENSHOTS ?? "outputs/angles-" + engine + "-" + width;
const {lessons,questionBank} = await loadContent("lessons");
const examples = lessons.flatMap(l => l.examples.map((q,i) => ({
  ...q, lesson:l.slug, id:l.slug+"-"+(i+1), anchor:i ? "example-"+(i+1) : "examples"
})));
const tasks = [...examples,...questionBank].filter(q => q.steps.some(s => s.drawing?.kind==="straight-angle"));
assert.ok(tasks.length);
await mkdir(dir,{recursive:true});
const browser = await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const rows=[],errors=[];
try {
  const page = await browser.newPage({
    ...(width<700 && engine==="webkit" ? devices["iPhone 13"] : {}),
    viewport:{width,height},deviceScaleFactor:1,locale:"ja-JP"
  });
  await page.addInitScript(installPictureWait);
  page.on("pageerror",e=>errors.push(String(e)));
  for (const item of tasks) {
    const {lesson,id} = item;
    const pictures = item.steps.filter(s=>s.drawing?.kind==="straight-angle");
    assert.equal(pictures.length,1,id);
    const {side,angle} = pictures[0].drawing.task;
    const right = side==="right" ? angle : 180-angle;
    const question = !item.anchor;
    const anchor = item.anchor ?? "return-question";
    const suffix = env.MATHCANVAS_STATIC==="1" ? ".html" : "";
    const query = question ? "?exercise="+id : "";
    const response = await page.goto(base+"/learn/"+lesson+suffix+query+"#"+anchor,{waitUntil:"domcontentloaded"});
    if (!response) await page.reload();
    const region = page.locator("#"+anchor);
    const svg = region.locator(".straight-angle:visible svg");
    const next = region.locator(".step-next:visible");
    await page.waitForFunction(a=>{
      const t=document.getElementById(a)?.querySelector(".step-next");
      return t?.getClientRects().length && Object.keys(t).some(k=>k.startsWith("__reactProps$"));
    },anchor);
    await next.waitFor();

    async function read(phase) {
      await svg.waitFor();
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      const finding = await svg.evaluate(el=>{
        const dots=[...el.querySelectorAll("circle")].map(p=>[p.cx.baseVal.value,p.cy.baseVal.value]);
        const [[xa,ya],[xb,yb],[xc,yc],[xd,yd]]=dots;
        const angleAtB=(x,y)=>Math.atan2(yb-y,x-xb)*180/Math.PI;
        const actual=angleAtB(xd,yd);
        const local=el.getScreenCTM().inverse();
        const labels=[...el.querySelectorAll("foreignObject [data-tex]")].map(n=>{
          const html=n.querySelector(".katex-html");
          const visible=html.getBoundingClientRect().width ? html : n.querySelector(".katex-mathml semantics>:first-child");
          const rect=visible.getBoundingClientRect();
          const {x,y}=new DOMPoint(rect.x+rect.width/2,rect.y+rect.height/2).matrixTransform(local);
          const distances=dots.map(([u,v])=>Math.hypot(x-u,y-v));
          return {tex:n.dataset.tex,nearest:distances.indexOf(Math.min(...distances)),angle:angleAtB(x,y)};
        });
        const b=el.getBoundingClientRect();
        const nav=el.closest(".example,#return-question").querySelector(".step-next");
        const button=nav.getBoundingClientRect(),top=document.querySelector(".topbar").getBoundingClientRect().bottom;
        const active=document.elementFromPoint(button.left+button.width/2,button.top+button.height/2);
        return {
          names:labels.map(l=>l.tex),actual,aligned:xa<xb&&xb<xc&&ya===yb&&yb===yc&&yd<yb,
          nearest:labels.slice(0,4).map(l=>l.nearest),
          sides:labels.slice(4).map(l=>l.angle>actual?"left":"right"),
          spoken:el.getAttribute("aria-label"),slot:[button.left,button.top],
          fits:b.top>=top-2 && b.bottom<=button.top+2 && button.bottom<=innerHeight+1
            && document.documentElement.scrollWidth<=innerWidth+1 && nav.contains(active)
            && !document.querySelector(".math-error,.katex-error")
        };
      });
      assert.ok(Math.abs(finding.actual-right)<.001 && finding.aligned && finding.fits,id+" "+JSON.stringify(finding));
      assert.deepEqual(finding.nearest,[0,1,2,3],id);
      assert.deepEqual(finding.sides,phase==="prompt" ? [side] : ["left","right"],id);
      const labels=phase==="prompt" ? [angle] : [180-right,right];
      assert.deepEqual(finding.names,["A","B","C","D",...labels.map(n=>n+"^\\circ")],id);
      assert.equal(finding.spoken.includes("もう一方の角は "+(180-angle)+" 度。"),phase!=="prompt",id);
      await page.screenshot({path:dir+"/"+id+"-"+phase+".png"});
      rows.push({id,phase,...finding});
    }
    if (question) {
      await read("prompt");
      await next.click();
    }
    for (let i=0;i<item.steps.length;i++) {
      await page.evaluate(()=>window.waitForVisiblePictures());
      if (await svg.count()) break;
      await next.click();
    }
    await read("answer");
  }
  assert.deepEqual(errors,[]);
} finally {
  await writeFile(dir+"/angles.json",JSON.stringify({rows,errors,base,engine,width,height}));
  await browser.close();
}
console.log({engine,width,height,items:tasks.length,states:rows.length});
