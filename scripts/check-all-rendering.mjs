import {installPictureWait,watchOpeningPicture} from "./picture-ready.mjs";
import {createRequire} from 'node:module';
import {mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import filePath from 'node:path';
import assert from 'node:assert/strict';
const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const launch=process.env.MATHCANVAS_BROWSER?{executablePath:process.env.MATHCANVAS_BROWSER}:engine==='chromium'?{channel:'msedge'}:{};
const output=process.env.MATHCANVAS_AUDIT_OUTPUT??'outputs/site-audit';
let server,base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000';
if(!process.env.MATHCANVAS_CHECK_URL){
 const root=filePath.resolve('dist/client'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json','.svg':'image/svg+xml'};
 server=createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');
   assert.ok(url.pathname.startsWith('/Math-site/'));
   const file=filePath.resolve(root,decodeURIComponent(url.pathname.slice('/Math-site/'.length))||'index.html');
   assert.ok(file.startsWith(root+filePath.sep));
   const contents=await readFile(file);
   res.writeHead(200,{'Content-Type':mime[filePath.extname(file)]||'application/octet-stream'}).end(contents);
  }catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 base=`http://127.0.0.1:${server.address().port}/Math-site`;
}
const browser=await require('playwright')[engine].launch({...launch,headless:true});

const subjectRoutes=['/junior','/math-one','/math-a','/math-two','/math-b','/math-three','/math-c'];
const files=await readdir('dist/client/learn');
const lessonPaths=new Set(files.filter(name=>name.endsWith('.html')).map(name=>'/learn/'+name.slice(0,-5)));
assert.ok(lessonPaths.size>0,'The Pages build must contain lessons');
const routes=['/',...subjectRoutes,'/review','/record',...lessonPaths];
const widths=(process.env.MATHCANVAS_WIDTHS??'1100,390').split(',').map(Number);
const jobs=widths.flatMap(width=>routes.map(path=>({path,width})));
const results=[];let cursor=0;
try{
 await mkdir(output,{recursive:true});
 await Promise.all(Array.from({length:Number(process.env.MATHCANVAS_WORKERS??3)},async()=>{
  const mobile=engine==='webkit'&&widths.every(width=>width<=600);
  const page=await browser.newPage({isMobile:mobile,hasTouch:mobile});let errors=[],failedAssets=[];
  await page.addInitScript(installPictureWait);
  await page.addInitScript(watchOpeningPicture);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());});
  page.on('response',r=>{if(r.status()>=400&&['stylesheet','script','font'].includes(r.request().resourceType()))failedAssets.push(r.url());});
  while(cursor<jobs.length){
   const {path,width}=jobs[cursor++];errors=[];failedAssets=[];
   try{
    await page.setViewportSize({width,height:width===320?568:width===390?844:900});
    const response=await page.goto(base+path+(path==='/'?'':'.html'),{waitUntil:'load',timeout:60000});
    if(lessonPaths.has(path)){
     await page.locator('main:not([data-resolving-lesson]) .task-pane:visible').first().waitFor();
     await page.locator('.task-pane:visible .step-next:visible').first().waitFor();
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    }
    // Some lessons initially show only prose; their formulas are in closed details.
    // Explicitly test the bundled font rather than assuming it was already used.
    await page.evaluate(async()=>{await window.waitForVisiblePictures();await document.fonts.load('16px KaTeX_Main','1');await document.fonts.ready;});
    const state=await page.evaluate(()=>{
     const raw=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
     while(walker.nextNode()){
      const n=walker.currentNode;
      if(n.parentElement?.closest('script,style,.katex,title,desc'))continue;
      if(/\$|\\[a-zA-Z]+/.test(n.textContent))raw.push(n.textContent.slice(0,120));
     }
     return {raw,mathErrors:document.querySelectorAll('.math-error,.katex-error').length,overflow:document.documentElement.scrollWidth>innerWidth+1,formulas:document.querySelectorAll('.katex').length,font:[...document.fonts].some(f=>f.family==='KaTeX_Main'&&f.status==='loaded'),mathFont:[...document.fonts].some(f=>f.family==='KaTeX_Math'&&f.status==='loaded'),needsMathFont:[...document.querySelectorAll('.mathnormal')].some(n=>n.checkVisibility()&&getComputedStyle(n).fontFamily.includes('KaTeX_Math'))};
    });
    if(lessonPaths.has(path)){
     state.title=await page.locator('h1').innerText();
     // The status may be shorter than one frame with a primed cache.
     // Read the initial markup to know which panes need a real picture.
     const html=await readFile('dist/client'+path+'.html','utf8');
     state.opening=await page.evaluate(()=>window.openingPicture);
     state.opening.expected=html.includes('data-picture-loading=');
     state.panes=await page.locator('.task-pane:visible').count();
     state.primary=await page.locator('.task-pane:visible .step-next:visible').evaluateAll(controls=>{
       if(controls.length!==1)return false;
       const [button]=controls,r=button.getBoundingClientRect();
       return !button.disabled&&r.top>=0&&r.bottom<=innerHeight+1&&button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
     });
    }
    if(subjectRoutes.includes(path)){
     state.listed=await page.locator('.lesson-tile').evaluateAll(tiles=>tiles.map(tile=>({
      path:'/learn/'+tile.querySelector('a').pathname.split('/').at(-1).replace(/\.html$/,''),
      title:tile.querySelector('h3').innerText,
     })));
    }
    const correctLesson=!lessonPaths.has(path)||(state.panes===1&&state.primary&&!!state.title
      &&(!state.opening.expected||state.opening.ready)
      &&(!state.opening.expected||!state.opening.blank)&&!state.opening.lost&&!state.opening.early&&!state.opening.vanished);
    const fitsWidth=await page.evaluate(expected=>document.documentElement.scrollWidth<=expected+1,width);
    const ok=correctLesson&&fitsWidth&&response.status()===200&&!state.raw.length&&!state.mathErrors&&!state.overflow&&!errors.length&&!failedAssets.length&&(!state.formulas||state.font)&&(!state.needsMathFont||state.mathFont);
    results.push({path,width,status:response.status(),...state,errors:[...errors],failedAssets:[...failedAssets],ok});
   }catch(e){results.push({path,width,ok:false,error:String(e)});}
   if(!results.at(-1).ok)console.error('Rendering failure',path,width,results.at(-1).opening??results.at(-1).error);
   if(results.length%50===0)console.log(JSON.stringify({checked:results.length,total:jobs.length,failures:results.filter(r=>!r.ok).length}));
  }
  await page.close();
 }));
 await writeFile(output+'/render-audit.json',JSON.stringify(results,null,2));
 for(const width of widths){
  const listed=results.filter(result=>result.width===width&&result.listed).flatMap(result=>result.listed);
  assert.deepEqual(listed.map(card=>card.path).sort(),[...lessonPaths].sort(),'Subject indexes link to each lesson exactly once at '+width+'px');
  const titles=new Map(listed.map(card=>[card.path,card.title]));
  for(const result of results.filter(item=>item.width===width&&lessonPaths.has(item.path))){
   assert.equal(result.title,titles.get(result.path),result.path+' opens the lesson named on its card');
  }
 }
 console.log(JSON.stringify({checked:results.length,failures:results.filter(r=>!r.ok)}));
 assert.ok(results.every(r=>r.ok),'See '+filePath.join(output,'render-audit.json'));
}finally{await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}
