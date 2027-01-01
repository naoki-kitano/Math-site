// Measure the actual StepList titles, excluding hidden titles and headings
// already used by the enclosing example. Look for one or two orphaned
// characters at narrow prose widths, even when nothing overflows.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadContent} from "./content-module.mjs";
import {catalogue,loadDisplay} from "./test-display-module.mjs";
const {Steps}=await loadDisplay("StepList");
const {lessons,questionBank}=catalogue;
const {stepHeading,distinctSteps}=await loadContent("../lib/step-heading");
const env=process.env, distinct=new Map();
function add(id,items,context){
 if(!items)return;
 for(const {title} of distinctSteps(items)){
  if(!stepHeading(title)||title===context)continue;
  if(!distinct.has(title))distinct.set(title,[]);
  distinct.get(title).push(id);
 }
}
for(const l of lessons){
 for(const [i,ex] of l.examples.entries())add(l.slug+" example "+(i+1),ex.steps,ex.title);
}
for(const q of questionBank)add(q.id,q.steps);
const texts=[...distinct].map(([title,items])=>({title,id:items[0],count:items.length}));
const engine=env.MATHCANVAS_ENGINE??"chromium",widths=[234,264,320];
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const url=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000")+"/learn/binomial-meaning"+(env.MATHCANVAS_STATIC?".html":"")+"#basics";
const issues=[],stats={};
try{
 const page=await browser.newPage({...devices["iPhone 13"],viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:"reduce"});
 await page.goto(url);
 await page.waitForFunction(()=>{
  const c=document.querySelector(".task-pane:not([hidden]) .step-next");
  return c&&Object.keys(c).some(key=>key.startsWith("__reactProps$"));
 });
 await page.evaluate(()=>document.fonts.ready);
 await page.evaluate(()=>{
  document.body.innerHTML='<div id="probe"></div>';
  document.getElementById("probe").style.cssText="font-size:16px;max-width:none";
 });
 for(let i=0;i<texts.length;i+=150){
  const batch=texts.slice(i,i+150);
  const html=renderToStaticMarkup(React.createElement(Steps,{steps:batch.map(({title},index)=>({title,text:"本文 "+index})),showNumbers:false}));
  const rows=await page.evaluate(async({html,widths})=>{
   const root=document.getElementById("probe");
   root.innerHTML=html;
   root.getBoundingClientRect();await document.fonts.ready;
   const range=document.createRange();
   return widths.map(width=>{
    root.style.width=width+"px";
    return Array.from(root.querySelectorAll(".step>div>strong"),node=>{
     const box=node.parentElement.getBoundingClientRect();
     if(Math.abs(box.width-width)>1)throw Error("wrong width "+box.width);
     const size=parseFloat(getComputedStyle(node).fontSize);
     const walk=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),rects=[];
     while(walk.nextNode()){
      const text=walk.currentNode;
      if(!text.textContent.trim()||text.parentElement.closest(".katex-mathml"))continue;
      range.selectNodeContents(text);
      for(const r of range.getClientRects())if(r.width>0&&r.height>0)rects.push(r);
     }
     const first=rects[0],last=rects.at(-1);
     if(!first||node.querySelector(".math-error"))throw Error(node.textContent);
     const wrapped=last.top-first.top>size;
     const tail=Math.max(...rects.filter(r=>Math.abs(r.top-last.top)<size).map(r=>r.right))-box.left;
     return {wrapped,tail:Math.round(tail),orphan:wrapped&&tail<2.25*size,overflow:rects.some(r=>r.right>box.right+1||r.left<box.left-1)};
    });
   });
  },{html,widths});
  rows.forEach((items,j)=>{
   const width=widths[j];assert.equal(items.length,batch.length);
   const s=stats[width]??={count:0,wrapped:0,orphans:0,overflow:0};
   items.forEach((m,index)=>{
    s.count++;s.wrapped+=Number(m.wrapped);s.orphans+=Number(m.orphan);s.overflow+=Number(m.overflow);
    if(m.overflow||m.orphan)issues.push({width,...batch[index],...m});
   });
  });
 }
}finally{await browser.close()}
console.log(JSON.stringify({engine,stats,issues:issues.length}));
if(env.MATHCANVAS_AUDIT_OUTPUT){
 const dir=env.MATHCANVAS_AUDIT_OUTPUT;await mkdir(dir,{recursive:true});
 await writeFile(`${dir}/headings-${engine}.json`,JSON.stringify({engine,stats,issues,texts},null,2));
}
assert.ok(texts.length>0&&Object.values(stats).every(s=>s.count===texts.length));
assert.equal(issues.length,0,JSON.stringify(issues.slice(0,3)));
