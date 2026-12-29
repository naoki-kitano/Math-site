// Run against a production build. Hold the actual diagram module so this
// test does not depend on how fast the machine happens to serve a file.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir} from "node:fs/promises";
import {loadContent} from "./content-module.mjs";

const env=process.env,engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://127.0.0.1:3013/Math-site").replace(/\/$/,"");
const extension=env.MATHCANVAS_STATIC==="1"?".html":"";
const {STORAGE_KEY}=await loadContent("../lib/progress-key");
const { [engine]:driver }=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const out=env.MATHCANVAS_SCREENSHOTS;
const saved=JSON.stringify({version:1,attempts:[{
  id:"before-diagram",exerciseId:"mb-sequences-check-mb-sequence-terms-term-2-v1",
  at:Date.now()-86400000,method:"self",outcome:"independent",
}]});
async function check(slug,hash,chunk,mode){
  const page=await browser.newPage({viewport:{width:320,height:568},reducedMotion:"reduce",locale:"ja-JP"});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(([key,record])=>{
    if(!sessionStorage.getItem("started")){
      sessionStorage.setItem("started","1");
      localStorage.setItem(key,record);
    }
  },[STORAGE_KEY,saved]);
  const request=new RegExp("/"+chunk+"-[^/]+\\.js(?:\\?|$)");
  const gate=Promise.withResolvers();
  let attempts=0;
  await page.route(request,async route=>{
    if(++attempts===1){
      if(mode==="offline")return route.abort();
      await gate.promise;
    }
    await route.continue();
  });
  const capture=async label=>{
    if(out)await page.screenshot({path:`${out}/${engine}-${chunk}-${label}.png`});
  };
  const current=page.locator("#"+hash);
  const next=current.locator(".step-next:visible");
  const picture=current.locator(hash==="basics"?".mb-seq-indices:visible":"svg:visible").first();
  const url=base+"/learn/"+slug+extension+"#"+hash;
  try{
    await page.goto(url,{waitUntil:"domcontentloaded"});
    if(mode==="offline"){
      const notice=current.locator("[data-picture-failure]");
      await notice.waitFor();
      if(hash==="example-2")assert.ok((await current.innerText()).includes("番号を進める"));
      assert.ok(await next.isEnabled());
      await capture(mode);
      const pageStart=await page.evaluate(()=>performance.timeOrigin);
      await notice.getByRole("button",{name:"図を再読み込み"}).click();
      await picture.waitFor();
      assert.equal(attempts,2);
      assert.equal(await page.evaluate(()=>performance.timeOrigin),pageStart,"retry must not reload the problem");
      assert.equal(await current.locator("[data-picture-failure]").count(),0);
    }else{
      await current.locator("[data-picture-loading]").waitFor();
      assert.ok(await next.isDisabled());
      assert.ok(await current.locator(".step-previous:visible").isEnabled());
      const position=await next.boundingBox();
      await capture(mode);
      // A tap while loading must not be replayed when the module arrives.
      await page.mouse.click(position.x+position.width/2,position.y+position.height/2);
      assert.equal(page.url(),url);
      gate.resolve();
      await picture.waitFor();
      assert.equal(attempts,1);
      assert.equal(await current.locator("[data-picture-loading]").count(),0);
      assert.ok(await next.isEnabled());
      const after=await next.boundingBox();
      for(const axis of ["x","y"])assert.ok(Math.abs(position[axis]-after[axis])<=1,"primary action moved");
    }
    assert.equal(page.url(),url);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    assert.equal(await page.evaluate(key=>localStorage.getItem(key),STORAGE_KEY),saved);
    assert.deepEqual(errors,[]);
    await capture(mode+"-ready");
    if(hash==="example-2"){
      await next.click();
      await page.locator("#guided-2 .question").waitFor();
    }
    console.log(engine,chunk,mode,"ok");
  }finally{
    gate.resolve();
    await page.close();
  }
}

try{
  if(out)await mkdir(out,{recursive:true});
  for(const mode of ["slow","offline"]){
    await check("mb-sequence-terms","example-2","Sequences",mode);
    await check("mb-sequence-terms","basics","MathBSequenceStructure",mode);
  }
  await check("mb-arithmetic","math-operation","operations-b","offline");
}finally{
  await browser.close();
}
