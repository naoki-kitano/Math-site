import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Measure the SVG itself, independently of the module that computes its roots.
function record(el,end){
  const host=el.querySelector(".operation-drawing");
  window.operationFrames=[];
  function sample(){
    const g=host.querySelector('[data-curve="intermediate"]');
    const pos=dot=>[dot.cx.baseVal.value,dot.cy.baseVal.value];
    const t=Number(host.dataset.position);
    const points=g.querySelector("polyline").points;
    window.operationFrames.push({
      t,
      ends:[...g.children].filter(n=>n.localName==="circle").slice(0,2).map(pos),
      curve:Array.from({length:points.numberOfItems},(_,i)=>{
        const p=points.getItem(i);
        return [p.x,p.y];
      }),
      marks:[...g.querySelectorAll("[data-intersection]")].map(n=>[Number(n.dataset.intersection),...pos(n.querySelector("circle"))]),
    });
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  const close=(x,y,margin=.02)=>assert.ok(Math.abs(x-y)<margin,`${x} vs ${y}`);
  const [[left,bottom],[right,top]]=frames[0].ends;
  const zero=(top+bottom)/2,unit=(bottom-top)/2;
  for(const k of [.25,.5,.75])assert.ok(frames.some(({t})=>Math.abs(t-from-k*(to-from))<.15),"undersampled transition");
  for(const {t,ends,curve,marks} of frames){
    assert.deepEqual(ends,frames[0].ends);
    assert.equal(marks.length,t<.5?0:t<=1.25?1:3);
    const count=curve.length;
    close(curve[0][1],bottom);
    close(curve[count-1][1],top);
    for(const [v,x,y] of marks){
      close(y,zero);
      close(x,left+(right-left)*v);
      const j=curve.findIndex(([u])=>u>=x);
      assert.ok(j>0);
      const [a,b]=curve[j-1],[c,d]=curve[j];
      close(b+(x-a)*(d-b)/(c-a),y,.12);
    }
    if(t===2){
      marks.forEach(([v],i)=>close(v,[1/6,1/2,5/6][i],1e-12));
      for(const [x,y] of curve){
        const u=(x-left)/(right-left);
        close(y,zero+unit*Math.cos(3*Math.PI*u),.025);
      }
    }
  }
}

function checkState(result,stage){
  const ticks=result.labels.filter(tex=>tex.includes("frac"));
  assert.deepEqual(ticks,[[],["\\frac12"],["\\frac16","\\frac12","\\frac56"]][stage]);
}

await checkOperations({
  prefix:"intersection",cases:[["m3-intermediate-value","crossings",2]],
  record,checkFrames,checkState,
});
