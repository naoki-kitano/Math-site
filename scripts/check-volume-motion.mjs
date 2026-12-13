// The geometry tests prove disjointness at sampled positions in 3-D. This
// check visits the real lesson controls and verifies the projected faces.
import assert from "node:assert/strict";
import {loadContent} from "./content-module.mjs";
import {checkOperations} from "./operation-check.mjs";

const {cubeVolumes,visibleSides,corners}=await loadContent("../lib/cube-volumes");

function record(el,end){
  const panel=el.querySelector(".operation-drawing");
  window.operationFrames=[];
  function sample(){
    const t=Number(panel.dataset.position);
    window.operationFrames.push({
      t,solids:[...panel.querySelectorAll("[data-solid]")].map(g=>({
        key:g.dataset.solid,opacity:Number(g.getAttribute("opacity")),
        faces:[...g.querySelectorAll("polygon")].map(p=>p.getAttribute("points")),
      })),
    });
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const k of [.25,.5,.75])assert.ok(frames.some(({t})=>Math.abs(t-from-k*(to-from))<.15),"undersampled transition");
  for(const {t,solids} of frames){
    const {pieces,project}=cubeVolumes(kind,t);
    assert.equal(solids.length,pieces.length);
    for(const [i,p] of pieces.entries()){
      const data=solids[i];
      assert.equal(data.key,p.key);
      assert.ok(Math.abs(data.opacity-p.opacity)<.0001);
      const vertices=corners(p).map(project);
      const sides=visibleSides(p);
      assert.equal(data.faces.length,sides.length);
      for(const [j,face] of data.faces.entries()){
        const a=face.split(/[ ,]/).map(Number);
        const b=sides[j].ids.flatMap(k=>vertices[k]);
        assert.equal(a.length,b.length);
        assert.ok(a.every((v,k)=>Math.abs(v-b[k])<.001),p.key+" at "+t);
      }
    }
  }
}

await checkOperations({
  prefix:"volume",cases:[["cubic-expansion","expand",1],["cubic-factorization","factor",3]],
  record,checkFrames,
});
