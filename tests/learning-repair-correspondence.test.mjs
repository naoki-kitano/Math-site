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
      if(!mixed)assert.equal(q.steps.at(-1).title,replace?"赤を戻す場合":"赤を戻さない場合");
      if(mixed){
        const action=replace?"戻してから":"戻さずに";
        assert.deepEqual(q.steps.slice(0,2).map(s=>s.title),["赤を"+action+"青","青を"+action+"赤"]);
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
  assert.match(scene.frames[0],/等確率.*青玉を戻さない.*戻す.*次に赤玉/);
  assert.doesNotMatch(scene.frames[0],/frac/);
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

test("read a sequence by index and in reverse without revealing the answer in the prompt",async()=>{
  const {exerciseById}=await loadContent("lessons");
  const {compareNumberAndTerm,indexedExamples,gapExample}=await loadContent("mathb-term-examples");
  const {readBothWays}=await loadContent("../lib/sequence-steps");
  const {picture}=await loadDisplay("StepPicture");
  const {StillIllustrations}=await loadDisplay("DiagramLayout");
  const still=drawing=>renderToStaticMarkup(React.createElement(StillIllustrations.Provider,
    {value:true},picture(drawing,"term-test")));
  const values=html=>[...html.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1]);
  const family="mb-sequences-check-mb-sequence-terms-term-";
  const prompts=new Set();
  for(const [id,step,constant,index,result,other] of [
    [family+"2-v1",-2,14,4,6,5],
    [family+"6-v1",3,-6,3,3,3],
    ["review-"+family+"2-v1",2,-5,9,13,7],
    ["review-"+family+"6-v1",-1,8,4,4,4],
  ]){
    const rule={step,constant,index},example=compareNumberAndTerm(rule),q=exerciseById[id];
    assert.equal(q.prompt,example.prompt);
    assert.equal(q.answer,example.answer);
    assert.equal(q.steps.length,1);
    assert.ok(q.answer.includes("="+result+"$"));
    assert.ok(q.answer.includes("n="+other+"$"));
    prompts.add(q.prompt.replace(/\$[^$]+\$/g,"#"));
    const {drawing}=q.steps[0];
    assert.deepEqual(drawing.task,{mode:"locate",...rule});
    const html=still(drawing);
    assert.deepEqual(values(html),["n","a_n",index,result,index,other].map(String));
    assert.match(html,/data-given="index".*data-sought="value" opacity="1".*data-given="value".*data-sought="index" opacity="1"/);
  }
  assert.equal(prompts.size,1);
  for(const step of [-4,-1,1,2,5])for(const index of [1,2,8])for(const other of [1,4,8]){
    const constant=index-step*other,rule={step,index,constant};
    const reverse=Array.from({length:10},(_,i)=>i+1).filter(n=>step*n+constant===index);
    const {value,other:found,same}=readBothWays(rule);
    assert.deepEqual(reverse,[found]);
    assert.equal(value,step*index+constant);
    assert.equal(same,index===other);
    const answer=compareNumberAndTerm(rule).answer;
    assert.equal(answer.endsWith("同じ項です。"),same);
    const examples=indexedExamples(rule);
    assert.ok(examples.read.steps[0].tex.endsWith("="+value));
    assert.deepEqual(values(still(examples.next.steps[0].drawing)),
      ["n","a_n",index,value,index+1,value+step,"+1","+1",value+1].map(String));
  }
  for(const [first,d,n] of [[9,-3,5],[0,2,4],[1,-4,3]]){
    const {steps:[s]}=gapExample(first,d,n);
    let v=first;
    const printed=[];
    for(let i=0;i<n;i++){
      printed.push("a_{"+(i+1)+"}");
      if(i){v+=d;printed.push((d>0?"+":"")+d);}
      printed.push(String(v));
    }
    assert.deepEqual(values(still(s.drawing)),printed);
    assert.ok(s.tex.endsWith("="+v));
  }
  for(const rule of [{index:3,step:2,constant:0},{index:4,step:0,constant:4},{index:1,step:-1,constant:1}]){
    assert.throws(()=>compareNumberAndTerm(rule));
  }
});

test("the introductory table moves the index while adding to the original value",async()=>{
  const {indexDemo,indexTable,differences}=await loadContent("../lib/sequence-intro");
  const {lessons:all}=await loadContent("lessons");
  const intro=all.find(l=>l.slug==="mb-sequence-terms").introduction.join("");
  assert.ok(intro.includes("a_n="+indexDemo.formula)&&intro.includes("a_{3}=5"));
  const [read,change]=lessons["mb-sequence-terms"].steps;
  assert.ok(read.diagram.beforeText&&change.diagram.beforeText&&read.text.includes("n=3"));
  assert.ok(change.text.includes("a_{3+1}")&&change.text.includes("a_{3}+1"));
  const formulas=html=>[...html.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1]);
  for(const reduced of [false,true]){
    const [first,second]=frames("mb-sequence-terms",reduced);
    const table=["a_n=2n-1","a_{1}","1","a_{2}","3","a_{3}","5","a_{4}","7"];
    assert.deepEqual(formulas(first),[...table,"a_{3}=2\\times3-1=5"]);
    assert.deepEqual(formulas(second),[...table,"a_{3+1}=a_{4}=7","a_{3}+1=5+1=6"]);
    assert.match(first,/translateX\(200%\)/);
    assert.match(second,/translateX\(300%\)/);
    assert.match(second,/data-add="true".*?data-tex="5".*?data-selected="true".*?data-tex="a_\{4\}"/);
    for(const [slug,row] of [
      ["mb-arithmetic",["3","+2","5","+2","7","+2","9"]],
      ["mb-differences",["1","+3","4","+5","9","+7","16"]],
      ["mb-geometric",["2","\\times(-2)","-4","\\times(-2)","8","\\times(-2)","-16"]],
    ])assert.deepEqual(formulas(frames(slug,reduced)[0]),row);
  }
  const changed=indexTable({step:-3,constant:11,index:2});
  assert.deepEqual(changed.terms.map(t=>t.value),[8,5,2,-1]);
  assert.deepEqual([changed.here,changed.next,changed.added],[5,2,6]);
  assert.deepEqual(differences([5,2,-1,-4]).operations,["-3","-3","-3"]);
  assert.throws(()=>indexTable({step:-3,constant:11,index:4}));
});

test("rescale the whole without changing either class frequency or red-ball probability",async()=>{
  const {compareFrequency,chooseBag,classExample,redExample}=await loadContent("junior-shares");
  const {shareFrame,compareShares}=await loadContent("../lib/count-shares");
  const {exerciseById}=await loadContent("lessons");
  const {localRepairFor}=await loadContent("local-repair");
  const {picture}=await loadDisplay("StepPicture");
  const {StillIllustrations}=await loadDisplay("DiagramLayout");
  const draw=drawing=>renderToStaticMarkup(React.createElement(StillIllustrations.Provider,
    {value:true},picture(drawing,"shares-test")));
  const ordinary="jr-frequency-quartiles-relative-",chapter="jr-data-check-"+ordinary;
  const balls="jr-data-check-jr-probability-count-";
  for(const [id,unit,part,total,other,all,larger] of [
    [ordinary+"4-v1","students",7,20,7,40,"A"],
    [ordinary+"6-v1","students",8,40,8,25,"B"],
    [chapter+"2-v1","students",8,20,9,30,"A"],
    [chapter+"4-v1","students",7,20,7,40,"A"],
    [chapter+"6-v1","students",12,40,10,25,"B"],
    ["review-"+chapter+"4-v1","students",6,30,6,24,"B"],
    [balls+"2-v1","balls",3,5,4,8,"A"],
    [balls+"6-v1","balls",5,10,4,6,"B"],
    [compareFrequency(2,5,4,10,"class"),"students",2,5,4,10,"equal"],
    [compareFrequency(3,6,4,7,"reading"),"students",3,6,4,7,"B"],
    [chooseBag(1,2,2,4),"balls",1,3,2,6,"equal"],
  ]){
    const q=typeof id==="string"?exerciseById[id]:id;
    assert.ok(q,id);
    const {drawing,text}=q.steps[0],{task}=drawing;
    assert.equal(drawing.kind,"count-shares");
    assert.deepEqual(task,{mode:"compare",unit,groups:[{part,total},{part:other,total:all}]});
    assert.equal(compareShares(task),larger);
    assert.ok(text.includes("\\frac{"+part+"}{"+total+"}")&&text.includes("\\frac{"+other+"}{"+all+"}"),text);
    const matches=larger==="equal"?"同じ":(unit==="balls"?"袋 $"+larger+"$ の方":"$"+larger+"$ 組の方");
    for(const value of [text,q.answer])assert.ok(value.includes(matches),value);
    const html=draw(drawing);
    assert.ok(html.includes("data-aligned="));
    if(typeof id==="string"&&unit==="students"){
      const reminder=localRepairFor(q);
      for(const {part,total} of task.groups)assert.ok(!reminder.text.includes("$"+part/total+"$"),id);
    }
    for(let i=0;i<=100;i++){
      const {rows:[a,b],aligned}=shareFrame(task,i/100);
      assert.ok(Math.abs(a.marked/a.whole-part/total)<1e-10);
      assert.ok(Math.abs(b.marked/b.whole-other/all)<1e-10);
      if(i===0){
        assert.equal(a.unit,b.unit);
        assert.equal(Math.sign(a.marked-b.marked),Math.sign(part-other));
      }
      if(aligned){
        assert.ok(Math.abs(a.whole-b.whole)<1e-10);
        assert.equal(Math.sign(Math.round(1e8*(a.marked-b.marked))),Math.sign(part*all-other*total));
      }else assert.ok(i<77);
    }
  }
  for(const item of [classExample(8,32),classExample(4,12),redExample(5,2),redExample(3,5)]){
    const {drawing,tex}=item.steps[0],{mode,part,total}=drawing.task;
    const html=draw(drawing);
    const children=html.match(mode==="class"?/data-row=/g:/data-outcome=/g);
    assert.equal(children.length,total);
    assert.equal((html.match(mode==="class"?/data-row="0"/g:/fill="#b3413f"/g)??[]).length,part);
    assert.ok(tex.includes("\\dfrac{"+part+"}{"+total+"}"));
    if(total===12)assert.equal(tex,"\\dfrac{4}{12}=\\dfrac{1}{3}");
  }
  assert.throws(()=>classExample(7,25));
  assert.throws(()=>redExample(5,0));
  assert.throws(()=>compareFrequency(3,2,1,6,"commute"));
});

test("the two sine intersections precede the projections and the angle selects one",async()=>{
  const {pointsAtSine,sineHeight}=await loadContent("../lib/sine-height");
  const {coordinateFigure}=await loadDisplay("Math1TrigDiagram");
  for(const [h,r] of [[3,5],[4,5],[5,13],[24,26]]){
    const {y,left,right}=pointsAtSine(h,r);
    assert.equal(y,h/r);
    assert.equal(left,-right);
    assert.ok(right>0&&Math.abs(y*y+left*left-1)<1e-12);
  }
  assert.throws(()=>pointsAtSine(5,5));
  assert.throws(()=>pointsAtSine(2,3));
  const {left,right,y,magnitude}=sineHeight;
  for(let i=0;i<=100;i++){
    const {points}=coordinateFigure("identity",2,i/100);
    const [p,a,h,q,b]=points.slice(5);
    assert.deepEqual([p.y,q.y,h.y,h.x],[y,y,y,0]);
    assert.equal(p.x,-q.x);
    assert.deepEqual([a.x,b.x],[p.x,q.x]);
    assert.equal(a.y,b.y);
    if(a.y<y)assert.deepEqual([p.x,q.x],[left,right]);
    if(p.x!==left)assert.ok(!p.label&&!q.label);
    if(a.y>0)assert.ok(!a.label&&!b.label);
    if(i===100)assert.deepEqual([a.y,p.label,q.label],[0,"P","Q"]);
  }
  const last=coordinateFigure("identity",3);
  assert.equal(last.points[5].x,left);
  assert.ok(!last.points.some(p=>p.label==="Q"));
  assert.equal(last.angle.b,5);
  const {steps,check}=lessons["m1-trig-relations"];
  const semicircle=String.raw`$0^\circ\le\theta\le180^\circ$、$r>0$。`;
  assert.deepEqual(steps.map(step=>step.condition??check),[
    semicircle,semicircle,"",String.raw`$\sin\theta=${sineHeight.sine}$。`,
  ]);
  assert.ok(steps[2].text.includes(sineHeight.sine));
  assert.ok(steps[2].formulas.at(-1).endsWith("\\pm"+magnitude));
  assert.ok(steps[3].formulas.at(-1).endsWith("-"+magnitude));
});

test("changing one record keeps all five ordered values and changes the mean by the right amount",async()=>{
  const {changeWithinBox,sameBox,raiseMean}=await loadContent("../lib/box-samples");
  assert.throws(()=>changeWithinBox([0,1,2,3,4,5,6],1,2));
  assert.throws(()=>changeWithinBox([0,1,2,3,4,5,6],2,4));
  assert.throws(()=>changeWithinBox([0,1,2,3,4,5,6],4,4));
  for(const sample of [sameBox,raiseMean,changeWithinBox([1,4,7,9,10,11,12],2,9)]){
    const {before,after,five,index,change,increases}=sample;
    for(const {values,total} of [before,after]){
      const sorted=values.toSorted((a,b)=>a-b);
      assert.deepEqual([0,1,3,5,6].map(i=>sorted[i]),five);
      assert.equal(values.reduce((a,b)=>a+b),total);
    }
    assert.deepEqual(before.values.flatMap((v,i)=>v===after.values[i]?[]:[i]),[index]);
    assert.equal(after.total-before.total,increases?change:-change);
  }
  assert.deepEqual([sameBox.before.mean,sameBox.after.mean,raiseMean.meanChange],["3","\\frac{20}{7}","\\frac{2}{7}"]);
  const [a,b,c]=frames("m1-distribution-comparison");
  const selected=html=>Array.from(html.matchAll(/m1-data-selected"><span class="formula" data-tex="(\d+)"/g),m=>Number(m[1]));
  for(const h of [a,b])assert.deepEqual(selected(h),[sameBox.from,sameBox.to]);
  for(const row of [sameBox.before,sameBox.after]){
    assert.ok(!a.includes(row.formula));
    assert.ok(b.includes(row.formula));
  }
  assert.ok(c.includes(sameBox.five.join("、")));
  assert.ok(raiseMean.increases);
});

test("Menelaus retraces only FB and both converse constructions keep the same three ratios",async()=>{
  const {cevaExample,menelausExample,remainingRatio,ratioTriangle,sideColors}=await loadContent("../lib/triangle-ratios");
  const {geometryStructureData}=await loadDisplay("MathAGeometryStructure");
  assert.deepEqual(remainingRatio({...menelausExample,bd:3,dc:5,ce:2,ea:3}),{af:5,fb:2});
  const {af,fb}=remainingRatio(menelausExample);
  const {bd,dc,ce,ea}=menelausExample;
  const distance=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  for(const [outer,{A,B,C,D,E,F}] of [[true,ratioTriangle(menelausExample)],
    ...[0,1].map(i=>[i===1,geometryStructureData("ma-geometry-converse",i).points])]){
    for(const [p,q,r,x,y] of [[B,D,C,bd,dc],[C,E,A,ce,ea],[A,F,B,af,fb]]){
      assert.ok(Math.abs(distance(p,q)/distance(q,r)-x/y)<1e-8);
    }
    assert.ok(Math.abs(distance(A,F)+(outer?-1:1)*distance(F,B)-distance(A,B))<1e-8);
  }
  const inner=ratioTriangle(cevaExample,true),outer=ratioTriangle(menelausExample);
  for(const v of "ABCDE")assert.deepEqual(inner[v],outer[v]);
  assert.notDeepEqual(inner.F,outer.F);
  for(const slug of ["ma-menelaus","ma-ceva"]){
    const [given,trace]=frames(slug);
    assert.ok(!given.includes("data-route")&&!given.includes("data-ratio"));
    assert.deepEqual(Array.from(trace.matchAll(/data-route="(\d)"/g),m=>m[1]),["0","1","2"]);
    const {steps}=lessons[slug];
    assert.ok(steps[0].condition.includes(slug==="ma-menelaus"?"一直線上":"一点で交わり")&&steps[1].diagram.animated);
    assert.ok(steps.at(-1).formulas.at(-1).includes(`AF:FB=${af}:${fb}`));
    for(const color of sideColors){
      assert.ok(trace.includes(color));
      assert.ok(steps.at(-1).formulas.every((f,i)=>i===2||f.includes(color)));
    }
  }
});

test("changing a pair of ratios changes the worked problem, trace, product and answer together",async()=>{
  const {workedRatio}=await loadContent("side-ratios");
  for(const external of [true,false]){
    const task={bd:3,dc:4,ce:2,ea:5,external};
    const {prompt,steps}=workedRatio(task);
    assert.match(prompt,/BD:DC=3:4.*CE:EA=2:5/);
    assert.ok(!prompt.includes("10:3"));
    assert.deepEqual(steps[0].drawing.task,task);
    for(const part of ["3}{4","2}{5","AF}{FB"])assert.ok(steps[1].tex.includes(part));
    assert.ok(steps[2].text.includes("AF:FB=10:3"));
  }
  assert.throws(()=>workedRatio({bd:4,dc:1,ce:2,ea:3,external:true}));
});

test("coin counts include the observed column, approach the selected end and compare the unrounded estimate",async()=>{
  const {coinSimulation,countCoinTail,upperCoinExample,lowerCoinExample,coinDecision}=await loadContent("coin-simulation");
  const {counts,tosses,trials}=coinSimulation;
  for(let observed=0;observed<=tosses;observed++){
    for(const side of ["upper","lower"]){
      const tail=countCoinTail(observed,side);
      const included=counts.map((_,i)=>i).filter(i=>side==="upper"?i>=observed:i<=observed);
      if(side==="lower")included.reverse();
      assert.deepEqual(tail.bins,included);
      assert.deepEqual(tail.frequencies,included.map(i=>counts[i]));
      const count=included.reduce((total,i)=>total+counts[i],0);
      assert.deepEqual([tail.count,tail.trials,tail.percent],[count,trials,100*count/trials]);
    }
  }
  assert.deepEqual([upperCoinExample.bins,upperCoinExample.frequencies,upperCoinExample.count],[[9,10],[99,11],110]);
  assert.deepEqual([lowerCoinExample.bins,lowerCoinExample.frequencies,lowerCoinExample.count],[[2,1,0],[428,105,11],544]);
  assert.equal(coinDecision(upperCoinExample).comparison,String.raw`1.1\%\le 5\%`);
  assert.equal(coinDecision(lowerCoinExample).comparison,String.raw`5.44\%>5\%`);
  const at=countCoinTail(1,"upper",[38,1,1]);
  const above=countCoinTail(1,"upper",[37,1,1]);
  assert.match(coinDecision(at).conclusion,/疑う材料/);
  assert.match(coinDecision(above).conclusion,/疑うには至りません/);
  assert.throws(()=>countCoinTail(-1,"lower"));
  assert.throws(()=>countCoinTail(11,"upper"));
  assert.throws(()=>countCoinTail(1,"upper",[0,0]));
  const slug="m1-hypothesis-thinking";
  const [all,chosen,estimate]=frames(slug);
  assert.doesNotMatch(all,/data-observation/);
  assert.deepEqual([...chosen.matchAll(/data-observation="(\d+)"/g)].map(m=>+m[1]),upperCoinExample.bins);
  assert.match(chosen,/99\+11\}=110/);
  assert.match(estimate,/\\frac\{110\}\{10000\}=1\.1\\%/);
  assert.match(frames(slug,false)[1],/visibility:hidden/);
  assert.match(chosen,/visibility:visible/);
  assert.deepEqual(lessons[slug].steps[3].formulas,[coinDecision(upperCoinExample).comparison]);
});

test("distance and projection keep the same triangle while changing the viewing direction",async()=>{
  const {firstDistances,sideDistances,firstProjection,baseProjection,boxScene}=await loadContent("../lib/box-geometry");
  const id="ma-space-angle-distance",steps=lessons[id].steps;
  const start=frames(id,false),end=frames(id);
  const tex=html=>Array.from(html.matchAll(/data-tex="([^"]+)"/g),m=>m[1]).sort();
  const edges=html=>[...html.matchAll(/data-edge="[^"]+" x1="[^"]+" y1="[^"]+" x2="[^"]+" y2="[^"]+"/g)].map(m=>m[0]);
  assert.deepEqual(firstDistances.task,{kind:"distance",base:3,height:4});
  assert.equal(firstDistances.diagonal,5);
  assert.equal(firstDistances.calculation,String.raw`EB=\sqrt{3^2+4^2}=5`);
  assert.equal(steps[1].formulas[0],firstDistances.calculation);
  assert.equal(sideDistances(12,9).extra,6);
  assert.throws(()=>sideDistances(1,2));
  assert.throws(()=>sideDistances(-3,4));
  for(const i of [0,1]){
    assert.deepEqual(tex(end[i]),["3","4","A","B","E"]);
    assert.match(end[i],/data-edge="BE"/);
    assert.match(end[i],/data-edge="EA"/);
  }
  assert.deepEqual(firstProjection.task,{kind:"projection",top:"G",bottom:"A",foot:"C"});
  assert.equal(steps[3].formulas[0],"\\angle GAC");
  assert.doesNotMatch(end[2],/data-angle=/);
  assert.match(end[3],/data-angle="GAC"/);
  for(const i of [2,3])assert.deepEqual(tex(end[i]),["A","C","G"]);
  for(const i of [0,2]){
    assert.match(start[i],/data-time="0"/);
    assert.match(end[i],/data-time="0\.46"/);
    assert.ok(edges(end[i]).length);
    assert.deepEqual(edges(end[i]),edges(start[i+1]));
    assert.match(end[i+1],/data-focus="1" data-context="0"/);
    assert.ok(steps[i].diagram.animated&&steps[i+1].diagram.animated);
  }
  assert.equal(baseProjection("F","D").angle,"FDB");
  for(const pair of [["G","C"],["A","G"],["G","E"]])assert.throws(()=>baseProjection(...pair));
  for(const task of [firstDistances.task,firstProjection.task]){
    const plan=boxScene(task,0);
    for(let i=0;i<=50;i++)assert.deepEqual(boxScene(task,i/50).points,plan.points);
  }
});

test("tangent coordinates, rise and run, the vertical line and the oblique line agree",async()=>{
  const {throughContact,throughOutside,pivotFrame}=await loadContent("../lib/circle-tangents");
  const id="circle-tangents",steps=lessons[id].steps;
  const [a,b]=throughContact.point,[x,y]=throughOutside.point;
  assert.equal(a*a+b*b,throughContact.radius**2);
  assert.equal(x,throughOutside.radius);
  const final=frames(id);
  assert.deepEqual(Array.from(final[1].matchAll(/data-tex="([^"]+)"/g),m=>m[1]),["4","3","C","T"]);
  assert.match(steps[1].formulas[0],/y-3=-\\dfrac\{4\}\{3\}\(x-4\)/);
  const {C,unit,branches:[other,vertical]}=pivotFrame(throughOutside,1);
  assert.ok(Math.abs(vertical.H[0]-C[0]-x*unit)<1e-6&&Math.abs(vertical.H[1]-C[1])<1e-6);
  assert.ok(Math.abs((C[1]-other.H[1])/unit-y-.75*((other.H[0]-C[0])/unit-x))<1e-6);
  // The first frame can stay on screen while the animation loads.
  // Neither the closest point nor the two future named feet are contacts yet.
  const start=frames(id,false);
  assert.match(start[0],/data-second=""/);
  assert.doesNotMatch(final[0],/data-second=""/);
  assert.match(steps[0].question,/接したとき.*最も近い点.*T.*垂直/);
  assert.doesNotMatch(start[2],/data-tex="[AB]"/);
  for(const foot of ["A","B"])assert.ok(final[2].includes(`data-tex="${foot}"`));
  assert.match(steps[2].question,/接したとき.*A,B.*x=2/);
  assert.match(steps[4].question,/16m=12.*y-4=\\frac\{3\}\{4\}\(x-2\)/);
});

test("a compass drawing describes this step without naming later points or conclusions",async()=>{
  const {straightLines,bisectors,tangents,divisions,checkPartition}=await loadContent("matha-constructions");
  const {default:Compass}=await loadDisplay("ConstructionPicture");
  const {StillIllustrations}=await loadDisplay("DiagramLayout");
  const cases=[
    [straightLines("perpendicular")[0],["ABP","ABPQ","ABPQ"]],
    [straightLines("parallel")[0],["ABP","ABPQ","PTUCD","ABPQCD"]],
    [bisectors("bisect-angle")[0],["OPQ","OPQR","OPQR"]],
    [bisectors("bisect-segment")[0],["ABPQ","ABPQ","ABMPQ"]],
    [tangents("tangent-point")[0],["OT","OTAB","OT"]],
    [tangents("tangent-outside")[0],["OPM","MOPTU","OPTU"]],
    [divisions("divide")[0],["ABDC","CBDP","ABP"]],
    [divisions("ratio")[2],["ABDC","CBDP","ABCDP"]],
    [checkPartition(2,5,5),["ABDC","CBDP","APB"]],
  ];
  assert.match(cases[0][0].steps[0].title,/垂直二等分線/);
  assert.match(cases[1][0].steps[0].title,/垂線.*二度.*平行/);
  for(const [{steps},points] of cases){
    assert.equal(steps.length,points.length);
    const spoken=steps.map(({drawing:{task}},i)=>{
      const el=React.createElement(Compass,{task});
      const html=renderToStaticMarkup(React.createElement(StillIllustrations.Provider,{value:true},el));
      const label=html.match(/<svg role="img" aria-label="([^"]+)"/)?.[1];
      assert.ok(label,task.kind);
      assert.doesNotMatch(label,/[$\\]/);
      const visible=new Set(Array.from(html.matchAll(/data-point="([A-Z])"/g),m=>m[1]));
      const named=new Set(label.match(/[A-Z]/g));
      for(const id of named)assert.ok(visible.has(id),label);
      for(const id of points[i])assert.ok(named.has(id),label);
      if(task.kind==="ratio"&&i===2)assert.match(label,new RegExp(`AP (?:はそれぞれ|が) ${task.part} 区間分.*PB (?:はそれぞれ|が) ${task.count-task.part} 区間分`));
      return label;
    });
    assert.equal(new Set(spoken).size,steps.length);
    const kind=steps[0].drawing.task.kind;
    if(kind==="parallel")assert.doesNotMatch(spoken.slice(0,-1).join(""),/平行/);
    if(kind.startsWith("tangent-"))assert.doesNotMatch(spoken.slice(0,-1).join(""),/直交|接線/);
  }
});

test("only F changes from internal to external for the chapter converse, keeping the product and side colours",async()=>{
  const {compareCevaPositions}=await loadContent("matha-geometry-questions");
  const {RatioTrace}=await loadDisplay("TriangleRatios");
  const diagram=(step,reduced)=>renderToStaticMarkup(React.createElement(RatioTrace,{task:step.drawing.task,reduced}));
  const {ratioTriangle,sideColors}=await loadContent("../lib/triangle-ratios");
  const {f}=await loadContent("matha-authoring");
  for(const [bd,dc,ce,ea,af,fb] of [[1,2,2,5,5,1],[2,3,3,4,2,1],[3,4,2,5,10,3]]){
    const q=compareCevaPositions(bd,dc,ce,ea);
    const inner=ratioTriangle(q.steps[0].drawing.task);
    const outer=ratioTriangle(q.review.steps[0].drawing.task);
    for(const name of "ABCDE")assert.deepEqual(inner[name],outer[name]);
    assert.notDeepEqual(inner.F,outer.F);
    for(const [external,item] of [[false,q],[true,q.review]]){
      const [first,last]=item.steps;
      assert.match(first.title,/チェバ.*逆/);
      assert.ok(item.prompt.includes(`$BD:DC=${bd}:${dc}$、$CE:EA=${ce}:${ea}$、$AF:FB=${af}:${fb}$`));
      const {task}=first.drawing;
      assert.deepEqual(task,{bd,dc,ce,ea,external,given:{af,fb},comparePositions:true});
      assert.deepEqual(last.drawing.task,{...task,conclusion:true});
      const ratios=diagram(first,true),start=diagram(last,false),complete=diagram(last,true);
      assert.doesNotMatch(ratios,/data-conclusion|data-meeting|一直線上|一点で交わる/);
      assert.doesNotMatch(start,/data-meeting/);
      assert.equal(complete.includes("data-meeting"),!external);
      assert.ok(complete.includes(external?"一直線上":"一点で交わる"));
      const routes=html=>[...html.matchAll(/<g data-route="(\d)">([\s\S]*?)<g data-ratio="\d" opacity="1"/g)].map(m=>m[2]);
      assert.equal(routes(ratios).length,3);
      assert.deepEqual(routes(start),routes(ratios));
      assert.deepEqual(routes(complete),routes(ratios));
      const {A,B,F}=ratioTriangle(task);
      assert.equal(F[1]>B[1],external);
      assert.ok(Math.abs(Math.hypot(F[0]-A[0],F[1]-A[1])*fb-Math.hypot(F[0]-B[0],F[1]-B[1])*af)<1e-7);
      const terms=[[bd,dc],[ce,ea],[af,fb]].map(([a,b],i)=>`\\textcolor{${sideColors[i]}}{${f(a,b)}}`);
      assert.ok(last.text.startsWith("$"+terms.join("\\cdot")+"=1$"));
      // The question can be above the phone viewport when the drawing is in view.
      assert.match(last.text,external?/外点.*三直線が一点で交わるとはいえません。.*メネラウスの定理の逆.*一直線上/:/チェバの定理の逆.*三直線が一点で交わるといえます。/);
    }
  }
  assert.throws(()=>compareCevaPositions(1,2,2,1));
});

test("the first angle stays on the starting ray while the signed turn changes the slope",async()=>{
  const {questionBank,lessons:units}=await loadContent("lessons");
  const {turnParts,partsAt}=await loadContent("../lib/compound-angle");
  const {AdditionPlot}=await loadDisplay("AdditionPicture");
  const items=[...questionBank,...units.flatMap(unit=>unit.examples)];
  const start=html=>html.match(/<g data-start-angle=""[\s\S]*?<\/g>/)?.[0];
  const seen=new Set();
  for(const {steps} of items){
    for(const {text,tex,drawing} of steps){
      if(drawing?.kind!=="addition"||drawing.task.fn!=="tan")continue;
      const task=drawing.task;
      const {a,b}=turnParts(task);
      const [first,last]=[false,true].map(reduced=>renderToStaticMarkup(
        React.createElement(AdditionPlot,{task,reduced})));
      assert.match(start(first),/\\alpha/);
      assert.equal(start(last),start(first));
      assert.ok(last.includes(b<0?"-\\beta":"\\beta"));
      const {x,y}=partsAt(task,1);
      const d=1-Math.tan(a)*Math.tan(b),n=Math.tan(a)+Math.tan(b);
      const scale=Math.cos(a)*Math.cos(b);
      assert.ok(Math.abs(d*scale-x)<1e-9&&Math.abs(n*scale-y)<1e-9);
      if(Math.abs(d)<1e-9){
        assert.match(last,/data-zero-x="true"/);
        assert.match(text,/定義されません/);
        assert.equal(tex,undefined);
        seen.add("vertical");
      }else{
        const sign=b<0?"-":"+";
        const angle="(\\alpha"+sign+"\\beta)";
        assert.ok(text.includes("\\cos\\alpha\\cos\\beta"));
        assert.ok(tex.includes("\\sin"+angle)&&tex.includes("\\cos"+angle));
        assert.ok(tex.includes("\\tan\\alpha"+sign+"\\tan\\beta"));
        assert.ok(tex.includes("1"+(b<0?"+":"-")+"\\tan\\alpha\\tan\\beta"));
        seen.add(d<0?"negative":sign);
      }
    }
  }
  assert.deepEqual(seen,new Set(["+","-","negative","vertical"]));
});

test("two known tangents can give a vertical radius, a negative run, or a horizontal radius",async()=>{
  const {additionReview}=await loadContent("addition-exercises");
  const make=(first,second,sign)=>additionReview({fn:"tan",first,second,sign});
  const vertical=make([1,2],[2,1],1);
  assert.match(vertical.answer,/定義されません/);
  assert.ok(vertical.steps.every(s=>!s.tex));
  assert.match(vertical.steps[0].text,/=0/);
  assert.equal(vertical.steps[0].drawing.kind,"addition");
  assert.equal(make([2,1],[3,1],1).answer,"$-1$。");
  assert.equal(make([2,1],[2,1],-1).answer,"$0$。");
});

test("a translated parabola uses the same offsets to move points and recover the original input",async()=>{
  const {parabolaTranslation,parabolaOffset,translationStart}=await loadContent("first-visuals");
  const {translation}=await loadContent("math1-function-foundations");
  assert.ok(translation.lesson.introduction.some(line=>line.includes("$y=(x-2)^2+1$")));
  for(const model of [translationStart,parabolaTranslation(1,2)]){
    const {right,up,movedX,originalX,height,finalHeight}=model;
    assert.ok(model.text.includes(`右へ $${right}$`));
    assert.equal(movedX,`u+${right}`);
    assert.equal(originalX,`x-${right}`);
    assert.equal(height,`(${originalX})^2`);
    assert.equal(finalHeight,`${height}+${up}`);
    assert.ok(model.afterRight.includes(`$x=${movedX}$`)&&model.afterRight.includes(`$u=${originalX}$`));
    assert.ok(model.movingUp.includes(`上へ $${up}$`)&&model.afterUp.includes(`高さにも $${up}$`));
    for(let i=0;i<=40;i++){
      const {h,k}=parabolaOffset(i/20,model);
      assert.ok(Math.abs(h-right*Math.min(i,20)/20)<1e-10);
      assert.ok(Math.abs(k-up*Math.max(0,i-20)/20)<1e-10);
      for(const u of [-1,0,1]){
        const x=u+h,y=u**2+k;
        assert.ok(Math.abs(y-((x-h)**2+k))<1e-10);
        if(i===20)assert.equal(y,(x-right)**2);
        if(i===40)assert.equal(y,(x-right)**2+up);
      }
    }
  }
});

test("the horizontal and vertical rules wait for the corresponding displacement",async()=>{
  const {default:Reading}=await loadDisplay("TranslationReading");
  for(const [stage,moving,caption,formula] of [
    [0,false,"横座標はどう変わりますか","y=x^2"],
    [1,true,"横座標はどう変わりますか"],
    [1,false,"のまま","y=(x-2)^2"],
    [2,true,"次は上へ"],
    [2,false,"どの点の高さにも","y=(x-2)^2+1"],
  ]){
    const html=renderToStaticMarkup(React.createElement(Reading,{stage,moving}));
    const visible=[...html.matchAll(/<p aria-hidden="false">([\s\S]*?)<\/p>/g)];
    assert.equal(visible.length,1);
    assert.ok(visible[0][1].replace(/<[^>]+>/g,"").includes(caption));
    assert.ok(html.includes(`class="mathi-translation-formula" aria-hidden="${moving}"`));
    if(formula)assert.ok(html.includes(`data-tex="${formula}"`));
    else assert.ok(!visible[0][1].includes("u=x-2"));
  }
});
