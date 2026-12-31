// Compare two local Pages artifacts. No remote requests or real pupil records.
// MATHCANVAS_COMPARE_CLIENT=/path/to/old/dist/client node scripts/measure-study-start.mjs
// MATHCANVAS_NETWORK=server sends paced responses in both Chromium and WebKit.
// MATHCANVAS_ENGINE=webkit uses Playwright's iPhone 13 profile.
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {createServer} from "node:http";
import {setTimeout as delay} from "node:timers/promises";
import path from "node:path";
import {gzipSync} from "node:zlib";
import assert from "node:assert/strict";
import {entryAssets,waitForEntry} from "./entry-assets.mjs";

const env=process.env;
const engine=env.MATHCANVAS_ENGINE??"chromium";
assert.ok(["chromium","webkit"].includes(engine),"Choose chromium or webkit");
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const network=env.MATHCANVAS_NETWORK??(engine==="webkit"?"server":"cdp");
assert.ok(network==="server"||(engine==="chromium"&&network==="cdp"),"CDP is Chromium-only. Use MATHCANVAS_NETWORK=server for WebKit.");
const count=Number(env.MATHCANVAS_RUNS??5),mbps=Number(env.MATHCANVAS_MBPS??10);
assert.ok(Number.isInteger(count)&&count>0&&Number.isFinite(mbps)&&mbps>=0);
const scenarios=env.MATHCANVAS_SLUGS?.split(",")??["jr-signed-add","logarithm-base-change","m3-trigonometric-limits","ma-posterior-probability","review","retry"];
const origin="m3-sequence-radical-limit-reciprocal-1-v1";
const variant="m3-sequence-radical-limit-reciprocal-3-v1";
const route=slug=>slug==="review"?"/review.html":slug==="retry"
  ?"/learn/m3-sequence-radical-limit.html?exercise="+variant+"&reviewOf="+origin+"#return-question"
  :"/learn/"+slug+".html";
const mime={".js":"text/javascript",".css":"text/css",".html":"text/html",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".ico":"image/x-icon"};
// Share a single download allowance across simultaneous responses. Each turn
// sends up to 8 KiB of the already compressed body. This is a separate test
// from CDP: it bounds downloads only, not requests, headers or CPU time.
function sender(){
  if(network!=="server"||!mbps)return (res,data)=>res.end(data);
  const queue=[];
  let busy=false;
  return async(res,data)=>{
    await delay(40);
    queue.push({res,data});
    if(busy)return;
    busy=true;
    while(queue.length){
      const item=queue.shift();
      if(item.res.destroyed)continue;
      const chunk=item.data.subarray(0,8192);
      await delay(Math.ceil(chunk.length/(mbps*125)));
      if(item.res.destroyed)continue;
      if(chunk.length===item.data.length)item.res.end(chunk);
      else{
        item.res.write(chunk);
        item.data=item.data.subarray(chunk.length);
        queue.push(item);
      }
    }
    busy=false;
  };
}

async function local(folder){
  const root=path.resolve(folder),files=new Map();
  const send=sender();
  const preloads=await entryAssets(root,scenarios.filter(s=>s!=="retry"&&s!=="review"));
  const server=createServer(async(req,res)=>{
    try{
      const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
      assert.ok(pathname.startsWith("/Math-site/"));
      const file=path.resolve(root,pathname.slice(11)||"index.html");
      assert.ok(file.startsWith(root+path.sep));
      const ext=path.extname(file);
      const useGzip=[".html",".js",".css",".json",".svg"].includes(ext);
      if(!files.has(file)){
        const raw=await readFile(file);
        files.set(file,useGzip?gzipSync(raw):raw);
      }
      const data=files.get(file);
      res.writeHead(200,{"content-type":mime[ext]??"application/octet-stream","content-length":data.length,
        "cache-control":ext===".html"?"no-store":"public, max-age=86400",
        ...(useGzip?{"content-encoding":"gzip"}:{})});
      await send(res,data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  return {server,preloads,url:"http://127.0.0.1:"+server.address().port+"/Math-site"};
}

// Record a painted, enabled button with an attached React handler. Capturing
// the timestamp in the document excludes the poll interval of the test runner.
function observe({slug,origin}){
  if(slug==="review"&&!localStorage.getItem("mathcanvas.math2.progress.v1")){
    const attempt={id:"earlier",exerciseId:origin,at:Date.now()-3*86400000,method:"self",outcome:"independent"};
    localStorage.setItem("mathcanvas.math2.progress.v1",JSON.stringify({version:1,attempts:[attempt]}));
  }
  const selector=slug==="review"?".review-start button":slug==="retry"?"#return-question button":".task-pane:not([hidden]) button.step-next";
  const awake=element=>Object.keys(element).some(k=>k.startsWith("__reactProps$")&&typeof element[k].onClick==="function");
  // Report time spent waiting for a drawing after the visible button
  // already has its handler. Count zero when no such frame was painted.
  let waitingSince;
  const visible=node=>node.getClientRects().length&&awake(node);
  function inspect(){
    const button=[...document.querySelectorAll(selector)].find(node=>visible(node)&&(slug!=="retry"||node.getAttribute("aria-label")==="復習するところを探す"));
    if(!button)return requestAnimationFrame(inspect);
    const ms=Math.round(performance.now());
    if(button.disabled){
      const pane=button.closest(".task-pane");
      if(pane&&[...pane.querySelectorAll("[data-picture-loading]")].some(el=>el.getClientRects().length)){
        waitingSince??=ms;
      }
      return requestAnimationFrame(inspect);
    }
    const rect=button.getBoundingClientRect();
    window.firstControl={ms,pictureWaitMs:ms-(waitingSince??ms),top:Math.round(rect.top),bottom:Math.round(rect.bottom),label:button.textContent};
  }
  requestAnimationFrame(inspect);
}

const sources=new Map(),results=[];
async function run(build,slug,round){
  // Only a cold visit and its own reload share the browser's HTTP cache.
  const executablePath=engine==="chromium"?env.MATHCANVAS_CHROMIUM??env.MATHCANVAS_BROWSER:env.MATHCANVAS_BROWSER;
  const browser=await driver.launch({executablePath});
  const page=await browser.newPage({...(engine==="webkit"?devices["iPhone 13"]:{}),deviceScaleFactor:1,
    viewport:{width:390,height:844},locale:"ja-JP",reducedMotion:"reduce"});
  page.setDefaultTimeout(30000);
  const errors=[],pending=new Set(),received=new Set();
  page.on("request",req=>pending.add(req));
  page.on("requestfinished",req=>{
    pending.delete(req);
    received.add(new URL(req.url()).pathname);
  });
  page.on("requestfailed",req=>{
    pending.delete(req);
    errors.push(req.url()+" "+req.failure()?.errorText);
  });
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400)errors.push(r.url());});
  await page.addInitScript(observe,{slug,origin});
  try{
    if(network==="cdp"&&mbps){
      const cdp=await page.context().newCDPSession(page);
      await cdp.send("Network.emulateNetworkConditions",{
        offline:false,latency:40,downloadThroughput:mbps*125000,uploadThroughput:mbps*125000,
      });
    }
    const required=sources.get(build).preloads.get(slug)??[];
    for(const visit of ["cold","repeat"]){
      if(env.MATHCANVAS_TRACE)console.error(build,slug,visit);
      try{
        if(visit==="cold")await page.goto(sources.get(build).url+route(slug),{waitUntil:"domcontentloaded"});
        else await page.reload({waitUntil:"domcontentloaded"});
        await page.waitForFunction(()=>window.firstControl);
        // WebKit can report networkidle before a late preloaded lesson file
        // arrives. Do not let the reload cancel that request. firstControl
        // has already captured the elapsed time, independent of this wait.
        await waitForEntry(page,engine==="webkit"?[]:required);
        if(engine==="webkit"){
          const missing=()=>required.filter(file=>!received.has(file));
          const limit=Date.now()+20000;
          while(pending.size||missing().length){
            if(Date.now()>=limit)throw Error("Unfinished lesson files: "+missing().join(", "));
            await delay(50);
          }
        }
      }catch(error){
        console.error(build,slug,visit,errors,[...pending].map(req=>req.url()),
          await page.evaluate(()=>document.body?.innerText.slice(0,300)).catch(()=>"Page unavailable"));
        throw error;
      }
      const row=await page.evaluate(()=>{
        const resources=performance.getEntriesByType("resource");
        const assets=resources.filter(f=>/\.js$/.test(f.name));
        // A missing size API is not evidence of a cache hit.
        const sum=items=>items.every(f=>Number.isFinite(f.transferSize)&&Number.isFinite(f.encodedBodySize))
          ?items.reduce((v,f)=>v+(f.transferSize?f.encodedBodySize:0),0):null;
        const documentBytes=performance.getEntriesByType("navigation")[0]?.encodedBodySize??null;
        const allResourceBytes=sum(resources);
        return {...window.firstControl,documentBytes,allResourceBytes,jsBytes:sum(assets),files:assets.length,
          totalBytes:documentBytes===null||allResourceBytes===null?null:documentBytes+allResourceBytes,
          overflow:document.documentElement.scrollWidth>window.innerWidth+1};
      });
      assert.ok(!row.overflow,slug+" overflows");
      assert.ok(row.top>=0&&row.bottom<=844,slug+" control outside viewport");
      if(slug==="review"||slug==="retry"){
        const next=slug==="review"?".review-session .question":'#return-question [data-check-id="conjugate"]';
        row.openMs=await page.evaluate(({slug,next})=>new Promise(resolve=>{
          const control=slug==="review"?document.querySelector(".review-start button"):
            [...document.querySelectorAll("#return-question button")].find(node=>node.getAttribute("aria-label")==="復習するところを探す");
          const t=performance.now();
          control.click();
          function frame(){
            const shown=document.querySelector(next);
            if(shown?.getClientRects().length)resolve(Math.round(performance.now()-t));
            else if(performance.now()-t>5000)resolve(-1);
            else requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        }),{slug,next});
        assert.ok(row.openMs>=0,slug+" did not open");
      }
      assert.deepEqual(errors,[]);
      results.push({build,slug,round,visit,...row});
    }
  }finally{await browser.close();}
}
try{
  if(env.MATHCANVAS_COMPARE_CLIENT)sources.set("before",await local(env.MATHCANVAS_COMPARE_CLIENT));
  sources.set("after",await local(env.MATHCANVAS_CLIENT??"dist/client"));
  for(let round=0;round<count;round++){
    const order=[...sources.keys()];
    if(round%2)order.reverse();
    for(const slug of scenarios)for(const build of order)await run(build,slug,round);
    console.error("Measured",round+1,"of",count);
  }
  const summary=[];
  for(const slug of scenarios)for(const visit of ["cold","repeat"])for(const build of sources.keys()){
    const rows=results.filter(r=>r.slug===slug&&r.visit===visit&&r.build===build);
    function median(key){
      if(rows.some(r=>r[key]===null))return null;
      const values=rows.map(r=>r[key]).sort((a,b)=>a-b);
      return (values[Math.floor((count-1)/2)]+values[Math.floor(count/2)])/2;
    }
    summary.push({build,slug,visit,ms:median("ms"),pictureWaitMs:median("pictureWaitMs"),openMs:rows[0].openMs===undefined?undefined:median("openMs"),
      js:median("jsBytes"),total:median("totalBytes")});
  }
  console.log(JSON.stringify({count,engine,network:mbps?network:"none",mbps,latencyMs:mbps?40:0,summary,results},null,2));
}finally{
  for(const source of sources.values())source.server.close();
}
