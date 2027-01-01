// Check both the introductory section and the operation before example 2.
// The angles and distances are verified separately in learning-repair-planes.
import assert from "node:assert/strict";
import {checkOperations,recordDiagram as record} from "./operation-check.mjs";

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const k of [.25,.5,.75])assert.ok(frames.some(({t})=>Math.abs(t-from-k*(to-from))<.18),"undersampled transition");
  for(const {t,problems,labels} of frames){
    assert.deepEqual(problems,[],kind+" at "+t+" "+problems.join(", "));
    for(const letter of kind==="cuboid"?["A","C"]:["V","O"])
      assert.ok(labels.includes(letter),kind+" lost "+letter+" at "+t);
  }
}

function checkState({labels},stage,kind){
  const must=kind==="cuboid"?[["A","B","C","G","9","12","8"],["A","B","C","9","12","AC=15"],
    ["A","C","G","8","AC=15","AG=17"],["A","C","G","8","AC=15","AG=17","\\theta"]]:
    [["A","B","C","D","V","O","M"],["V","O","M"],["A","B","C","D","V","O","M"],["V","O","A"]];
  assert.deepEqual(labels.sort(),must[stage].sort());
}

const slug="m1-space-triangles";
await checkOperations({
  prefix:"section",cases:[
    [slug,"cuboid",3,{hash:"basics",selector:".formula-correspondence",attr:"data-cuboid-plane",
      topSelector:".formula-correspondence-readout",panelSelector:"svg",labelsOutside:false,suffix:"-cuboid"}],
    [slug,"pyramid",3,{labelsOutside:false,suffix:"-pyramid"}],
  ],record,checkFrames,checkState,
});
