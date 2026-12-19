import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Sample the drawn objects. A change of column must not duplicate a point,
// and a negative deviation contributes a positive area.
function record(el,end){
  const panel=el.querySelector(".operation-drawing");
  const frames=window.operationFrames=[];
  function sample(){
    const t=Number(panel.dataset.position);
    const boxes=[...panel.querySelectorAll("rect[data-score]")].map(n=>[n.x.baseVal.value+8,n.y.baseVal.value+5.5]);
    const areas=[...panel.querySelectorAll("[data-deviation]")].map(g=>{
      const rect=g.querySelector("rect");
      return [Number(g.dataset.deviation),rect.y.baseVal.value,rect.width.baseVal.value,rect.height.baseVal.value];
    });
    frames.push({t,boxes,areas});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}
function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  assert.ok(frames.some(({t})=>t>.3&&t<.7));
  for(const {t,boxes,areas} of frames){
    if(kind==="mean"){
      assert.equal(boxes.length,12);
      for(const [i,[x,y]] of boxes.entries()){
        assert.ok(x>=8&&x<=312&&y>=5.5&&y<=164.5);
        for(const [u,v] of boxes.slice(i+1)){
          assert.ok(Math.abs(x-u)>=15.99||Math.abs(y-v)>=10.99,"overlapping scores at "+t);
        }
      }
      if(t===0||t===1)assert.deepEqual([62,125,188,251].map(c=>boxes.filter(([x])=>x===c).length),t===0?[0,2,2,8]:[3,3,3,3]);
    }else{
      assert.deepEqual(areas.map(a=>a[0]),[-3,-1,-1,5]);
      let sum=0;
      for(const [d,y,width,height] of areas){
        assert.equal(y,d>0?78-height:78);
        assert.equal(height,11*Math.abs(d));
        assert.ok(Math.abs(width-height*t)<.001);
        sum+=width*height;
      }
      assert.ok(Math.abs(sum/(11*11*4)-9*t)<.001);
    }
  }
}
function checkState({labels},stage,kind){
  if(kind==="mean")assert.deepEqual(labels,stage?["3","3","3","3"]:["0","2","2","8"]);
  else {
    const values=labels.filter(x=>!x.includes("="));
    assert.deepEqual(values,stage?["3","9","1","1","25"]:["3","-3","-1","-1","+5"]);
  }
}
await checkOperations({
  prefix:"score-operation",record,checkFrames,checkState,stepped:true,
  cases:[["mb-expectation","mean",1],["mb-variance","variance",1]],
});
