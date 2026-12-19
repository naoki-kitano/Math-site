import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadContent} from "../scripts/content-module.mjs";
import {loadDisplay} from "../scripts/test-display-module.mjs";

const {formulaCorrespondence:lessons}=await loadContent("formula-correspondence");
const {default:Diagram}=await loadDisplay("StructureDiagram");
const frames=(slug,reduced=true)=>lessons[slug].steps
  .filter(step=>step.diagram)
  .map(({diagram})=>renderToStaticMarkup(React.createElement(Diagram,{...diagram,reduce:reduced})));

test("the parallel copy of FH ends at BD and only appears in the diagonal comparison",()=>{
  const id="ma-space-lines";
  const [first,second,third,final]=frames(id);
  for(const html of [first,second,third])assert.doesNotMatch(html,/data-diagonal-copy/);
  const coords=html=>Array.from(html.matchAll(/<line data-diagonal-copy="(\d)" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g),m=>m.slice(1).map(Number));
  const [[t,fx,fy,hx,hy]]=coords(frames(id,false).at(-1));
  const [[end,bx,by,dx,dy]]=coords(final);
  assert.equal(t,0);
  assert.equal(end,1);
  assert.deepEqual([fx,hx,by-fy],[bx,dx,dy-hy]);
  assert.ok(by>fy);
  for(const [x,y] of [[fx,fy],[hx,hy],[bx,by],[dx,dy]])assert.ok(final.includes(`cx="${x}" cy="${y}"`));
  assert.ok(lessons[id].steps.at(-1).diagram.animated);
});

test("goals and conditions appear where students actually need them",()=>{
  const roots=lessons["mc-complex-roots"];
  assert.match(roots.title+roots.steps[0].text,/z\^3=1/);
  assert.match(roots.steps[0].text,/\|z\|=1/);
  assert.match(roots.steps.at(-1).text,/R>0/);
  const recurring=lessons["ma-terminating-recurring"];
  assert.match(recurring.steps[0].condition,/約分後の分母/);
  for(const s of recurring.steps.slice(2))assert.doesNotMatch(s.condition??recurring.check,/有限小数/);
  const decimals=lessons["m1-real-numbers"];
  const visible=i=>decimals.steps[i].text+(decimals.steps[i].condition??decimals.check);
  assert.doesNotMatch(visible(0),/繰り返/);
  assert.match(visible(1),/繰り返.*272727/);
  assert.match(lessons["m1-inequality-modeling"].steps[0].text,/個数にかかわらず/);
});

test("both moving and still views preserve the unit and delay the conclusion",()=>{
  for(const reduce of [true,false]){
    const bars=frames("jr-fractions",reduce);
    assert.equal(bars.length,3);
    for(const [i,f] of bars.entries()){
      assert.match(f,/jr-strip-first/);
      assert.match(f,/jr-strip-second/);
      assert.equal(f.includes("\\dfrac56"),i===2);
    }
    assert.match(bars[0],/\\dfrac12.*\\dfrac13/);
    assert.match(bars[1],/\\dfrac36.*\\dfrac26/);
    const dials=frames("mc-complex-roots",reduce);
    assert.equal(dials.length,3);
    for(const [i,f] of dials.entries()){
      assert.deepEqual([...f.matchAll(/data-power="(\d+)"/g)].map(m=>m[1]),["1","3"]);
      assert.ok(f.includes(`data-position="${i}"`));
    }
  }
});
test("subtract the first ball from the sample space and from its own colour",async()=>{
  const {contentsAfterRed}=await loadContent("../lib/draw-bag");
  const bag=lessons["ma-replacement"];
  const html=frames("ma-replacement");
  for(const [stage,red,total] of [[0,3,5],[1,2,4],[2,3,5]]){
    assert.deepEqual(contentsAfterRed(stage),{red,blue:2,total});
    assert.equal(html[stage].match(/<circle /g)?.length,5);
    assert.ok(html[stage].includes("赤玉"+red+"個、青玉2個、全部で"+total+"個"));
    assert.equal(html[stage].includes("袋の外"),stage===1);
    assert.ok(bag.steps[stage].formulas[0].endsWith("\\frac"+red+total));
    assert.ok(!bag.steps[stage].formulas[0].includes("P_"),"the subscript convention comes later");
  }
});

test("compare the same side lengths in both angle bisectors before disclosing the answers",async()=>{
  const {geometryStructureData}=await loadDisplay("MathAGeometryStructure");
  const length=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  for(const stage of [0,1]){
    const {points:{A,B,C,D,E},arcs,edgeLabels}=geometryStructureData("ma-geometry-bisector",stage);
    assert.deepEqual([length(A,B),length(A,C),length(B,C)],[6,9,10]);
    const division=stage?E:D;
    assert.deepEqual([length(B,division),length(C,division)],stage?[20,30]:[4,6]);
    const [a,b]=arcs.map(arc=>arc.end-arc.start);
    assert.ok(Math.abs(a-b)<1e-7);
    assert.ok(edgeLabels.every(({tex})=>["6","9","10"].includes(tex)));
  }
  const html=frames("ma-angle-bisector");
  for(const i of [1,3]){
    assert.equal(html[i].match(/<rect /g)?.length,5);
    assert.ok(html[i].includes("BC=10"));
  }
});
