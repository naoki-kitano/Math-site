import assert from "node:assert/strict";
import {checkOperations,recordDiagram} from "./operation-check.mjs";

// No interest is shown on a partial base, even when walking back. Both
// rules operate on 8, and no value of a3 is supplied before the split.
function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  assert.ok(new Set(frames.map(f=>f.t)).size>=5,"undersampled "+kind);
  for(const {t,labels,problems} of frames){
    assert.deepEqual(problems,[],kind+" at "+t);
    if(kind==="interest"){
      assert.equal(labels.filter(x=>x==="\\times5\\%").length,t===1?2:1);
      assert.equal(labels.includes("1050"),t===1);
      assert.equal(labels.filter(x=>x==="20000").length,2);
    }
    if(kind==="recurrence"){
      assert.deepEqual(labels.filter(x=>/^\d+$/.test(x)).map(Number),
        t===1?[3,8,13,18]:[3,8]);
      assert.ok(labels.includes("a_n+5")&&labels.includes("2a_n+2"));
    }
    if(kind==="cards"){
      assert.deepEqual(labels.slice(0,4),["0","5","5","10"]);
      assert.equal(labels.length,t===1?7:4);
    }
  }
}

await checkOperations({
  prefix:"chapter-b",record:recordDiagram,checkFrames,
  cases:[
    ["mb-recurrence-check","recurrence",1],
    ["mb-society-check","interest",1],
    ["mb-distributions-check","cards",1],
    ["mb-sequences-check","index",1],
    ["mb-inference-check","survey",1],
  ],
});
