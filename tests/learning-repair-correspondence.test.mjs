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

test("goals and conditions appear where students actually need them",()=>{
  const roots=lessons["mc-complex-roots"];
  assert.match(roots.title+roots.steps[0].text,/z\^3=1/);
  assert.match(roots.steps[0].text,/\|z\|=1/);
  assert.match(roots.steps.at(-1).text,/R>0/);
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
