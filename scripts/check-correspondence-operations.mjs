import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Read actual segment lengths, vectors and arcs from the SVG on each frame.
// Do not use the site's formula for drawing the cube or either focal radius.
function record(el,end){
 const fig=el.querySelector(".structure-diagram figure"),svg=fig.querySelector("svg");
 const caption=fig.querySelector("figcaption");
 const rulers=[...svg.querySelectorAll("g[data-power]")];
 const orange=svg.querySelector(".jr-strip-second");
 const frames=window.operationFrames=[];
 function sample(){
  const t=Number(fig.dataset.position);
  const info={t,stage:Number(el.dataset.stage)};
  if(caption)info.hasCaption=getComputedStyle(caption).visibility==="visible";
  if(rulers.length){
   info.vectors=rulers.map(ruler=>{
    const ray=ruler.querySelector("line"),circle=ruler.querySelector("circle");
    const x=ray.x2.baseVal.value,y=ray.y2.baseVal.value,r=circle.r.baseVal.value;
    const dot=ruler.querySelector("circle:last-child");
    return {
     x:(x-circle.cx.baseVal.value)/r,y:(circle.cy.baseVal.value-y)/r,
     offset:Math.hypot(dot.cx.baseVal.value-x,dot.cy.baseVal.value-y),
     points:ruler.querySelectorAll("circle[fill]:not([fill=none])").length,
    };
   });
  }else if(orange){
   const first=svg.querySelector(".jr-strip-first").getBoundingClientRect();
   const second=orange.getBoundingClientRect();
   const unit=svg.querySelector(".jr-strip-track").getBoundingClientRect().width/6;
   info.pieces={
    a:first.width/unit,b:second.width/unit,gap:(second.left-first.right)/unit,
    row:(second.top-first.top)/first.height,
    caption:caption.querySelector("[data-tex]").dataset.tex,
    cuts:[...svg.querySelectorAll(":scope > .jr-strip-rule")].map(line=>line.getTotalLength()),
   };
  }else if(fig.matches(".ma-bag")){
   const [red,all]=svg.querySelectorAll(":scope > path");
   const span=path=>[path.getPointAtLength(0).x,path.getPointAtLength(path.getTotalLength()).x];
   const formula=el.querySelector(".formula-correspondence-lines");
   const tokens=[...svg.querySelectorAll("circle")];
   info.bag={
    // The other four balls are a reference for the one being removed.
    // A change of caption or the final link must not move them on screen.
    fixed:tokens.slice(1).flatMap(el=>{
     const box=el.getBoundingClientRect();
     return [box.x+box.width/2,box.y+box.height/2];
    }),
    centers:tokens.map(c=>c.cx.baseVal.value),
    red:span(red),all:span(all),
    fraction:getComputedStyle(formula).visibility==="visible"?formula.querySelector("[data-tex]").dataset.tex:null,
   };
  }else{
   const [left,right]=svg.querySelectorAll("path[stroke-width='3'],path[stroke-width='3.2']");
   const [a,b]=svg.querySelectorAll("path[stroke-width='8']");
   info.radii=[left,right,a,b].map(path=>path.getTotalLength());
  }
  frames.push(info);
  if(t!==end)requestAnimationFrame(sample);
 }
 sample();
}
function checkFrames(frames,kind,from,to){
 const near=(a,b)=>assert.ok(Math.abs(a-b)<.002,`${kind} ${a} != ${b}`);
 near(frames[0].t,from);
 near(frames.at(-1).t,to);
 for(const k of [.25,.5,.75]){
  assert.ok(frames.some(f=>Math.abs(f.t-(from+(to-from)*k))<.2),`${kind} ${from}→${to} undersampled: ${frames.map(f=>f.t.toFixed(2))}`);
 }
 for(const f of frames){
  const {t}=f;
  if(kind==="roots"){
   const [z,w]=f.vectors;
   near(z.offset,0);near(w.offset,0);
   near(Math.hypot(z.x,z.y),1);near(Math.hypot(w.x,w.y),1);
   near(w.x,z.x**3-3*z.x*z.y**2);
   near(w.y,3*z.x**2*z.y-z.y**3);
   near(z.x,Math.cos(t*2*Math.PI/3));
   near(z.y,Math.sin(t*2*Math.PI/3));
   if(t===to){
    assert.equal(z.points,to+1);
    near(w.x,1);near(w.y,0);
   }
  }else if(kind==="fractions"){
   const {a,b,row,gap,caption,cuts}=f.pieces;
   near(a,3);near(b,2);
   assert.ok(row>=.999||gap>=-.001,"a sixth overlaps another sixth");
   assert.equal(caption.includes("\\dfrac56"),t===2,"total before the pieces meet");
   if(t===2){near(row,0);near(gap,0);near(a+b,5)}
   near(cuts[0],26);
   assert.equal(cuts.length,5);
   for(const extra of cuts.slice(1))near(extra,26*Math.min(t,1));
  }else if(kind==="bag"){
   const {centers,red,all,fraction}=f.bag;
   assert.equal(centers.length,5);
   for(const [i,x] of f.bag.fixed.entries())
    assert.ok(Math.abs(x-frames[0].bag.fixed[i])<=1,`fixed ball ${2+Math.floor(i/2)} moved during ${from}→${to}`);
   assert.ok(centers.every((x,i)=>i===0||x-centers[i-1]>43));
   assert.deepEqual(centers.slice(1),[120,176,232,288]);
   near(centers[0],64-38*(1-Math.abs(t-1)));
   near(red[0],all[0]);
   near(red[1],202);near(all[1],314);
   if(t===f.stage){
    const count=([a,b])=>centers.filter(x=>x>a&&x<b).length;
    const r=count(red),n=count(all);
    assert.equal(r,t===1?2:3);assert.equal(n,r+2);
    assert.ok(fraction.endsWith("\\frac"+r+n),"the formula and the two ranges disagree");
   }else assert.equal(fraction,null,"destination fraction shown while drawing");
  }else{
   const [left,right,a,b]=f.radii;
   near(left,a);near(right,b);near(left+right,186);
   assert.equal(f.hasCaption,t===f.stage,"a numerical distance belongs to a stationary point");
  }
 }
}
const panel={hash:"basics",selector:".formula-correspondence",panelSelector:".structure-diagram figure",topSelector:".formula-correspondence-readout"};
await checkOperations({
 prefix:"correspondence-operation",record,checkFrames,stepped:true,
 cases:[
  ["jr-fractions","fractions",2,panel],
  ["mc-complex-roots","roots",2,panel],
  ["mc-ellipse","ellipse",2,panel],
  ["ma-replacement","bag",2,panel],
 ],
});
