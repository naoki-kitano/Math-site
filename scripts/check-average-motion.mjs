import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Read the drawn observations, rank marker and actual pieces. Derive the
// expected statistics independently, without importing the drawing model.
function record(el,end){
  const svg=el.querySelector(".structure-diagram svg,.operation-drawing svg");
  const level=el.querySelector(".operation-drawing");
  window.operationFrames=[];
  function sample(){
    const t=Number(level?.dataset.position??svg.dataset.changingRecord);
    const points=[...svg.querySelectorAll("[data-observation]")].map(dot=>[
      dot.cx.baseVal.value,dot.cy.baseVal.value,
    ]);
    const median=svg.querySelector("[data-middle]")?.cx.baseVal.value;
    const mean=svg.querySelector("[data-mean]")?.getPointAtLength(0).x;
    const pieces=[...svg.querySelectorAll("rect")].map(r=>({
      x:r.x.baseVal.value,y:r.y.baseVal.value,w:r.width.baseVal.value,
      h:r.height.baseVal.value,added:r.hasAttribute("data-increase"),
    }));
    window.operationFrames.push({t,points,median,mean,pieces});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const k of [.25,.5,.75])
    assert.ok(frames.some(f=>Math.abs(f.t-from-k*(to-from))<.18),kind+" undersampled");
  const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-4,`${a} differs from ${b}`);
  for(const {t,points,median,mean,pieces} of frames){
    if(kind==="level"){
      for(const [i,a] of pieces.entries()){
        assert.ok(a.y>=0&&a.y+a.h<=136.001);
        for(const b of pieces.slice(i+1))
          assert.ok(Math.abs(a.x-b.x)>=a.w-.001||a.y+a.h<=b.y+.001||b.y+b.h<=a.y+.001);
      }
      for(const added of [false,true])
        close(pieces.filter(p=>p.added===added).reduce((n,p)=>n+p.h/6.5,0),added?(t>1?12:0):20);
      if(t===1||t===3)for(let i=0;i<4;i++)
        close(pieces.filter(p=>p.x===44+59*i).reduce((n,p)=>n+p.h/6.5,0),t===1?5:8);
    }else{
      const values=points.map(([x])=>(x-74)/25+1).sort((a,b)=>a-b);
      assert.equal(values.length,5);
      close((mean-74)/25+1,values.reduce((s,x)=>s+x,0)/5);
      close((median-74)/25+1,values[2]);
      for(const [i,[x,y]] of points.entries())for(const [a,b] of points.slice(i+1))
        assert.ok(Math.hypot(x-a,y-b)>10,"one observation masks another");
    }
  }
}

await checkOperations({
  prefix:"average",record,checkFrames,
  cases:[
    ["jr-averages","rank",2,{hash:"basics",selector:".formula-correspondence",
      attr:"data-changing-record",panelSelector:"svg",topSelector:".formula-correspondence-readout"}],
    ["jr-data-check","level",3],
  ],
});
