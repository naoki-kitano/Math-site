import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Read the tick positions in the rendered graph. A guide connects the
// assigned value to the axes, never the two one-sided limits to each other.
function record(el,end){
  const host=el.querySelector(".operation-drawing");
  const labels=[...host.querySelectorAll("foreignObject")].map(f=>({
    tex:f.querySelector("[data-tex]").dataset.tex,
    x:f.x.baseVal.value+f.width.baseVal.value/2,
    y:f.y.baseVal.value+parseFloat(f.firstElementChild.style.lineHeight)/2,
  }));
  const x=n=>labels.find(l=>l.tex===String(n)).x;
  const y=n=>labels.findLast(l=>l.tex===String(n)).y;
  const readX=v=>(v-x(0))/(x(1)-x(0));
  const readY=v=>2+2*(v-y(2))/(y(4)-y(2));
  const point=p=>[readX(p.x),readY(p.y)];
  window.operationFrames=[];
  function sample(){
    const g=host.querySelector('[data-curve="continuity"]');
    const t=Number(host.dataset.position);
    const lines=[...g.querySelectorAll("polyline")].map(line=>{
      const pts=line.points;
      return [point(pts.getItem(0)),point(pts.getItem(pts.numberOfItems-1))];
    });
    const dots=[...g.querySelectorAll("circle")].map(dot=>({
      open:dot.getAttribute("fill")==="white",
      x:readX(dot.cx.baseVal.value),y:readY(dot.cy.baseVal.value),
    }));
    window.operationFrames.push({t,lines,dots});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  const close=(x,y)=>assert.ok(Math.abs(x-y)<.002,`${x} vs ${y}`);
  for(const k of [.25,.5,.75])assert.ok(frames.some(f=>Math.abs(f.t-from-k*(to-from))<.17),"undersampled movement");
  for(const {t,lines,dots} of frames){
    const right=t<1?2:t>2?4:2*t;
    const value=t<1?4-2*t:t>2?2*t-2:2;
    assert.equal(lines.length,4);
    const [left,branch,vertical,horizontal]=lines;
    close(left[1][0],1);
    close(branch[0][0],1);
    for(const [x,y] of left)close(y,x+1);
    for(const [x,y] of branch)close(y,x-1+right);
    for(const [x] of vertical)close(x,1);
    close(vertical[0][1],0);
    close(vertical[1][1],value);
    for(const [,y] of horizontal)close(y,value);
    for(const d of dots)close(d.x,1);
    const solid=dots.filter(d=>!d.open);
    assert.equal(solid.length,1);
    close(solid[0].y,value);
    const open=dots.filter(d=>d.open);
    const holes=[...new Set([2,right])].filter(limit=>limit!==value);
    assert.equal(open.length,holes.length);
    holes.forEach((h,i)=>close(open[i].y,h));
  }
}

await checkOperations({prefix:"continuity",cases:[["m3-continuity","continuity",3]],record,checkFrames});
