import assert from "node:assert/strict";
import {checkOperations,recordDiagram} from "./operation-check.mjs";

// Measure the rendered triangle, independently of its angle interpolation.
// The two constructions keep different things fixed.
function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  assert.ok(frames.some(f=>f.t>.2&&f.t<.8),"no intermediate triangle");
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,`${a} vs ${b}`);
  const distance=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  let last;
  for(const {t,triangle:[a,b,c],labels,problems} of frames){
    assert.deepEqual(problems,[],`${kind} at ${t} ${problems.join(", ")}`);
    const ab=distance(a,b),ac=distance(a,c),bc=distance(b,c);
    assert.deepEqual([a,b],frames[0].triangle.slice(0,2));
    assert.ok(c[1]<a[1]);
    close((ac**2+bc**2)/ab**2,1);
    for(const name of ["A","B","C","5"])assert.ok(labels.includes(name));
    if(kind==="role"||t===0||t===1||labels.includes("3")||labels.includes("4")){
      const swapped=kind==="angle"&&t>.5;
      close(bc/ab,swapped?4/5:3/5);
      close(ac/ab,swapped?3/5:4/5);
      assert.deepEqual(labels.slice(-2),swapped?["3","4"]:["4","3"]);
    }
    if(last!=null)assert.ok((to-from)*(bc-last)>-.0001);
    last=bc;
  }
}
await checkOperations({
  prefix:"trig-angle",
  cases:[["m1-right-triangle","role",1],["m1-trig-meaning","angle",1]],
  record:recordDiagram,checkFrames,
});
