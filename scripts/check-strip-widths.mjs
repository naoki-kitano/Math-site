// Equal increments in t do not give equal increments in x. Check the
// projected widths and both coordinates against the axes actually drawn.
import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

function record(el,end){
  const drawing=el.querySelector(".operation-drawing");
  const strip=drawing.querySelector("[data-strip-widths]");
  const svg=strip.ownerSVGElement;
  // Read the graph scale from the 0, 1 ticks, independently of its window.
  const ticks=[...svg.querySelectorAll(":scope > g:has(> foreignObject)")].map(g=>{
    const path=g.querySelector("path:last-of-type");
    const {x,y}=path.getPointAtLength(0);
    return {tex:g.querySelector("[data-tex]").dataset.tex,x,y};
  });
  const start=ticks.find(tick=>tick.tex==="0").x;
  const stop=ticks.find(tick=>tick.tex==="1"&&tick.x>start).x;
  const top=ticks.find(tick=>tick.tex==="1"&&tick.x<start).y;
  // Keep the whole curve label in the blank space between the two
  // vertical guides, above the horizontal line at y = 1.
  const split=ticks.find(tick=>tick.tex==="\\frac{1}{4}").x;
  // WebKit returns local (0, 0) from getBBox on a foreignObject.
  // Compare the rendered corners and the ticks in the same SVG coordinates.
  const label=strip.querySelector("foreignObject:has([data-tex^='x='])").getBoundingClientRect();
  const inverse=svg.getScreenCTM().inverse();
  const first=new DOMPoint(label.left,label.top).matrixTransform(inverse);
  const last=new DOMPoint(label.right,label.bottom).matrixTransform(inverse);
  if(first.x<=split||last.x>=stop||last.y>=top)
    throw Error("curve label crosses a grid line or axis");
  const X=x=>(x-start)/(stop-start);
  const frames=window.operationFrames=[];
  function sample(){
    const position=Number(drawing.dataset.position);
    const point=strip.querySelector("circle:last-of-type");
    const last=strip.querySelector("polyline:last-of-type").points;
    const bottom=last.getItem(0).y;
    const Y=y=>(bottom-y)/(bottom-top);
    const spans=[...strip.querySelectorAll("polygon")].map(p=>{
      const xs=Array.from(p.points,q=>X(q.x));
      return [Math.min(...xs),Math.max(...xs)];
    });
    frames.push({position,x:X(point.cx.baseVal.value),y:Y(point.cy.baseVal.value),
      right:X(last.getItem(1).x),height:Y(last.getItem(1).y),spans});
    if(position!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].position,from);
  assert.equal(frames.at(-1).position,to);
  const close=(x,y)=>assert.ok(Math.abs(x-y)<.0002,kind+" "+x+" vs "+y);
  for(const p of [.2,.5,.8])assert.ok(frames.some(f=>Math.abs(f.position-p)<.15));
  for(const {position,x,y,right,height,spans} of frames){
    const time=.5+.5*position;
    close(x,time*time);
    close(y,time);
    close(right,x);
    close(height,y);
    close(spans[0][0],0);
    close(spans[0][1],.25);
    close(spans[1][0],.25);
    close(spans[1][1],x);
  }
}

await checkOperations({
  prefix:"strip-width",stepped:true,cases:[["m3-parametric-area","width",1]],
  record,checkFrames,
  checkState({labels}){
    for(const value of ["x","y","0","1","\\frac{1}{4}","\\frac{1}{2}"])assert.ok(labels.includes(value),value);
  },
});
