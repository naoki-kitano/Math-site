// A student can leave an explanation for a prerequisite, then return in
// the same tab. Check actual frames and control positions along that path.
import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {createRequire} from "node:module";

const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const ext=env.MATHCANVAS_STATIC==="1"?".html":"";
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const dir=env.MATHCANVAS_SCREENSHOTS??"outputs/motion-preference-"+engine+"-"+width;
await mkdir(dir,{recursive:true});
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const options={...(width<=420&&engine==="webkit"?devices["iPhone 13"]:{}),viewport:{width,height},deviceScaleFactor:1,locale:"ja-JP"};
const results=[],errors=[];
try{
  const context=await browser.newContext({...options,reducedMotion:"no-preference"});
  const page=await context.newPage();
  page.setDefaultTimeout(18000);
  page.on("pageerror",e=>errors.push(String(e)));
  const next=page.locator(".task-pane:visible .step-next:visible").first();
  const pane=page.locator(".task-pane:visible").first();
  const box=pane.locator('.formula-reduced input:visible');
  const band=page.locator(".structure-diagram>svg.band-picture");
  const url=(slug,hash="basics")=>base+"/learn/"+slug+ext+(hash.startsWith("?")?"":"#")+hash;
  async function ready(){
    await page.waitForFunction(()=>{
      const btn=document.getElementById(location.hash.slice(1))?.querySelector(".step-next");
      return btn?.getClientRects().length&&Object.keys(btn).some(k=>k.startsWith("__reactProps$"));
    });
    await next.waitFor();
    await page.evaluate(()=>document.fonts.ready);
  }
  async function visit(...args){
    await page.goto(url(...args),{waitUntil:"domcontentloaded"});
    await ready();
  }
  async function check(label,expected,svg){
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    assert.equal(await box.count(),expected===null?0:1,label);
    if(expected!==null)assert.equal(await box.isChecked(),expected,label);
    if(svg){
      const t=()=>svg.evaluate(el=>Number(el.dataset.time));
      if(expected===false){
        const a=await t();
        await page.waitForFunction(a=>[...document.querySelectorAll(".task-pane .band-picture[data-time]")].some(
          el=>el.getClientRects().length&&Number(el.dataset.time)>a&&Number(el.dataset.time)<1),a);
      }else{
        assert.equal(await t(),1,label);
        await page.waitForTimeout(150);
        assert.equal(await t(),1,label);
      }
    }
    const pos=await next.evaluate(b=>{
      const {x,y,width,height,bottom}=b.getBoundingClientRect();
      return {x,y,hit:b.contains(document.elementFromPoint(x+width/2,y+height/2)),
        over:document.documentElement.scrollWidth-innerWidth,out:bottom-innerHeight};
    });
    assert.ok(pos.hit&&pos.over<2&&pos.out<2,label+" "+JSON.stringify(pos));
    const prior=results.at(-1);
    if(prior)assert.ok(Math.abs(prior.x-pos.x)<2&&Math.abs(prior.y-pos.y)<2,label+" primary moved");
    results.push({label,expected,...pos});
    await page.screenshot({path:dir+"/"+label+".png"});
  }
  await visit("trig-inequalities");
  await band.waitFor();
  await check("static",null);
  await next.click();
  await check("turn",false,band);
  await box.check();
  await check("manual",true,band);
  await next.click();
  await check("intervals",null);
  await next.click();
  await next.click();
  await check("tangent",true,band);
  await visit("trig-equations","?exercise=trig-equations-review-basic-v1#return-question");
  await page.screenshot({path:dir+"/retry.png"});
  await page.locator("#return-question .step-next:visible").click();
  const moving=pane.locator(".moving-figure svg[data-time]");
  await moving.waitFor();
  await check("answer",true,moving);
  await visit("logarithm-base-change");
  await check("base-change",true);
  await next.click();
  assert.equal(await pane.locator(".base-change-scene").evaluate(n=>n.getAnimations({subtree:true}).length),0);
  await box.uncheck();
  await visit("trig-inequalities");
  await next.click();
  await check("enabled",false,band);
  await page.emulateMedia({reducedMotion:"reduce"});
  await box.waitFor({state:"hidden"});
  await check("system-stop",null,band);
  await page.reload({waitUntil:"domcontentloaded"});
  await ready();
  await next.click();
  await check("system-on-open",null,band);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await box.waitFor();
  assert.equal(await box.isChecked(),false);
  await box.check();
  await page.emulateMedia({reducedMotion:"reduce"});
  await box.waitFor({state:"hidden"});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await box.waitFor();
  await check("manual-restored",true,band);
  await box.uncheck();
  // Some WebViews deny all session storage. Immediate opt-out must work.
  await page.addInitScript(()=>{
    Object.defineProperty(window,"sessionStorage",{get(){throw new DOMException("unavailable","SecurityError");}});
  });
  await visit("trig-graphs");
  await page.goto(url("trig-inequalities"),{waitUntil:"domcontentloaded"});
  await ready();
  await next.click();
  await box.check();
  await check("private",true,band);
  await next.click();await next.click();await next.click();
  await check("private-next",true,band);
  assert.deepEqual(errors,[]);
  console.log({engine,width,height,checked:results.length});
}finally{
  await writeFile(dir+"/states.json",JSON.stringify({results,errors},null,2));
  await browser.close();
}
