// Compare two local Pages artifacts. No remote requests or real pupil records.
// MATHCANVAS_COMPARE_CLIENT=/path/to/old/dist/client node scripts/measure-study-start.mjs
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {createServer} from "node:http";
import path from "node:path";
import {gzipSync} from "node:zlib";
import assert from "node:assert/strict";
import {entryAssets,waitForEntry} from "./entry-assets.mjs";

const env=process.env;
const {chromium}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const count=Number(env.MATHCANVAS_RUNS??5),mbps=Number(env.MATHCANVAS_MBPS??10);
assert.ok(Number.isInteger(count)&&count>0&&mbps>=0);
const scenarios=env.MATHCANVAS_SLUGS?.split(",")??["jr-signed-add","logarithm-base-change","m3-trigonometric-limits","ma-posterior-probability","review","retry"];
const origin="m3-sequence-radical-limit-reciprocal-1-v1";
const variant="m3-sequence-radical-limit-reciprocal-3-v1";
const route=slug=>slug==="review"?"/review.html":slug==="retry"
  ?"/learn/m3-sequence-radical-limit.html?exercise="+variant+"&reviewOf="+origin+"#return-question"
  :"/learn/"+slug+".html";
const mime={".js":"text/javascript",".css":"text/css",".html":"text/html",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".ico":"image/x-icon"};
async function local(folder){
  const root=path.resolve(folder),files=new Map();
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
        ...(useGzip?{"content-encoding":"gzip"}:{})}).end(data);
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
  // Isolate both the HTTP cache and CDP network throttling between pairs.
  const browser=await chromium.launch({executablePath:env.MATHCANVAS_CHROMIUM??env.MATHCANVAS_BROWSER});
  const page=await browser.newPage({viewport:{width:390,height:844},locale:"ja-JP",reducedMotion:"reduce"});
  page.setDefaultTimeout(30000);
  const errors=[],pending=new Set();
  page.on("request",req=>pending.add(req));
  page.on("requestfinished",req=>pending.delete(req));
  page.on("requestfailed",req=>{
    pending.delete(req);
    errors.push(req.url()+" "+req.failure()?.errorText);
  });
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400)errors.push(r.url());});
  await page.addInitScript(observe,{slug,origin});
  const cdp=await page.context().newCDPSession(page);
  if(mbps)await cdp.send("Network.emulateNetworkConditions",{
    offline:false,latency:40,downloadThroughput:mbps*125000,uploadThroughput:mbps*125000,
  });
  try{
    for(const visit of ["cold","repeat"]){
      if(env.MATHCANVAS_TRACE)console.error(build,slug,visit);
      try{
        if(visit==="cold")await page.goto(sources.get(build).url+route(slug),{waitUntil:"domcontentloaded"});
        else await page.reload({waitUntil:"domcontentloaded"});
        await page.waitForFunction(()=>window.firstControl);
        await waitForEntry(page,sources.get(build).preloads.get(slug));
      }catch(error){
        console.error(build,slug,visit,errors,[...pending].map(req=>req.url()),
          await page.evaluate(()=>document.body?.innerText.slice(0,300)).catch(()=>"Page unavailable"));
        throw error;
      }
      const row=await page.evaluate(()=>{
        const resources=performance.getEntriesByType("resource");
        const assets=resources.filter(f=>/\.js$/.test(f.name));
        const sum=items=>items.reduce((v,f)=>v+(f.transferSize?f.encodedBodySize:0),0);
        return {...window.firstControl,documentBytes:performance.getEntriesByType("navigation")[0].encodedBodySize,
          jsBytes:sum(assets),allResourceBytes:sum(resources),files:assets.length,
          overflow:document.documentElement.scrollWidth>window.innerWidth+1};
      });
      assert.ok(!row.overflow,slug+" overflows");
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
      const values=rows.map(r=>r[key]).sort((a,b)=>a-b);
      return (values[Math.floor((count-1)/2)]+values[Math.floor(count/2)])/2;
    }
    summary.push({build,slug,visit,ms:median("ms"),pictureWaitMs:median("pictureWaitMs"),openMs:rows[0].openMs===undefined?undefined:median("openMs"),
      js:median("jsBytes"),total:median("documentBytes")+median("allResourceBytes")});
  }
  console.log(JSON.stringify({count,mbps,latencyMs:mbps?40:0,summary,results},null,2));
}finally{
  for(const source of sources.values())source.server.close();
}
