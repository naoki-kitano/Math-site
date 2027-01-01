// Use the real renderer, stylesheet and fonts at narrow prose widths.
// A page can have no horizontal overflow and still leave the stop one
// line below the formula, or far to the right of the last short segment.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,writeFile} from "node:fs/promises";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadContent} from "./content-module.mjs";
import {loadDisplay} from "./test-display-module.mjs";

const env=process.env;
const {MathText}=await loadDisplay("MathText");
const {lessons,questionBank}=await loadContent("lessons");
const {formulaCorrespondence}=await loadContent("formula-correspondence");
const {focusedRepairById}=await loadContent("local-repair");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {prerequisiteChecks}=await loadContent("prerequisite-checks");
const {reviewChecks}=await loadContent("review-checks");
const phrases=new Map();
function collect(value,source){
  if(value&&typeof value==="object"){
    for(const v of Object.values(value))collect(v,source);
  }else if(typeof value==="string"&&value.includes("$")){
    // Include names as read, and short factors even without punctuation.
    // Test common binomials in sums that may exceed the line width.
    for(const [phrase] of value.matchAll(/[（「]?(?:第 ?\$(?:\d{1,3}|[nNkKij](?:[+-]\d)?)\$ ?項|\$[a-zA-Z]\$ ?(?:軸|座標)|\$\d{1,4}(?:\.\d{1,3})?\$ ?(?:通り|種類|[個人回円枚冊倍台件本点組日年秒])目?(?=$|[ぁ-ゖ。、？」）・\s])|\$[^$\n]+\$)(?:[）」][。、]?|[。、])?/g)){
      if(phrase.startsWith("$")&&phrase.endsWith("$")&&!/\([^()]*[+-][^()]*\)/.test(phrase))continue;
      if(!phrases.has(phrase))phrases.set(phrase,source);
    }
  }
}
for(const q of [...questionBank,...prerequisiteChecks,...reviewChecks])collect(q,q.id);
for(const lesson of lessons)collect(lesson,lesson.slug);
for(const [slug,detail] of Object.entries(formulaCorrespondence))collect(detail,slug);
for(const rows of [focusedRepairById,warmupRepairs])for(const [id,detail] of rows)collect(detail,id);
const samples=Array.from(phrases,([phrase,source])=>({phrase,source}));
assert.ok(samples.length>10000);
const engine=env.MATHCANVAS_ENGINE??"chromium";
const widths=(env.MATHCANVAS_TEXT_WIDTHS??"234,254,320").split(",").map(Number);
const {devices,...playwright}=createRequire(env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url)("playwright");
const browser=await playwright[engine].launch(env.MATHCANVAS_BROWSER?{executablePath:env.MATHCANVAS_BROWSER}:{});
const output=env.MATHCANVAS_AUDIT_OUTPUT??"outputs/inline-math";
const url=(env.MATHCANVAS_CHECK_URL??"http://localhost:3000")+"/learn/binomial-meaning"+(env.MATHCANVAS_STATIC?".html":"")+"#basics";
const issues=[],stats=widths.map(width=>({width,checked:0,wrapped:0,breakable:0}));
try{
  const page=await browser.newPage({...devices["iPhone 13"],viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:"reduce"});
  await page.goto(url);
  await page.waitForSelector(".task-pane:visible .step-next");
  // Isolate the samples within an ordinary repair paragraph. The real site
  // handles typesetting. This fixture only varies the available line width.
  await page.evaluate(()=>{
    document.body.innerHTML='<main class="focused-layout"><section class="task-pane"><div class="repair-card"></div></section></main>';
  });
  await page.addStyleTag({content:".repair-card p.math-paragraph{font-size:16px;margin:0 0 1em;max-width:none}"});
  for(let i=0;i<samples.length;i+=100){
    const batch=samples.slice(i,i+100);
    const html=batch.map(({phrase},j)=>'<p class="math-paragraph">'+(j%2?"例えば":"値を求めると、")+
      renderToStaticMarkup(React.createElement(MathText,{text:phrase}))+"次に進みます。</p>").join("");
    const report=await page.evaluate(async({html,widths,phrases})=>{
      const card=document.querySelector(".repair-card");
      card.innerHTML=html;
      if(card.querySelector(".math-error,.katex-error"))throw Error("undeclared or invalid expression");
      await document.fonts.ready;
      const markRect=node=>{
        const r=document.createRange();
        r.setStart(node,0);
        r.setEnd(node,node.length);
        return r.getBoundingClientRect();
      };
      const rows=Array.from(card.children);
      return widths.map(width=>{
        for(const p of rows)p.style.width=width+"px";
        let wrapped=0,breakable=0;
        const failures=[];
        for(const [index,p] of rows.entries()){
          const group=p.querySelector(".formula-phrase")??p.querySelector(".formula");
          const pieces=[...p.querySelectorAll(".formula .katex > .katex-html > .base")];
          const boxes=pieces.map(e=>e.getBoundingClientRect()).filter(r=>r.width>0);
          const fragments=pieces.map(e=>e.textContent.replace(/[\s\u200b]/g,""));
          // An available break is distinct from a line actually ending inside
          // a short factor. Check the neighboring operator boxes as painted.
          for(let j=1;j<fragments.length;j++){
            if(!/\([a-zA-Z0-9]{1,2}[+−]$/.test(fragments[j-1])||!/^[a-zA-Z0-9]{1,2}\)/.test(fragments[j]))continue;
            breakable++;
            const before=pieces[j-1].getBoundingClientRect(),after=pieces[j].getBoundingClientRect();
            if(before.right>after.left+1&&after.bottom>before.bottom+2)
              failures.push({index,reason:"split factor",fragments});
          }
          if(!group||!boxes.length){failures.push({index,reason:"missing"});continue;}
          const first=boxes[0],last=boxes.at(-1);
          const open=group.firstChild.nodeType===Node.TEXT_NODE?group.firstChild:null;
          const close=group.lastChild.nodeType===Node.TEXT_NODE?group.lastChild:null;
          const [before,,after]=phrases[index].split("$");
          if((open?.data??"")!==before||(close?.data??"")!==after){
            failures.push({index,reason:"detached punctuation"});continue;
          }
          if(first.bottom<last.top)wrapped++;
          const prefix=open&&markRect(open),suffix=close&&markRect(close);
          const gap=suffix?Math.round(suffix.left-last.right):0;
          const over=Math.round(Math.max(suffix?.right??0,...boxes.map(r=>r.right))-p.getBoundingClientRect().right);
          const misplacedOpen=!!prefix&&(prefix.bottom<=first.top||Math.abs(prefix.right-first.left)>3);
          if(Math.abs(gap)>3||suffix&&suffix.top>=last.bottom||over>2||misplacedOpen){
            failures.push({index,gap,over,misplacedOpen});
          }
        }
        return {wrapped,breakable,failures};
      });
    },{html,widths,phrases:batch.map(b=>b.phrase)});
    for(const [j,{wrapped,breakable,failures}] of report.entries()){
      stats[j].checked+=batch.length;
      stats[j].wrapped+=wrapped;
      stats[j].breakable+=breakable;
      for(const {index,...detail} of failures)issues.push({...batch[index],width:widths[j],...detail});
    }
  }
  await mkdir(output,{recursive:true});
  await writeFile(`${output}/inline-${engine}.json`,JSON.stringify({engine,stats,issues},null,2));
  console.log(JSON.stringify({engine,stats,issues:issues.length}));
  assert.ok(stats.every(s=>s.checked===samples.length&&s.wrapped>0));
  assert.equal(issues.length,0,JSON.stringify(issues.slice(0,5)));
}finally{await browser.close();}
