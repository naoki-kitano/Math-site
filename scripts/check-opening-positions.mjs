// In a production build, hold the actual picture script on every lesson
// that starts with a picture. Compare the typeset prompt before and after
// playback becomes available. Use a fresh context even for shared chunks.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,readdir,readFile,writeFile} from "node:fs/promises";
import {watchOpeningPicture} from "./picture-ready.mjs";

const env=process.env;
const base=(env.MATHCANVAS_CHECK_URL??"http://127.0.0.1:3013/Math-site").replace(/\/$/,"");
const root=(env.MATHCANVAS_CLIENT??"dist/client")+"/learn";
const engine=env.MATHCANVAS_ENGINE??"webkit";
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const reducedMotion=env.MATHCANVAS_REDUCED_MOTION??"no-preference";
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const warmFonts=env.MATHCANVAS_WARM_FONTS==="1";
const holdEntry=warmFonts||env.MATHCANVAS_HOLD_ENTRY==="1";
const retry=env.MATHCANVAS_RETRY_PICTURE==="1";
const output=env.MATHCANVAS_AUDIT_OUTPUT??"outputs/opening-pictures";
const selected=env.MATHCANVAS_SLUGS?.split(",");
const files=(await readdir(root)).filter(f=>f.endsWith(".html")&&(!selected||selected.includes(f.slice(0,-5))));
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const results=[];

async function measure(){
  await document.fonts.ready;
  await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done))));
  const pane=document.querySelector("#basics");
  const button=pane.querySelector("button.step-next");
  const slot=button.getBoundingClientRect();
  const top=Math.max(document.querySelector(".topbar").getBoundingClientRect().bottom,
    document.querySelector(".lesson-progress").getBoundingClientRect().bottom);
  const bottom=button.closest(".learning-step-controls").getBoundingClientRect().top;
  const again=pane.querySelector("button[data-picture-failure]");
  const target=again?.getBoundingClientRect();
  const recover=target&&target.right<=slot.left&&target.height>=44&&Math.abs(slot.y-target.y)<=1
    &&again.contains(document.elementFromPoint(target.x+target.width/2,target.y+target.height/2));
  const texts=[...pane.querySelectorAll([
    ".panel>h3",".formula-correspondence-readout>p:not([data-picture-loading])",".formula-correspondence .operation-captions>p",
    "[data-step-content]>.start-check",".visual-readout>p",".rotation-instruction",
    ".mathi-translation-formula",".concept-explorer .formula.display",
  ].join(","))].filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=="hidden");
  // The heading can fit while the bottom of a figure is behind the
  // controls. Check the whole step, including its visible diagram.
  const work=pane.querySelector("[data-step-content],.formula-correspondence-readout,.walkthrough-current").getBoundingClientRect();
  // A diagram may finish above the dock while the switch below it is
  // partly covered. Count its full tap area, including on a short screen.
  const switchBox=pane.querySelector("label.unit-reduced,label.formula-reduced")?.getBoundingClientRect();
  const covered=work.height>0?Math.max(0,top-work.top,work.bottom-bottom,
    switchBox?.height ? switchBox.bottom-bottom : 0):Infinity;
  const positions=texts.map(el=>{
    const {x,y,bottom:end}=el.getBoundingClientRect();
    return {x,y,text:el.textContent.trim(),hidden:Math.max(0,top-y,end-bottom)};
  });
  const frames=[...pane.querySelectorAll("[data-first-picture]")].filter(el=>
    [...el.children].some(child=>child.getBoundingClientRect().height>0));
  const visibleTimes=[...pane.querySelectorAll("[data-time]")].filter(el=>el.getBoundingClientRect().height>0);
  return {
    positions,covered,recover,scroll:window.scrollY,button:[slot.x,slot.y],
    ticks:[...pane.querySelectorAll(".focused-coordinate svg text")]
      .filter(el=>el.getBoundingClientRect().height>0).map(el=>el.textContent),
    pending:button.disabled,frames:frames.map(el=>el.dataset.firstPicture),
    times:visibleTimes.map(el=>Number(el.dataset.time)),overflow:document.documentElement.scrollWidth-innerWidth,
    running:frames.some(el=>el.getAnimations({subtree:true}).some(a=>a.playState==="running")),
    loading:window.openingPicture,
  };
}

async function check(file){
  const slug=file.slice(0,-5);
  const page=await browser.newPage({
    ...(width<760?devices["iPhone 13"]:{}),isMobile:width<760,hasTouch:width<760,
    viewport:{width,height},locale:"ja-JP",deviceScaleFactor:1,reducedMotion,
  });
  page.setDefaultTimeout(60000);
  const gate=Promise.withResolvers();
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(watchOpeningPicture);
  // Only defer execution of the asynchronous entry point. Keeping its
  // network request pending would also stall WebKit's font load event.
  if(holdEntry)await page.route(base+"/learn/"+file,async route=>{
    const response=await route.fetch();
    let html=await response.text();
    // With cached fonts the longest caption can already wrap when
    // the opening is positioned. Reproduce that order without relying
    // on cache timing, and keep the actual position calculation.
    if(warmFonts){
      const position=/(<script data-position-picture=""[^>]*>)([\s\S]*?)(<\/script>)/;
      assert.ok(position.test(html),"No opening position script found in "+file);
      html=html.replace(position,"$1window.positionWithFonts=()=>{$2}$3");
    }
    const script=/<script type="module" src="([^"]+)" id="_R_" async=""><\/script>/;
    const body=html.replace(script,'<script type="module" id="_R_">window.startLesson=()=>import("$1")</script>');
    assert.notEqual(html,body,"No client entry found in "+file);
    await route.fulfill({response,body});
  });
  await page.route(/\/\w+(?:Diagram|Structure|Explorer)-[\w-]+\.js$/,async route=>{
    await gate.promise;
    if(retry)await route.abort();
    else await route.continue();
  });
  const capture=label=>env.MATHCANVAS_SCREENSHOTS?
    page.screenshot({path:env.MATHCANVAS_SCREENSHOTS+"/"+slug+"-"+label+".png"}):undefined;
  try{
    await page.goto(base+"/learn/"+file,{waitUntil:holdEntry?"load":"domcontentloaded"});
    let first;
    if(holdEntry){
      await page.locator("main[data-resolving-lesson] #basics [data-picture-loading]").waitFor();
      if(warmFonts)await page.evaluate(async()=>{
        await document.fonts.ready;
        window.positionWithFonts();
      });
      first=await page.evaluate(measure);
      await page.evaluate(()=>{void window.startLesson()});
    }
    await page.locator("main:not([data-resolving-lesson]) #basics [data-picture-loading]").waitFor();
    const before=await page.evaluate(measure);
    await capture("before");
    gate.resolve();
    let failed;
    if(retry){
      const button=page.locator("#basics").getByRole("button",{name:"図を再読み込み"});
      await button.waitFor();
      failed=await page.evaluate(measure);
      await capture("failed");
      await button.click();
      await button.waitFor({state:"detached"});
    }
    await page.locator("#basics button.step-next:enabled").waitFor();
    const after=await page.evaluate(measure);
    await capture("after");
    const states=failed?[before,failed,after]:[before,after];
    if(first)states.unshift(first);
    const same=before.positions.length>1&&states.every(state=>
      state.positions.length===before.positions.length&&before.positions.every(({text},i)=>text===state.positions[i].text));
    const shift=same?Math.max(...states.flatMap(state=>before.positions.flatMap(({x,y},i)=>
      [Math.abs(state.positions[i].x-x),Math.abs(state.positions[i].y-y)]))):null;
    const hidden=Math.max(...states.flatMap(state=>[state.covered,...state.positions.map(p=>p.hidden)]));
    const moved=Math.max(...states.flatMap(state=>before.button.map((v,i)=>Math.abs(v-state.button[i]))));
    const mode=reducedMotion==="reduce"?"still":"start";
    const {ready,early,blank,lost,vanished}=after.loading;
    const correct=(!first||first.pending&&first.frames.length===1&&!first.running)
      &&before.frames.length===1&&[mode,"both"].includes(before.frames[0])&&!before.running
      &&before.pending&&!after.pending&&!after.frames.length&&ready&&!early&&!blank&&!lost&&!vanished
      &&(before.frames[0]!=="start"||before.times.every(t=>t===0))
      &&(!retry||failed.recover&&!failed.pending&&failed.frames.length===1)
      &&states.every(state=>JSON.stringify(before.ticks)===JSON.stringify(state.ticks)&&state.overflow<=1)
      &&same&&shift<=1&&hidden<=1&&moved<=1&&!errors.length;
    const result={slug,shift,hidden,moved,correct,first,before,failed,after,errors};
    results.push(result);
    if(!correct)console.error(slug,{same,shift,hidden,moved,retry:failed?.recover,loading:after.loading,frames:before.frames,running:before.running});
  }finally{gate.resolve();await page.close();}
}

try{
  await mkdir(output,{recursive:true});
  if(env.MATHCANVAS_SCREENSHOTS)await mkdir(env.MATHCANVAS_SCREENSHOTS,{recursive:true});
  for(const file of files){
    if(!(await readFile(root+"/"+file,"utf8")).includes("data-picture-loading="))continue;
    await check(file);
    if(results.length%20===0)console.log(results.length,"opening pictures");
  }
  await writeFile(output+"/openings.json",JSON.stringify({engine,width,height,reducedMotion,holdEntry,warmFonts,retry,results}));
  const bad=results.filter(row=>!row.correct);
  console.log(engine,width,height,reducedMotion,retry,results.length,"opening pictures,",bad.length,"issues");
  assert.ok(results.length);
  if(selected)assert.equal(results.length,selected.length);
  assert.deepEqual(bad.map(row=>row.slug),[]);
}finally{await browser.close();}
