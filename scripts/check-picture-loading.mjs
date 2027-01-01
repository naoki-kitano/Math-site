// Run against a production build. Hold the actual diagram module so this
// test does not depend on how fast the machine happens to serve a file.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,readdir} from "node:fs/promises";
import {watchOpeningPicture} from "./picture-ready.mjs";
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
async function check(slug,hash,chunk,mode,missing=chunk){
  const opening=!hash;
  const operation=hash==="math-operation";
  const page=await browser.newPage({viewport:{width:320,height:568},reducedMotion:"reduce",locale:"ja-JP"});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  if(opening)await page.addInitScript(watchOpeningPicture);
  await page.addInitScript(([key,record])=>{
    if(!sessionStorage.getItem("started")){
      sessionStorage.setItem("started","1");
      localStorage.setItem(key,record);
    }
  },[STORAGE_KEY,saved]);
  const request=new RegExp("/"+missing+"-[\\w-]+\\.js(?:\\?|$)");
  const retry=new RegExp("/"+chunk+"-[\\w-]+\\.retry\\.js\\?retry=\\d+$");
  const attempts=[],retries=[];
  const gate=Promise.withResolvers();
  await page.route(request,async route=>{
    attempts.push(route.request().url());
    if(mode==="offline")return route.abort();
    await gate.promise;
    await route.continue();
  });
  await page.route(retry,async route=>{
    retries.push(route.request().url());
    // A failed dependency can remain unavailable even on the first retry.
    if(missing!==chunk&&retries.length===1)return route.abort();
    await route.continue();
  });
  const capture=async label=>{
    if(out)await page.screenshot({path:`${out}/${engine}-${opening?slug+"-":""}${chunk}-${missing}-${label}.png`});
  };
  const current=page.locator("#"+(hash||"basics"));
  const next=current.locator(".step-next:visible");
  const reading=()=>current.evaluate(pane=>{
    const text=selector=>[...pane.querySelectorAll(selector)]
      .find(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=="hidden")?.textContent?.trim();
    if(pane.id==="math-operation")return [text("h2"),text(".operation-captions p")];
    const given=text(".mathi-interval-domain,.mathi-translation-formula,.concept-explorer .formula.display");
    return [text("h3"),text("p:not([data-picture-loading])"),...(given?[given]:[])];
  });
  let before;
  const waitForPicture=()=>opening
    ?page.waitForFunction(()=>window.openingPicture.ready)
    :current.locator(operation?"[data-operation] .operation-drawing svg:visible":hash==="basics"?".mb-seq-indices:visible":"svg:visible")
      .and(current.locator(":not([data-first-picture] *)")).first().waitFor();
  const url=base+"/learn/"+slug+extension+(hash?"#"+hash:"");
  try{
    await page.goto(url,{waitUntil:"domcontentloaded"});
    if(opening||operation){
      await page.locator("main:not([data-resolving-lesson]) #"+(hash||"basics")).waitFor();
      await current.locator(mode==="offline"?"[data-picture-failure]":"[data-picture-loading]").waitFor();
      if(opening){
        const frames=await current.locator("[data-first-picture]").evaluateAll(frames=>frames
          .filter(frame=>[...frame.children].some(el=>el.getBoundingClientRect().height>0))
          .map(frame=>frame.dataset.firstPicture));
        assert.deepEqual(frames,frames[0]==="both"?["both"]:["still"],slug+" expected one reduced drawing");
      }
      before=await reading();
      assert.ok(before.every(Boolean),slug+" missing reading before the diagram");
      if(["m1-interval-extrema","m1-parabola-translation","jr-linear-equation"].includes(slug)){
        assert.equal(before.length,3,slug+" missing equation while waiting");
      }
      assert.equal(await current.locator(".step-previous:visible").count(),operation?1:0);
    }
    if(mode==="offline"){
      const notice=current.locator("[data-picture-failure]");
      await notice.waitFor();
      if(hash==="example-2")assert.ok((await current.innerText()).includes("番号を進める"));
      assert.ok(await next.isEnabled());
      await capture(mode);
      const pageStart=await page.evaluate(()=>performance.timeOrigin);
      assert.ok(attempts.length>0&&retries.length===0);
      const action=current.getByRole("button",{name:"図を再読み込み"});
      const slot=await next.boundingBox();
      if(opening){
        const link=await action.boundingBox();
        assert.ok(link.x+link.width<=slot.x&&link.height>=44&&Math.abs(link.y-slot.y)<=1,
          slug+" retry must be a separate full-height action beside Next");
      }
      if(missing!==chunk){
        const offline=page.waitForEvent("requestfailed",r=>retry.test(r.url()));
        await action.click();
        await offline;
        await action.waitFor();
        assert.ok(await next.isEnabled());
        assert.equal(await page.evaluate(key=>localStorage.getItem(key),STORAGE_KEY),saved);
      }
      await action.click();
      await waitForPicture();
      assert.equal(retries.length,missing===chunk?1:2);
      assert.equal(new Set(retries).size,retries.length,"bypass a previously failed URL");
      assert.equal(await page.evaluate(()=>performance.timeOrigin),pageStart,"retry must not reload the problem");
      assert.equal(await current.locator("[data-picture-failure]").count(),0);
      if(opening){
        const after=await next.boundingBox();
        for(const axis of ["x","y"])assert.ok(Math.abs(slot[axis]-after[axis])<=1,"primary action moved after retry");
      }
    }else{
      await current.locator("[data-picture-loading]").waitFor();
      assert.ok(await next.isDisabled());
      if(!opening)assert.ok(await current.locator(".step-previous:visible").isEnabled());
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      const position=await next.boundingBox();
      await capture(mode);
      const given=current.locator(".mathi-translation-formula,.mathi-interval-domain,.rotation-instruction,.concept-explorer .formula.display");
      const top=opening&&await given.count()?(await given.boundingBox()).y:undefined;
      // A tap while loading must not be replayed when the module arrives.
      await page.mouse.click(position.x+position.width/2,position.y+position.height/2);
      assert.equal(page.url(),url);
      gate.resolve();
      await waitForPicture();
      assert.equal(attempts.length,1);
      assert.equal(retries.length,0);
      assert.equal(await current.locator("[data-picture-loading]").count(),0);
      assert.ok(await next.isEnabled());
      if(top!==undefined){
        await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
        assert.ok(Math.abs((await given.boundingBox()).y-top)<=2,slug+" moved its opening prompt");
      }
      const after=await next.boundingBox();
      for(const axis of ["x","y"])assert.ok(Math.abs(position[axis]-after[axis])<=1,"primary action moved");
    }
    assert.equal(page.url(),url);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    assert.equal(await page.evaluate(key=>localStorage.getItem(key),STORAGE_KEY),saved);
    if(opening||operation){
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      assert.deepEqual(await reading(),before,slug+" changed the opening question");
    }
    if(opening){
      const sequence=await page.evaluate(()=>window.openingPicture);
      assert.equal(await current.locator("[data-first-picture]").count(),0,slug+" still overlaps playback");
      assert.ok(!sequence.blank&&!sequence.early&&sequence.ready&&!sequence.lost&&!sequence.vanished,slug+" "+JSON.stringify(sequence));
    }
    assert.deepEqual(errors,[]);
    await capture(mode+"-ready");
    if(hash==="example-2"){
      await next.click();
      await page.locator("#guided-2 .question").waitFor();
    }
    console.log(engine,slug,chunk,missing,mode,"ok");
  }finally{
    gate.resolve();
    await page.close();
  }
}

// Run against the matching local export. Import the recovery copy first,
// without priming the browser's module cache from the normal picture.
async function compareModules(folder){
  const prefix="/_next/static/chunks/";
  const files=(await readdir(folder+prefix)).filter(name=>name.endsWith(".retry.js"));
  assert.ok(files.length);
  const page=await browser.newPage();
  const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  try{
    await page.goto(base+"/",{waitUntil:"networkidle"});
    const [recovery,normal]=await page.evaluate(async({root,files})=>{
      async function describe(file){
        const loaded=await import(root+file);
        // Include lesson keys for subject operation maps.
        return Object.entries(loaded).map(([name,value])=>[name,typeof value,
          name.startsWith("operations")?Object.keys(value).sort():[]]);
      }
      return [
        await Promise.all(files.map(describe)),
        await Promise.all(files.map(file=>describe(file.replace(/\.retry\.js$/,".js")))),
      ];
    },{root:base+prefix,files});
    assert.deepEqual(errors,[]);
    for(const [i,file] of files.entries()){
      assert.ok(recovery[i].length,file);
      assert.deepEqual(recovery[i],normal[i],file);
    }
    console.log(engine,files.length,"recovery modules match");
  }finally{await page.close();}
}

try{
  if(out)await mkdir(out,{recursive:true});
  if(env.MATHCANVAS_CLIENT)await compareModules(env.MATHCANVAS_CLIENT);
  for(const mode of ["slow","offline"]){
    await check("jr-linear-equation","","ConceptExplorer",mode);
    await check("m1-parabola-translation","","ParabolaExplorer",mode);
    await check("m1-interval-extrema","","VisualLessonExplorer",mode);
    await check("mc-complex-rotation","","VisualLessonExplorer",mode);
    await check("logarithm-base-change","","BaseChangeDiagram",mode);
    await check("circle-tangents","","Math2GeometryDiagram",mode);
    await check("ma-ceva","","MathAGeometryStructure",mode);
    await check("ma-sum-product","","MathACountingStructure",mode);
    await check("mb-sequence-terms","example-2","Sequences",mode);
    await check("mb-sequence-terms","basics","MathBSequenceStructure",mode);
    await check("mb-arithmetic","math-operation","operations-b",mode);
  }
  await check("mb-sequence-terms","example-2","Sequences","offline","sequence-steps");
  await check("mb-sequence-terms","basics","MathBSequenceStructure","offline","sequence-steps");
  await check("mb-arithmetic","math-operation","operations-b","offline","BCOperationDrawing");
}finally{
  await browser.close();
}
