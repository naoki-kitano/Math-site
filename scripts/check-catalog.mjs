// Exercise the built catalog with an isolated, empty browser profile.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {loadContent} from "./content-module.mjs";

const {chapters,subjectOrder,subjectPath}=await loadContent("chapters");
const {lessons,exerciseById,pairedReviews}=await loadContent("lessons");
const {backupJSON,DAY,STORAGE_KEY}=await loadContent("../lib/progress");
const env=process.env;
const engine=env.MATHCANVAS_ENGINE??"webkit";
const base=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000").replace(/\/$/,"");
const route=path=>base+path+(path!=="/"&&env.MATHCANVAS_STATIC==="1"?".html":"");
const [width,height]=(env.MATHCANVAS_VIEWPORT??"320x568").split("x").map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const context=await browser.newContext({...(width<700&&engine==="webkit"?devices["iPhone 13"]:{}),
 viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
const errors=[],listed=new Set();
const page=await context.newPage();
page.setDefaultTimeout(14000);
page.on("pageerror",e=>errors.push(e.message));
page.on("response",r=>{if(r.status()>=400)errors.push(r.url());});
const settle=()=>page.evaluate(async()=>{
  await document.fonts.ready;
  await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
});
const fit=async()=>{
  await settle();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1||
    !!document.querySelector(".math-error,.katex-error")),false,page.url());
  assert.deepEqual(errors,[]);
};
const read=()=>page.evaluate(key=>localStorage.getItem(key),STORAGE_KEY);
const store=raw=>page.evaluate(({key,raw})=>localStorage.setItem(key,raw),{key:STORAGE_KEY,raw});
const open=async path=>{
  await page.goto(route(path));
  await fit();
  // The first visit and subject indexes should not include any lesson bank.
  if(env.MATHCANVAS_STATIC==="1"){
    const bytes=await page.evaluate(()=>performance.getEntriesByType("resource")
      .filter(r=>/\.js($|\?)/.test(r.name)).reduce((sum,r)=>sum+r.decodedBodySize,0));
    assert.ok(bytes<1000000,path+" unexpected JS "+bytes);
  }
};
const tiles=async()=>page.locator(".lesson-tile").evaluateAll(items=>items.map(item=>{
  const link=item.querySelector("a");
  link.scrollIntoView({block:"center",behavior:"instant"});
  const box=link.getBoundingClientRect();
  const title=link.querySelector("h2,h3");
  const line=link.querySelector("p");
  const target=element=>{
    const r=element.getBoundingClientRect();
    return r.top>=box.top-1&&r.bottom<=box.bottom+1&&r.left>=box.left-1&&r.right<=box.right+1&&
      document.elementFromPoint(r.left+8,r.top+10)?.closest("a")===link;
  };
  return {href:link.href,title:title.innerText,
    hit:item.querySelectorAll("a,button").length===1&&box.height>=44&&target(title)&&target(line)&&
      document.elementFromPoint(box.right-15,box.top+box.height/2)?.closest("a")===link,
    caption:item.innerText.match(/(練習|例題)\s*\d+問/)?.[0]??""};
}));
const seed=(id,i,reviewOf)=>({id:"qa"+i,exerciseId:id,at:Date.now()-DAY*2+i,outcome:"seen",
  method:exerciseById[id].kind==="paper"?"self":"auto",...(reviewOf?{reviewOf}:{})});
const activity=async(slug,count)=>{
  const link=page.locator(".home-review a").first();
  await page.waitForFunction(href=>document.querySelector(".home-review a")?.href===href,route("/learn/"+slug));
  await fit();
  assert.equal(await link.evaluate(a=>a.href),route("/learn/"+slug));
  assert.equal(await page.locator(".home-review p").first().innerText(),lessons.find(l=>l.slug===slug).title);
  assert.equal(await page.locator(".home-review p").last().innerText(),count+"問");
  assert.equal(await page.locator(".home-review a").last().evaluate(a=>a.href),route("/review"));
};
let chaptersOpened=0;
try{
  await open("/");
  assert.deepEqual(await tiles(),subjectOrder.map(subject=>({href:route(subjectPath(subject)),title:subject,hit:true,caption:""})));
  assert.equal(await page.locator(".home-activity,.warning").count(),0);
  for(const subject of subjectOrder){
    await open(subjectPath(subject));
    const groups=chapters.filter(c=>c.subject===subject);
    const items=groups.flatMap(c=>lessons.filter(l=>(l.subject??"数学II")===subject&&l.chapter===c.name));
    assert.deepEqual(await tiles(),items.map(l=>({href:route("/learn/"+l.slug),title:l.title,hit:true,caption:""})));
    for(const {slug} of items){assert.ok(!listed.has(slug));listed.add(slug);}
    const shortcuts=page.locator(".chapter-jump a");
    assert.deepEqual(await shortcuts.evaluateAll(a=>a.map(link=>link.hash)),groups.map(c=>"#"+c.id));
    for(const {id,title} of groups){
      const section=page.locator("#"+id);
      assert.equal(await section.locator("h2").innerText(),title);
      const last=section.locator(".lesson-tile").last();
      assert.equal(await section.locator(".chapter-summary").count(),1,id);
      assert.ok(await last.evaluate(el=>el.matches(".chapter-summary")&&
        el.getBoundingClientRect().top>el.previousElementSibling.getBoundingClientRect().bottom+5),id);
      await page.locator('.chapter-jump a[href="#'+id+'"]').click();
      await page.waitForFunction(id=>{
        const r=document.getElementById(id).querySelector("h2").getBoundingClientRect();
        return location.hash==="#"+id&&r.top>=document.querySelector(".topbar").getBoundingClientRect().bottom-1&&r.bottom<innerHeight;
      },id);
      chaptersOpened++;
    }
  }
  assert.equal(listed.size,lessons.length);
  assert.equal(await read(),null);
  for(const [old,path] of [["math-three","/math-three"],["chapter-one","/math-two"]]){
    await page.goto(route("/")+"#"+old);
    await page.waitForURL(route(path)+(old==="chapter-one"?"#"+old:""));
    await fit();
  }
  const first=page.locator(".lesson-tile a").first();
  const href=await first.evaluate(a=>a.href);
  await first.focus();
  await page.keyboard.press("Enter");
  await page.waitForURL(href);
  await page.locator(".step-next:visible").first().waitFor();
  await fit();
  const source=seed("p-practice-3-v1",1);
  const slug=exerciseById[source.exerciseId].lesson;
  const [original,other]=[...pairedReviews].find(([,q])=>q.lesson!==slug);
  const pair=seed(other.id,2,original);
  await store(backupJSON([source]));
  await page.goto(route("/"));
  await activity(slug,1);
  // Exercise an actual back navigation, then cover the bfcache path even on
  // browsers that disable their back/forward cache under automation.
  await page.locator(".home-review a").first().click();
  await page.waitForURL(route("/learn/"+slug));
  await store(backupJSON([source,pair]));
  await page.goBack();
  await activity(other.lesson,2);
  const last=seed(source.exerciseId,3);
  const latest=backupJSON([source,pair,last]);
  await store(latest);
  await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pageshow",{persisted:true})));
  await activity(slug,2);
  assert.equal(await read(),latest);
  const peer=await context.newPage();
  await peer.goto(route("/"));
  await peer.evaluate(({key,value})=>localStorage.setItem(key,value),
    {key:STORAGE_KEY,value:backupJSON([source,pair,last,seed(other.id,4,original)])});
  await activity(other.lesson,2);
  await peer.close();
  for(const bad of ["{invalid",""]){
    await store(bad);
    for(const path of ["/","/record"]){
      await page.goto(route(path));
      await page.locator(".warning[role=alert]").waitFor();
      await fit();
      assert.equal(await read(),bad);
      assert.equal(await page.locator(".warning button,.backups button,.home-activity").count(),0);
      assert.ok(!(await page.locator("body").innerText()).includes("まだ学習記録がありません"));
    }
  }
  await page.addInitScript(()=>Object.defineProperty(window,"localStorage",{get(){throw new Error("storage denied");}}));
  await page.goto(route("/"));
  await page.locator(".warning").waitFor();
  await fit();
  assert.equal(await page.locator(".lesson-tile a").count(),subjectOrder.length);
  console.log(JSON.stringify({engine,width,height,subjects:subjectOrder.length,chaptersOpened,lessons:listed.size,
    restored:true,legacyLinks:true,protectedRecords:true}));
}finally{await browser.close();}
