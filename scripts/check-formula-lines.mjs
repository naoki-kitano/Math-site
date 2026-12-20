// Check the gap between tall fragments on *different* lines. Width checks
// alone miss near collisions between a denominator and the next numerator.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadContent} from "./content-module.mjs";
import {catalogue,loadDisplay} from "./test-display-module.mjs";

const env=process.env;
const {MathText,Formula}=await loadDisplay("MathText");
const {lessons,questionBank}=catalogue;
const {formulaCorrespondence}=await loadContent("formula-correspondence");
const {focusedRepairById}=await loadContent("local-repair");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {prerequisiteChecks}=await loadContent("prerequisite-checks");
const {reviewChecks}=await loadContent("review-checks");
const samples=new Map();
const tall=/\\(?:[dt]?frac|begin|sum|int|prod|lim|sqrt|overrightarrow)/;
function add(text,source,display){
  if(!tall.test(text)||(!display&&!text.includes("$")))return;
  if(!samples.has(text))samples.set(text,{text,source,display});
}
function collect(node,source){
  if(typeof node==="string")add(node,source,false);
  else if(node&&typeof node==="object"){
    for(const [key,value] of Object.entries(node)){
      if((key==="tex"||key==="workingTex")&&typeof value==="string"){
        if(!node.transfer)add(value,source,true);
      }else if(!["transfer","motion","drawing"].includes(key))collect(value,source);
    }
  }
}
for(const l of lessons){
  const {examples,...other}=l;
  examples.forEach((ex,i)=>collect(ex,l.slug+" example "+(i+1)));
  collect(other,l.slug);
  collect(formulaCorrespondence[l.slug],l.slug);
}
for(const q of [...questionBank,...prerequisiteChecks,...reviewChecks])collect(q,q.id);
for(const rows of [focusedRepairById,warmupRepairs])for(const [id,v] of rows)collect(v,id);
const texts=[...samples.values()];
const engine=env.MATHCANVAS_ENGINE??"chromium";
const widths=(env.MATHCANVAS_TEXT_WIDTHS??"234,264,320").split(",").map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const url=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000")+"/learn/binomial-meaning"+(env.MATHCANVAS_STATIC?".html":"")+"#basics";
const issues=[],stats=widths.map(width=>({width,checked:0,wrapped:0,close:0}));
try{
  const page=await browser.newPage({...devices["iPhone 13"],viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:"reduce"});
  await page.goto(url);
  await page.waitForFunction(()=>{
    const control=document.querySelector(".task-pane:not([hidden]) .step-next");
    return control && Object.keys(control).some(key=>key.startsWith("__reactProps$"));
  });
  await page.evaluate(()=>document.fonts.ready);
  // Use a separate, local test fixture with the real typography at the
  // available paragraph widths, including a narrow repair card.
  await page.evaluate(()=>{
    document.body.innerHTML='<div class="steps-unnumbered"><div class="step" id="probe"></div></div>';
    document.getElementById("probe").style.cssText="font-size:16px;max-width:none;padding:0";
  });
  for(let i=0;i<texts.length;i+=60){
    const batch=texts.slice(i,i+60);
    const html=batch.map(({text,display})=>"<p>"+renderToStaticMarkup(display?
      React.createElement(Formula,{tex:text,display:true}):React.createElement(MathText,{text}))+"</p>").join("");
    const reports=await page.evaluate(async({html,widths})=>{
      const root=document.getElementById("probe");
      root.innerHTML=html;
      root.getBoundingClientRect();
      await document.fonts.ready;
      return widths.map(w=>{
        root.style.width=w+"px";
        if(getComputedStyle(root).display!=="block"||Math.abs(root.firstElementChild.getBoundingClientRect().width-w)>1)
          throw Error(`unexpected formula column ${getComputedStyle(root).display} at ${w}: actual ${root.firstElementChild.getBoundingClientRect().width}, container ${root.getBoundingClientRect().width}`);
        const errors=[];
        let wrapped=0;
        Array.from(root.children).forEach((p,index)=>{
          if(p.querySelector(".math-error,.katex-error")){
            errors.push({index,error:"missing formula"});
            return;
          }
          for(const equation of p.querySelectorAll(".katex-html")){
            const parts=Array.from(equation.querySelectorAll(":scope > .base"),el=>({
              rect:el.getBoundingClientRect(),fraction:!!el.querySelector(".mfrac,.mtable")
            }));
            let min=Infinity;
            for(const [j,{rect:a,fraction}] of parts.entries()){
              for(let k=j+1;k<parts.length;k++){
                const {rect:b,fraction:next}=parts[k];
                if(!fraction&&!next)continue;
                if(Math.min(a.right,b.right)-Math.max(a.left,b.left)<2)continue;
                min=Math.min(min,b.top-a.bottom);
              }
            }
            if(isFinite(min))wrapped++;
            if(min<2)errors.push({index,gap:min,tex:equation.closest("[data-tex]")?.dataset.tex});
          }
        });
        return {wrapped,errors};
      });
    },{html,widths});
    reports.forEach(({wrapped,errors},j)=>{
      stats[j].checked+=batch.length;
      stats[j].wrapped+=wrapped;
      stats[j].close+=errors.length;
      for(const {index,...issue} of errors)issues.push({width:widths[j],...batch[index],...issue});
    });
  }
}finally{await browser.close();}
console.log(JSON.stringify({engine,stats,issues:issues.length}));
if(env.MATHCANVAS_AUDIT_OUTPUT){
  const out=env.MATHCANVAS_AUDIT_OUTPUT;
  await mkdir(out,{recursive:true});
  await writeFile(`${out}/lines-${engine}.json`,JSON.stringify({engine,stats,issues},null,2));
}
assert.ok(stats.every(s=>s.checked===texts.length&&s.wrapped>0));
assert.equal(issues.length,0,JSON.stringify(issues.slice(0,3)));
