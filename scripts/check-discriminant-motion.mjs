import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Recover the scale from the actual graph. The same unit must work on both
// axes throughout the motion, even as two roots merge into one.
function record(el,end) {
  const host=el.querySelector(".operation-drawing");
  window.operationFrames=[];
  function sample() {
    const t=Number(host.dataset.position);
    const lines=host.querySelectorAll("line");
    const points=host.querySelector("polyline").points;
    window.operationFrames.push({
      t,
      origin:[lines[1].x1.baseVal.value,lines[0].y1.baseVal.value],
      curve:Array.from({length:points.numberOfItems},(_,i)=>{
        const p=points.getItem(i);
        return [p.x,p.y];
      }),
      dots:[...host.querySelectorAll("circle")].map(c=>[c.cx.baseVal.value,c.cy.baseVal.value,c.getAttribute("fill")]),
    });
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to) {
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  const close=(x,y)=>assert.ok(Math.abs(x-y)<.001,`${x} vs ${y}`);
  const {origin:[x0,y0],curve}=frames[0];
  const [x,y]=curve[0];
  const scale=(x-x0)**2/(curve[(curve.length-1)/2][1]-y);
  assert.ok(scale>0);
  for(const frame of frames) {
    const k=frame.t-1;
    close(frame.origin[0],x0);
    close(frame.origin[1],y0);
    for(const [px,py] of frame.curve)close((y0-py)/scale,((px-x0)/scale)**2+k);
    const roots=frame.dots.filter(([, ,color])=>color==="#936114");
    const expected=k<0?[-Math.sqrt(-k),Math.sqrt(-k)]:k===0?[0]:[];
    assert.equal(roots.length,expected.length);
    roots.forEach(([px,py],i)=>{
      close((px-x0)/scale,expected[i]);
      close(py,y0);
    });
    // At the double root a second vertex marker would paint over the root.
    assert.equal(frame.dots.length,expected.length+Number(k!==0));
    if(k!==0){
      const [vx,vy]=frame.dots.find(([, ,color])=>color==="#176c82");
      close(vx,x0);
      close((y0-vy)/scale,k);
    }
  }
}

function checkState(result,stage){
  const k=stage-1;
  assert.deepEqual(result.labels,["x","y",...(k===-1?["-1","1"]:[]),`(0,${k})`]);
}
await checkOperations({
  prefix:"discriminant",cases:[["discriminant","roots",2],["chapter-two-check","roots",2]],
  record,checkFrames,checkState,
});
