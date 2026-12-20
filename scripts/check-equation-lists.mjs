// Measure the same equations with regular KaTeX breaks and with groups.
// Neither the mathematical text nor a statement short enough for one
// line may be lost when the column narrows.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadDisplay} from "./test-display-module.mjs";
import {visitFormulas} from "./formula-samples.mjs";

const {Formula}=await loadDisplay("MathText");
const samples=new Map(),env=process.env;
visitFormulas((tex,source,display)=>{
  if(!display||!tex.includes("=")||!/,\s*\\q?quad(?![a-zA-Z])/.test(tex)||samples.has(tex))return;
  const render=equations=>renderToStaticMarkup(React.createElement(Formula,{tex,display,equations}));
  const grouped=render(true);
  assert.ok(!grouped.includes("math-error"),source);
  if(grouped.includes("equation-list"))samples.set(tex,{source,grouped,regular:render(false)});
});
const engine=env.MATHCANVAS_ENGINE??"chromium";
const widths=(env.MATHCANVAS_TEXT_WIDTHS??"234,264,320").split(",").map(Number);
const {devices,[engine]:driver}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await driver.launch({executablePath:env.MATHCANVAS_BROWSER});
const url=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000")+"/learn/binomial-meaning"+(env.MATHCANVAS_STATIC?".html":"")+"#basics";
const issues=[],stats=widths.map(width=>({width,checked:0,before:0,after:0,wrapped:0}));
const rows=[...samples.values()];
try{
  const page=await browser.newPage({...devices["iPhone 13"],viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:"reduce"});
  await page.goto(url);
  await page.waitForFunction(()=>{
    const control=document.querySelector(".task-pane:not([hidden]) .step-next");
    return control && Object.keys(control).some(key=>key.startsWith("__reactProps$"));
  });
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>{
    document.body.innerHTML='<div class="steps-unnumbered"><div class="step" id="probe"></div></div>';
    document.getElementById("probe").style.cssText="font-size:16px;max-width:none;padding:0";
  });
  for(let i=0;i<rows.length;i+=35){
    const batch=rows.slice(i,i+35);
    const data=await page.evaluate(async({html,widths})=>{
      const probe=document.getElementById("probe");
      probe.innerHTML=html;
      probe.getBoundingClientRect();
      await document.fonts.ready;
      const rect=el=>el.getBoundingClientRect();
      const bases=el=>Array.from(el.querySelectorAll(".katex-html>.base"));
      const glyphs=el=>bases(el).map(e=>e.textContent).join("").replace(/\s/g,"");
      const splits=el=>{
        const parts=bases(el);
        return parts.filter((a,k)=>/=\s*$/.test(a.textContent)&&parts[k+1]&&
          rect(parts[k+1]).top>=rect(a).bottom-1).length;
      };
      return widths.map(width=>{
        probe.style.width=width+"px";
        const box=rect(probe);
        if(Math.abs(box.width-width)>1)throw Error("unexpected column width");
        return Array.from(probe.children,p=>{
          const [plain,current]=p.children;
          const items=Array.from(current.querySelectorAll(".equation-list>.katex-display"));
          const before=splits(plain),after=splits(current);
          const errors=[];
          if(plain.dataset.tex!==current.dataset.tex||glyphs(plain)!==glyphs(current))errors.push("changed expression");
          if(items.length<2)errors.push("lost equation");
          if(bases(current).some(b=>rect(b).left<box.left-1||rect(b).right>box.right+1))errors.push("overflow");
          if(after>before)errors.push("split after equals");
          let wrapped=false;
          for(const [j,item] of items.entries()){
            const parts=bases(item),r=rect(item);
            if(parts.reduce((n,el)=>n+rect(el).width,0)<rect(current).width-5&&splits(item))errors.push("unnecessary split");
            for(const other of items.slice(j+1)){
              const s=rect(other);
              if(Math.min(r.right,s.right)-Math.max(r.left,s.left)<1)continue;
              wrapped=true;
              if(s.top-r.bottom<2)errors.push("crowded lines");
            }
          }
          return {tex:plain.dataset.tex,before,after,wrapped,errors};
        });
      });
    },{html:batch.map(r=>"<p>"+r.regular+r.grouped+"</p>").join(""),widths});
    data.forEach((entries,j)=>entries.forEach(({before,after,wrapped,errors,tex},k)=>{
      const s=stats[j];s.checked++;s.before+=before;s.after+=after;s.wrapped+=Number(wrapped);
      if(errors.length)issues.push({width:s.width,source:batch[k].source,tex,errors});
    }));
  }
}finally{await browser.close();}
console.log(JSON.stringify({engine,stats,issues:issues.length}));
if(env.MATHCANVAS_AUDIT_OUTPUT){
  await mkdir(env.MATHCANVAS_AUDIT_OUTPUT,{recursive:true});
  await writeFile(`${env.MATHCANVAS_AUDIT_OUTPUT}/equations-${engine}.json`,JSON.stringify({engine,stats,issues},null,2));
}
assert.ok(samples.size>0&&stats.every(x=>x.checked===samples.size));
assert.equal(issues.length,0,JSON.stringify(issues.slice(0,5)));
