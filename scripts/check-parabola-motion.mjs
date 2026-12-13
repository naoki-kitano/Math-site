import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

function record(el,end){
  const scene=el.querySelector("[data-parabola-turn]");
  const point=(e,i)=>[e["x"+i].baseVal.value,e["y"+i].baseVal.value];
  window.operationFrames=[];
  function sample(){
    const t=Number(scene.dataset.parabolaTurn);
    const directrix=scene.querySelector("[data-focus-line] line");
    const distances=[...scene.querySelectorAll("[data-equal-lengths] line")];
    const path=scene.querySelector("[data-trajectory] path");
    const labels=[...scene.querySelectorAll("[data-tex]")].map(n=>n.dataset.tex);
    window.operationFrames.push({
      t,labels,
      directrix:[point(directrix,1),point(directrix,2)],
      distances:distances.map(e=>[point(e,1),point(e,2)]),
      points:[...scene.querySelectorAll("circle")].map(dot=>[dot.cx.baseVal.value,dot.cy.baseVal.value]),
      path:path.getAttribute("d"),
    });
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  const close=(a,b,tolerance=.0002)=>assert.ok(Math.abs(a-b)<tolerance,"expected "+b+" measured "+a);
  const distance=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  assert.ok(new Set(frames.map(f=>f.t)).size>5,"undersampled rotation");
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const {t,directrix:[a,b],distances,points:[f,h,p],path,labels} of frames){
    const [x,y]=a,dx=b[0]-x,dy=b[1]-y;
    const gap=([u,v])=>Math.abs((u-x)*dy-(v-y)*dx)/Math.hypot(dx,dy);
    close(distance(f,[160,86]),26);
    close(f[0]-160,26*Math.cos(t*Math.PI/2));
    close(f[1]-86,-26*Math.sin(t*Math.PI/2));
    close(gap(h),0);
    close(distance(f,p),52);
    close(distance(h,p),gap(p));
    close(distance(h,p),52);
    for(const [i,[u,v]] of distances.entries()){
      close(distance(u,i?h:f),0);
      close(distance(v,p),0);
    }
    // Every sample of the visible path (not just P) must be equidistant.
    const numbers=path.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi).map(Number);
    assert.ok(numbers.length>=130);
    for(let i=0;i<numbers.length;i+=2){
      const q=numbers.slice(i,i+2);
      close(gap(q),distance(f,q));
    }
    for(const key of ["x","y","O","H","P"])assert.ok(labels.includes(key),key);
    if(t>0&&t<1)assert.ok(labels.includes("F")&&!labels.some(v=>v.includes("=")));
  }
}

await checkOperations({
  prefix:"parabola",record,checkFrames,
  checkState({labels},stage){
    for(const tex of stage?["F(0,2)","y=-2"]:["F(2,0)","x=-2"])assert.ok(labels.includes(tex),tex);
  },
  cases:[["mc-conics-check","rotate",1]],
});
