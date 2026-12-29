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

test("use the same bag before a draw, then count the ordered outcomes for each policy",async()=>{
  const {afterDraw,drawPaths,drawFraction}=await loadContent("../lib/draw-bag");
  const {successive,drawExample,dependence,repeatAllowed}=await loadContent("matha-probability-questions");
  const {f}=await loadContent("matha-authoring");
  const {picture}=await loadDisplay("StepPicture");
  const {StillIllustrations}=await loadDisplay("DiagramLayout");
  const endOf=drawing=>renderToStaticMarkup(React.createElement(StillIllustrations.Provider,
    {value:true},picture(drawing,"bag-test")));
  for(const [red,blue] of [[1,3],[2,1],[2,2],[3,2],[4,1],[4,4],[5,2]]){
    const bag={red,blue},n=red+blue;
    const balls=Array.from({length:n},(_,i)=>i<red?"red":"blue");
    for(const mode of ["red","mixed","mixed-out","return","keep-out"]){
      const task={red,blue,mode};
      const mixed=mode.startsWith("mixed"),replace=mode!=="mixed-out"&&mode!=="keep-out";
      const outcomes=balls.flatMap((a,i)=>balls.flatMap((b,j)=>!replace&&i===j?[]:[[a,b]]));
      const favourable=outcomes.filter(([a,b])=>mixed?a!==b:a==="red"&&b==="red");
      const {branches,numerator,denominator}=drawPaths(task);
      assert.equal(numerator,favourable.length);
      assert.equal(denominator,outcomes.length);
      for(const {first,remaining,leaves} of branches){
        const rest=balls.filter((_,i)=>replace||i!==balls.indexOf(first));
        assert.deepEqual(remaining,{red:rest.filter(c=>c==="red").length,blue:rest.filter(c=>c==="blue").length,total:rest.length});
        assert.deepEqual(afterDraw(bag,first,replace),remaining);
        for(const leaf of leaves){
          assert.equal(leaf.ways,outcomes.filter(([a,b])=>a===first&&b===leaf.second).length);
        }
      }
      const q=successive(red,blue,mode),example=drawExample(bag,mode);
      assert.equal(q.answer,"$"+f(favourable.length,outcomes.length)+"$。");
      assert.ok(example.steps[0].tex.endsWith("="+f(favourable.length,outcomes.length)));
      if(mixed){
        const path=`\\frac{${red*blue}}{${denominator}}`;
        assert.ok(q.steps[0].tex.endsWith("="+path));
        assert.ok(q.steps[1].tex.endsWith("="+path));
        assert.equal(q.steps[2].tex,path+"+"+path+"="+f(favourable.length,outcomes.length));
      }
      for(const rendered of [q,example]){
        assert.ok(rendered.prompt.includes("赤玉 $"+red+"$ 個、青玉 $"+blue+"$ 個"));
        assert.equal(rendered.prompt.includes("戻して"),replace);
        const drawing=rendered.steps.find(s=>s.drawing).drawing;
        assert.deepEqual(drawing.task,task);
        const html=endOf(drawing);
        assert.doesNotMatch(html,/math-error|katex-error/);
        if(mode==="return"||mode==="keep-out"){
          assert.equal((html.match(/data-colour="red"/g)??[]).length,red);
          assert.equal((html.match(/data-colour="blue"/g)??[]).length,blue);
          const next=branches[0].remaining;
          assert.ok(html.includes(`data-tex="${drawFraction(next.red,next.total)}"`));
        }else{
          const fractions=[...html.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1]);
          assert.ok(fractions.includes(drawFraction(red,n)));
          for(const branch of branches)for(const leaf of branch.leaves){
            assert.ok(fractions.includes(drawFraction(branch.remaining[leaf.second],branch.remaining.total)));
            if(leaf.selected)assert.ok(fractions.includes(drawFraction(leaf.ways,denominator)));
          }
        }
      }
    }
    for(const replace of [false,true]){
      for(const item of [dependence(red,blue,replace),repeatAllowed(red,blue,replace)]){
        const drawing=item.steps[0].drawing;
        assert.deepEqual(drawing.task,{red,blue,mode:replace?"return":"keep-out"});
        const html=endOf(drawing);
        const fractions=[...html.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1]);
        assert.deepEqual(fractions,["red","blue"].map(first=>{
          const {red:r,total}=afterDraw(bag,first,replace);
          return drawFraction(r,total);
        }));
        assert.equal(item.answer.includes("独立ではありません"),!replace);
      }
    }
  }
  assert.throws(()=>drawPaths({red:0,blue:3,mode:"mixed"}));
});

test("chapter and review copies carry the same draw conditions as their prompts",async()=>{
  const {questionBank}=await loadContent("lessons");
  const entries=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="draw-tree"||
    (s.drawing?.kind==="trial-cases"&&"red" in s.drawing.task)));
  assert.ok(entries.length>=60);
  for(const q of entries){
    const {red,blue,mode}=q.steps.find(s=>s.drawing).drawing.task;
    assert.ok(q.prompt.includes(`赤玉 $${red}$ 個、青玉 $${blue}$ 個`),q.id);
    assert.equal(q.prompt.includes("戻して"),!["keep-out","mixed-out"].includes(mode),q.id);
    assert.equal(q.prompt.includes("色が異なる"),mode.startsWith("mixed"),q.id);
    if(mode.startsWith("mixed"))assert.equal(q.steps.at(-1).title,mode==="mixed"?"玉を戻す場合":"玉を戻さない場合",q.id);
  }
});

test("changing the first colour leaves the red count intact when a blue ball leaves the bag",async()=>{
  const {countingOperations}=await loadDisplay("../content/operations-a-counting");
  const scene=countingOperations["ma-replacement"];
  assert.ok(scene.frames[1].includes("\\frac{2}{3}"));
  assert.ok(scene.frames[2].includes("\\frac{2}{4}=\\frac{1}{2}"));
  for(let i=0;i<=100;i++){
    const html=renderToStaticMarkup(scene.draw(i/50));
    const inside=[...html.matchAll(/data-ball="(red|blue)" cx="([\d.]+)"/g)]
      .filter(m=>Number(m[2])<=190).map(m=>m[1]);
    assert.equal(inside.filter(c=>c==="red").length,2);
    if(i===0)assert.ok(!html.includes("dfrac"));
    else assert.ok(html.includes('data-tex="\\dfrac{2}{'+inside.length+'}"'));
    if(i%50===0)assert.equal(inside.length,i===50?3:4);
  }
});

test("the first tree and simultaneous draws count outcomes from their own bag",()=>{
  const pairs=frames("ma-probability-count").at(-1);
  const cards=[...pairs.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1]).filter(tex=>tex.startsWith("\\{"));
  assert.equal(cards.length,10);
  assert.equal(cards.filter(pair=>!pair.includes("B_")).length,3);
  assert.ok(lessons["ma-probability-count"].steps.at(-1).formulas[0].endsWith("\\frac3{10}"));
  const [tree,one,two]=frames("ma-probability-tree");
  const chances=html=>[...html.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(chances(tree),["1","3",...Array(3).fill(["\\frac14","\\frac34"]).flat()]);
  for(const [html,k] of [[one,1],[two,2]]){
    assert.equal(chances(html).filter(tex=>tex==="\\frac3{16}").length,k);
  }
  assert.deepEqual(lessons["ma-probability-tree"].steps.at(-1).formulas,["\\frac3{16}+\\frac3{16}=\\frac{3}{8}"]);
});

test("the reminder asks which part is left without revealing the proposed partition",async()=>{
  const {exerciseById}=await loadContent("lessons");
  const {localRepairFor}=await loadContent("local-repair");
  for(const n of [2,7]){
    const id="ma-space-construction-check-ma-construction-division-construct-ratio-"+n+"-v1";
    const repair=localRepairFor(exerciseById[id]);
    assert.ok(repair.text.includes("AP:AB=1:3"));
    assert.ok(repair.text.includes("AP:PB=1:2"));
    assert.doesNotMatch(repair.text,/2:3|2:5|3:4/);
    assert.equal(repair.check,"");
  }
});
