import {createRequire} from 'node:module';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import filePath from 'node:path';
import assert from 'node:assert/strict';
const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const {devices,[engine]:driver}=require('playwright');
const executablePath=(engine==='chromium'?process.env.MATHCANVAS_CHROMIUM:undefined)??process.env.MATHCANVAS_BROWSER;
const staticMode=process.env.MATHCANVAS_STATIC==='1';
let server,base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000';
if(staticMode){
 const root=filePath.resolve('dist/client'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json','.svg':'image/svg+xml'};
 server=createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');assert.ok(url.pathname.startsWith('/Math-site/'));
   const file=filePath.resolve(root,decodeURIComponent(url.pathname.slice('/Math-site/'.length))||'index.html');assert.ok(file.startsWith(root+filePath.sep));
   const body=await readFile(file);
   res.writeHead(200,{'Content-Type':mime[filePath.extname(file)]||'application/octet-stream'}).end(body);
  }catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 base=`http://127.0.0.1:${server.address().port}/Math-site`;
}
const {loadContent}=await import('./content-module.mjs');
const {prerequisiteById}=await loadContent('prerequisite-checks');
const browser=await driver.launch({headless:true,executablePath});
const key='mathcanvas.math2.progress.v1',origin='m3-sequence-radical-limit-reciprocal-1-v1',variant='m3-sequence-radical-limit-reciprocal-3-v1';
const url=slug=>base+'/learn/'+slug+(staticMode?'.html':'');
const tag=(staticMode?'static':'dev')+(engine==='chromium'?'':'-'+engine);
const report=[];
try{
 await mkdir('outputs/prerequisites',{recursive:true});
 for(const width of [1100,390]){
  const mobile=engine==='webkit'&&width<700;
  const height=mobile?664:950;
  const context=await browser.newContext({...(mobile?devices['iPhone 13']:{}),viewport:{width,height},deviceScaleFactor:1,
    locale:'ja-JP',reducedMotion:'reduce'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());});
  page.on('requestfailed',r=>console.error('request failed:',r.url(),r.failure()));
  page.on('response',r=>{if(r.status()>=400)console.error('HTTP:',r.status(),r.url());});
  const records=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'{"attempts":[]}').attempts,key);
  const go=async path=>{const response=await page.goto(path,{waitUntil:'domcontentloaded'});assert.equal(response?.status(),200,path);};
  const inspect=async()=>{
   await page.evaluate(()=>document.fonts.ready);
   // Numeric-only repairs need not use KaTeX_Math. Still verify that the bundled
   // variable font is available; a shorter explanation must not fail that check.
   await page.evaluate(()=>Promise.all([document.fonts.load('16px KaTeX_Math','x'),document.fonts.load('16px KaTeX_Main','1')]));
   const state=await page.evaluate(()=>{
    // An invalid preload can be added by the client even when the HTML
    // contains valid style hints. Chromium and WebKit report it differently.
    const invalidPreloads=Array.from(document.querySelectorAll('link[rel~="preload"][as="stylesheet"]'),link=>link.href);
    const raw=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){const n=walker.currentNode;if(n.parentElement?.closest('script,style,.katex,title,desc'))continue;if(/\$|\\[a-zA-Z]+/.test(n.textContent))raw.push(n.textContent.slice(0,100));}
    return {invalidPreloads,raw,mathErrors:document.querySelectorAll('.math-error,.katex-error').length,overflow:document.documentElement.scrollWidth>innerWidth+1,fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)};
   });
   assert.deepEqual(state.invalidPreloads,[],page.url());
   assert.deepEqual(state.raw,[]);assert.equal(state.mathErrors,0);assert.equal(state.overflow,false);assert.deepEqual(errors,[]);
   assert.ok(state.fonts.includes('KaTeX_Main'));assert.ok(state.fonts.includes('KaTeX_Math'));return state;
  };
  const question=()=>page.locator('#return-question .question');
  const guide=()=>question().locator('.review-guide');
  const current=()=>guide().locator('.diagnostic-sequence');
  const answer=async(index)=>{
   if(index===null)await current().getByRole('button',{name:'解説を見る',exact:true}).click();
   else{await current().locator('.option').nth(index).click();await current().getByRole('button',{name:'確かめる',exact:true}).click();}
  };
  const openedAt=Date.now();
  await go(url('m3-sequence-radical-limit')+'?exercise='+origin+'#return-question');
  await question().getByRole('button',{name:'復習するところを探す',exact:true}).waitFor();
  const firstInteractiveMs=Date.now()-openedAt;
  await question().getByRole('button',{name:'復習するところを探す',exact:true}).click();
  assert.equal(await current().getAttribute('data-check-id'),'conjugate');
  // Check equal multiplication of numerator/denominator before the conjugate product.
  await answer(2);
  await inspect();
  await guide().screenshot({path:`outputs/prerequisites/conjugate-${tag}-${width}.png`,style:'.topbar{visibility:hidden!important}'});
  await current().getByRole('button',{name:'先に必要なところを確かめる',exact:true}).click();
  assert.equal(await current().getAttribute('data-check-id'),'rationalize-single');
  await answer(prerequisiteById.get('rationalize-single').correct);
  await current().getByRole('button',{name:'次の確認へ',exact:true}).click();
  for(const id of ['conjugate-product','expand-product','expand']){
   assert.equal(await current().getAttribute('data-check-id'),id);
   await answer(null);
   await current().getByRole('button',{name:'先に必要なところを確かめる',exact:true}).click();
  }
  assert.equal(await current().getAttribute('data-check-id'),'signed-product');
  // Going back must restore a completed unknown response, not a blank yet "passed" card.
  await current().getByRole('button',{name:'ひとつ前の確認へ',exact:true}).click();
  assert.equal(await current().getAttribute('data-check-id'),'expand');
  // Only the correct option remains on an unanswered card. A restored
  // parent must still be locked, unselected and marked for further work.
  assert.equal(await current().locator('.option').count(),1);
  assert.equal(await current().locator('.option.correct-option:disabled[aria-pressed="false"]').count(),1);
  assert.equal(await current().locator('.option[aria-pressed="true"]').count(),0);
  assert.equal(await current().locator('.review-check[data-result="unknown"] .note[role=status]').count(),1);
  await current().getByRole('button',{name:'先に必要なところを確かめる',exact:true}).click();
  await answer(null);await inspect();
  assert.ok((await records()).every(a=>a.outcome==='seen'));
  await current().locator('.review-recommendation a').click();await page.waitForLoadState('domcontentloaded');
  assert.match(page.url(),/jr-signed-product/);
  assert.equal(new URL(page.url()).searchParams.get('from'),origin);
  assert.equal(new URL(page.url()).searchParams.get('trail'),'conjugate,conjugate-product,expand-product,expand,signed-product');
  await page.locator('#targeted-review .repair-card').waitFor();
  assert.equal(await page.locator('#targeted-review .question').count(),0);
  assert.equal(await page.locator('#targeted-review .repair-exercise').count(),0);
  while(await page.locator('#targeted-review [data-part="idea"]').count()){
   await page.locator('#targeted-review button.step-next').click();
  }
  assert.match(await page.locator('#targeted-review [data-part="check"] .repair-exercise').innerText(),/計算しなさい/);
  await page.reload({waitUntil:'domcontentloaded'});await inspect();
  await page.locator('#targeted-review').screenshot({path:`outputs/prerequisites/junior-return-${tag}-${width}.png`,style:'.topbar{visibility:hidden!important}'});
  await page.locator('#targeted-review').getByRole('link',{name:/ひとつ前へ：/}).click();await page.waitForLoadState('domcontentloaded');
  assert.match(page.url(),/jr-like-terms/);
  assert.equal(new URL(page.url()).searchParams.get('trail'),'conjugate,conjugate-product,expand-product,expand');
  await page.getByRole('link',{name:'元の問題に戻る',exact:true}).click();await page.waitForLoadState('domcontentloaded');
  assert.equal(await question().getAttribute('data-question-id'),origin);

  // Correct probes and merely viewing a worked repair never create independent success.
  await question().getByRole('button',{name:'復習するところを探す',exact:true}).click();
  for(const id of ['conjugate','root-normalize','reciprocal-limit']){
   assert.equal(await current().getAttribute('data-check-id'),id);
   await answer(prerequisiteById.get(id).correct);
   await current().getByRole('button',{name:id==='reciprocal-limit'?'考え方を読む':'次の確認へ',exact:true}).click();
  }
  await inspect();
  await guide().screenshot({path:`outputs/prerequisites/limit-working-${tag}-${width}.png`,style:'.topbar{visibility:hidden!important}'});
  await guide().getByRole('button',{name:'閉じる',exact:true}).click();
  await question().getByRole('button',{name:'答え合わせ',exact:true}).click();
  if(await question().getByText('解説をまとめて読む',{exact:true}).count())await question().getByText('解説をまとめて読む',{exact:true}).click();
  await question().getByRole('button',{name:'説明で解けた',exact:true}).click();
  assert.ok((await records()).some(a=>a.outcome==='assisted'));assert.ok((await records()).every(a=>a.outcome!=='independent'));

  await go(url('m3-sequence-radical-limit')+'?exercise='+variant+'&reviewOf='+origin+'#return-question');
  await question().getByRole('button',{name:'復習するところを探す',exact:true}).click();
  const selected=current().locator('.option').nth(0);
  await selected.click();
  assert.equal(await selected.getAttribute('aria-pressed'),'true');
  await selected.click();  // Deselect to reveal the solution without submitting.
  assert.equal(await selected.getAttribute('aria-pressed'),'false');
  await answer(null);
  assert.equal(await current().locator('.review-check[data-result="unknown"] .note[role=status]').count(),1);
  await current().locator('.review-recommendation a').click();await page.waitForLoadState('domcontentloaded');
  assert.match(page.url(),/m1-rationalizing/);
  const target=page.locator('#targeted-review');
  await target.locator('.repair-card').waitFor();
  const last=Number(await target.getAttribute('data-last'));
  for(let i=0;i<last;i++)await target.locator('button.step-next').click();
  await target.getByRole('button',{name:'別の問題で確かめる',exact:true}).click();
  await page.locator('#targeted-review .question').waitFor();
  assert.match(await page.locator('#targeted-review .question').getAttribute('data-question-id'),/^m1-rationalizing-conjugate-/);
  assert.equal(new URL(page.url()).searchParams.get('fromReview'),origin);
  await inspect();
  await target.locator('.question .step-previous').click();
  await target.getByRole('link',{name:'元の問題に戻る',exact:true}).click();await page.waitForLoadState('domcontentloaded');
  assert.equal(await question().getAttribute('data-question-id'),variant);
  assert.equal(new URL(page.url()).searchParams.get('reviewOf'),origin);
  assert.equal(new URL(page.url()).searchParams.get('afterHelp'),'1');
  await question().getByRole('button',{name:'答え合わせ',exact:true}).click();
  const readAll=question().getByText('解説をまとめて読む',{exact:true});
  if(await readAll.count())await readAll.click();
  assert.equal(await question().getByRole('button',{name:'自力で解けた',exact:true}).count(),0);
  await question().getByRole('button',{name:'説明で解けた',exact:true}).click();
  assert.ok((await records()).some(a=>a.exerciseId===variant&&a.reviewOf===origin&&a.outcome==='assisted'));
  for(const trail of ['conjugate,conjugate','conjugate,log','unknown']){
   await go(url('m1-rationalizing')+'?from='+origin+'&trail='+encodeURIComponent(trail)+'#targeted-review');
   await page.locator('#return-question [data-question-id="'+origin+'"]').waitFor();
   assert.equal(new URL(page.url()).searchParams.get('afterHelp'),'1');
   assert.equal(await page.locator('#targeted-review').count(),0);
  }
  // A bookmark with an intact trail follows a moved supplement. The
  // obsolete lesson must not become the learner's next task.
  const pending="m3-domain-range-5-v1";
  const bookmark='?from='+pending+'&guide='+pending+'&queue=practice&trail=root-domain#targeted-review';
  await go(url("m1-square-roots")+bookmark);
  await page.locator('#targeted-review[data-probe="root-domain"] .repair-card').waitFor();
  assert.equal(page.url().split('?')[0],url("m1-domain-range"));
  assert.equal(new URL(page.url()).searchParams.get("queue"),"practice");
  await page.getByRole('link',{name:'元の問題に戻る',exact:true}).click();
  await page.locator('#return-question [data-question-id="'+pending+'"]').waitFor();
  assert.equal(new URL(page.url()).searchParams.get('afterHelp'),'1');
  assert.deepEqual(errors,[]);
  report.push({width,height,firstInteractiveMs,depth:5,wrongChoiceBranch:true,restoredParentAnswer:true,exactTargetPractice:true,reload:true,oneStepReturn:true,originalQuestionReturn:true,reviewAttribution:true,probesNotMastery:true,invalidPathsIgnored:true,retiredTrailReturn:true,movedTargetRestored:true,errors});
  await context.close();
 }
 await writeFile(`outputs/prerequisites/ui-${tag}.json`,JSON.stringify({engine,staticMode,report},null,2));
 console.log(JSON.stringify({engine,staticMode,report}));
}finally{await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}
