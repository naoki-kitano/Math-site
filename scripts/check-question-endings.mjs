// Use the real MathText output and the site fonts at three available column widths.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadContent} from "./content-module.mjs";
import {catalogue,loadDisplay} from "./test-display-module.mjs";

const env=process.env;
const {MathText}=await loadDisplay("MathText");
const {lessons,questionBank}=catalogue;
const {prerequisiteChecks}=await loadContent("prerequisite-checks");
const {reviewChecks}=await loadContent("review-checks");
const distinct=new Map();
function add(id,prompt){
  if (prompt?.endsWith("なさい。")&&!distinct.has(prompt))distinct.set(prompt,id);
}
for(const lesson of lessons){
  lesson.examples.forEach((ex,i)=>add(lesson.slug+" example "+(i+1),ex.prompt));
}
for(const q of [...questionBank,...prerequisiteChecks,...reviewChecks])add(q.id,q.prompt);
const texts=[...distinct].map(([text,id])=>({text,id}));
const engine=env.MATHCANVAS_ENGINE??"chromium",widths=[234,264,320];
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const url=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000")+"/learn/binomial-meaning"+(env.MATHCANVAS_STATIC?".html":"")+"#basics";
const issues=[],stats={};
try{
  const page=await browser.newPage({...devices["iPhone 13"],viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:"reduce"});
  await page.goto(url);
  await page.waitForFunction(()=>{
    const control=document.querySelector(".task-pane:not([hidden]) .step-next");
    return control && Object.keys(control).some(key=>key.startsWith("__reactProps$"));
  });
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>{
    document.body.innerHTML='<article class="example" id="probe"></article>';
    document.getElementById("probe").style.cssText="max-width:none;margin:0;border:0;padding:0";
  });
  for(let i=0;i<texts.length;i+=100){
    const batch=texts.slice(i,i+100);
    const html=batch.map(({text})=>"<p>"+renderToStaticMarkup(React.createElement(MathText,{text}))+"</p>").join("");
    const rows=await page.evaluate(async({html,widths})=>{
      const root=document.getElementById("probe");
      root.innerHTML=html;
      // Ask for layout before waiting for any fonts introduced by the batch.
      root.getBoundingClientRect();
      await document.fonts.ready;
      const range=document.createRange();
      return widths.map(width=>{
        root.style.width=width+"px";
        return [...root.children].map(p=>{
          // Measure the text itself, including when the wrapping span is missing.
          let n=p.lastChild;
          while(n.lastChild)n=n.lastChild;
          if(!n.nodeValue?.endsWith("なさい。"))throw Error(p.textContent);
          range.setStart(n,n.length-4);
          range.setEnd(n,n.length);
          const split=range.getBoundingClientRect().height>1.75*parseFloat(getComputedStyle(p).fontSize);
          return {split,overflow:p.scrollWidth>p.clientWidth+1};
        });
      });
    },{html,widths});
    rows.forEach((results,j)=>{
      const width=widths[j];
      const counter=stats[width]??={count:0,split:0,overflow:0};
      results.forEach(({split,overflow},k)=>{
        counter.count++;counter.overflow+=Number(overflow);counter.split+=Number(split);
        if(overflow||split)issues.push({width,...batch[k],overflow,split});
      });
    });
  }
}finally{await browser.close();}
console.log(JSON.stringify({engine,stats,issues:issues.length}));
if(env.MATHCANVAS_AUDIT_OUTPUT){
  const out=env.MATHCANVAS_AUDIT_OUTPUT;
  await mkdir(out,{recursive:true});
  await writeFile(`${out}/endings-${engine}.json`,JSON.stringify({engine,stats,issues},null,2));
}
assert.ok(texts.length>5000&&widths.every(w=>stats[w].count===texts.length));
assert.equal(issues.length,0,JSON.stringify(issues.slice(0,3)));
