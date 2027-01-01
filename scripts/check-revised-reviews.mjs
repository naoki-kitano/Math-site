// Import a test backup through the actual file picker, use both review routes
// and export again. No real student's history is needed.
import assert from "node:assert/strict";
import {mkdir,readFile} from "node:fs/promises";
import {createRequire} from "node:module";
import {loadContent} from "./content-module.mjs";

const env=process.env;
const engine=env.MATHCANVAS_ENGINE??"chromium";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3013/Math-site").replace(/\/$/,"");
const ext=env.MATHCANVAS_STATIC==="1"?".html":"";
const out=env.MATHCANVAS_SCREENSHOTS;
const {STORAGE_KEY}=await loadContent("../lib/progress-key");
const {assessmentRevisions}=await loadContent("assessment-revisions");
const {exerciseById}=await loadContent("lessons");
const legacy=(exerciseId,i=0)=>({
  id:"before-"+i,exerciseId,at:Date.now()-86400000*5+i,method:exerciseById[exerciseId].kind==="paper"?"self":"auto",outcome:"independent",
});
const browser=await createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright")[engine]
  .launch({executablePath:env.MATHCANVAS_BROWSER});
const square="m1-quadratics-check-m1-completing-square-integer-completion-1-v1";
const axis="chapter-seven-check-practice-axis-split-1-v1";
const sibling="area-with-axis-practice-axis-split-1-v1";
const file=attempts=>({name:"records.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify({version:1,attempts}))});

try{
  if(out)await mkdir(out,{recursive:true});
  for(const [width,height] of [[320,568],[390,664],[1100,800]]){
    const mobile=width<700;
    const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,
      reducedMotion:"reduce",locale:"ja-JP"});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("response",res=>{if(res.status()>=400)errors.push(res.url());});
    page.setDefaultTimeout(15000);
    const row=id=>page.locator("#record-"+id);
    const hub=async(kind="review")=>{
      await page.goto(base+"/"+kind+ext);
      await page.locator(".review-hub :is(.review-start,.empty)").waitFor();
    };
    const wait=async name=>{
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      });
      assert.equal(await page.locator(".math-error").count(),0,name);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,name);
      assert.deepEqual(errors,[],name);
      if(out&&name)await page.screenshot({path:`${out}/${engine}-revision-${width}-${name}.png`});
    };
    const stored=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts,STORAGE_KEY);
    const seed=async attempts=>page.evaluate(([key,attempts])=>localStorage.setItem(key,JSON.stringify({version:1,attempts})),[STORAGE_KEY,attempts]);
    const exportRecord=async()=>{
      const download=page.waitForEvent("download");
      await page.getByRole("button",{name:"記録を書き出す",exact:true}).click();
      const path=await (await download).path();
      assert.ok(path);
      return JSON.parse(await readFile(path,"utf8"));
    };
    const current=id=>page.locator(`.review-session [data-question-id="${id}"]`);
    const start=async id=>{
      await page.locator(".review-start button").click();
      await current(id).waitFor();
      assert.equal(await current(id).locator(".feedback").count(),0);
      await wait("start");
    };
    const solve=async (id,hint)=>{
      const panel=current(id);
      if(hint)await panel.getByRole("button",{name:"ヒント",exact:true}).click();
      for(let i=0;i<10;i++){
        const action=panel.locator(".step-next:visible");
        const label=await action.innerText();
        if(i>0)await wait((hint?"assisted":"independent")+i);
        if(label.endsWith("解けた")){
          assert.equal(label,hint?"説明で解けた":"自力で解けた");
          await action.click();
          await page.locator(".review-hub :is(.empty,.review-start)").waitFor();
          return;
        }
        await action.click();
      }
      throw Error("No final judgment for "+id);
    };

    const old=[legacy(square)];
    await hub("record");
    await page.locator("#backup-file").setInputFiles(file(old));
    await row(square).waitFor();
    await row(square).scrollIntoViewIfNeeded();
    assert.match(await row(square).innerText(),/改訂前に自力で正解/);
    assert.doesNotMatch(await row(square).innerText(),/次の確認|別の問題/);
    assert.equal(await row(square).getByRole("button",{name:"新しい問いを解く"}).count(),1);
    await wait("imported");
    assert.deepEqual(await stored(),old);
    await hub();
    await start(square);
    await solve(square,true);
    assert.match(await row(square).innerText(),/もう一度/);
    assert.equal((await stored()).at(-1).outcome,"assisted");
    await start(square);
    await solve(square,false);
    assert.equal(await page.locator(".record-row").count(),0);
    const actual=await stored();
    assert.equal(actual.length,3);
    assert.deepEqual(actual[0],old[0]);
    assert.deepEqual(actual.slice(1).map(a=>[a.exerciseId,a.outcome,a.edition]),[[square,"assisted",2],[square,"independent",2]]);
    await hub("record");
    assert.match(await row(square).innerText(),/次の確認/);
    const saved=await exportRecord();
    assert.deepEqual(saved,{version:1,attempts:actual});
    await page.locator("#backup-file").setInputFiles(file(saved.attempts));
    await page.getByText(/記録を追加しました/).waitFor();
    assert.deepEqual(await stored(),actual);

    const both=[legacy(axis),legacy(sibling,1)];
    await seed(both);
    await hub();
    assert.equal(await page.locator(".record-row").count(),1);
    await row(axis).getByRole("button",{name:"新しい問いを解く"}).click();
    await current(axis).waitFor();
    await current(axis).getByRole("button",{name:"ヒント",exact:true}).click();
    await page.locator(".review-leave").click();
    await row(axis).waitFor();
    assert.equal((await stored()).at(-1).outcome,"seen");
    await start(axis);
    await solve(axis,false);
    assert.equal(await page.locator(".record-row").count(),0);
    await hub("record");
    assert.equal(await page.locator(".record-row").count(),2);
    assert.match(await row(sibling).innerText(),/別の問題で確認済み/);
    assert.doesNotMatch(await row(sibling).innerText(),/1970/);
    await wait("once");

    const all=assessmentRevisions.map(({target},i)=>legacy(target,i));
    // A full, pre-edition file must work through the import form and come
    // back unchanged, including the original dates and absence of a stamp.
    await seed([]);
    await hub("record");
    await page.locator("#backup-file").setInputFiles(file(all));
    await page.getByText(/記録を追加しました/).waitFor();
    await page.locator(".review-start").waitFor();
    assert.deepEqual(await stored(),all);
    assert.deepEqual(await exportRecord(),{version:1,attempts:all});
    await hub();
    const ids=[];
    for(let i=0;i<Math.ceil(all.length/10);i++){
      await page.locator(".review-start").waitFor();
      await wait();
      const entries=page.locator(".record-row");
      // At 390 px the +4 of a proposed square used to break between
      // the sign and the number. Inspect the painted line, not the TeX.
      const split=await entries.locator(".record-prompt p .formula").evaluateAll(nodes=>{
        const compact=["(x-5)^2+4","x=0","P(X=2)","x+6=9","\\angle C=65^\\circ"];
        return nodes.filter(node=>compact.includes(node.dataset.tex)&&
          [...node.getClientRects()].filter(rect=>rect.width>0).length!==1).map(node=>node.dataset.tex);
      });
      assert.deepEqual(split,[],"Split short formula at "+width);
      ids.push(...await entries.evaluateAll(els=>els.map(el=>el.id.slice(7))));
      assert.equal(await entries.getByText("新しい問いを解く",{exact:true}).count(),await entries.count());
      if(ids.length<all.length)await page.getByRole("button",{name:"次の10問"}).click();
    }
    assert.deepEqual(ids,all.map(a=>a.exerciseId));
    assert.deepEqual(await stored(),all);
    await page.close();
    console.log(engine,width,"import, assistance, self-check, interruption, one review across two lessons, export, rows",ids.length);
  }
}finally{
  await browser.close();
}
