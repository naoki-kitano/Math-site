import assert from "node:assert/strict";
import {checkOperations,recordDiagram} from "./operation-check.mjs";

// A table value and its dot must agree even halfway through the exchange.
function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const k of [.25,.5,.75]){
    assert.ok(frames.some(f=>Math.abs(f.t-from-k*(to-from))<.18),"undersampled exchange");
  }
  for(const {t,problems,labels,records,participants} of frames){
    assert.deepEqual(problems,[],kind+" at "+t);
    if(kind==="groups"){
      assert.deepEqual(labels,["A","B"]);
      assert.deepEqual(participants.map(p=>p.label),Array(2).fill(["経験者","経験者","初めて","初めて"]).flat());
      for(const [index,a] of participants.entries())for(const b of participants.slice(index+1)){
        assert.ok(Math.abs(a.x-b.x)>a.w||Math.abs(a.y-b.y)>a.h,"overlapping participants at "+t);
      }
      if(Number.isInteger(t)){
        const order=participants.slice(0,4).sort((a,b)=>a.x-b.x).map(p=>p.label);
        assert.deepEqual(order,t===1?["経験者","初めて","経験者","初めて"]:["経験者","経験者","初めて","初めて"]);
      }
      continue;
    }
    assert.deepEqual(records.map(({x,y})=>[x,y]),[[1,1],[2,3],[3,2]]);
    assert.equal(new Set(records.map(row=>row.color)).size,3);
    const paired=kind==="exchange";
    const sorted=paired?1-Math.abs(1-t):0;
    for(const {x,y,point,cy,ink,color} of records){
      const row=(cy-17)/37;
      assert.equal(ink,color);
      assert.ok(Math.abs(row-(x+sorted*(y-x)))<1e-5);
      assert.ok(Math.abs((point[0]-155)/41-row)<1e-5);
      assert.ok(Math.abs((134-point[1])/35-y*(paired?1:t))<1e-5);
    }
    if(paired&&Number.isInteger(t)){
      const sum=records.reduce((n,{point:[a,b]})=>n+(a-237)/41*(64-b)/35,0);
      assert.equal(sum,t===1?2:1);
      assert.equal(labels.filter(label=>label==="+1").length,sum);
    }
  }
}
await checkOperations({
  prefix:"pairing",record:recordDiagram,checkFrames,
  cases:[["m1-scatterplot","plot",1],["m1-correlation-coefficient","exchange",2],["m1-correlation-causality","groups",1]],
});
