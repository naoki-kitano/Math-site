import assert from "node:assert/strict";
import test from "node:test";
import { loadContent } from "../scripts/content-module.mjs";

const { intermediateMotion } = await loadContent("../lib/intermediate-value");
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-12,a+" vs "+b);

test("the endpoints stay fixed as the chord acquires two extra crossings",()=>{
  for(let i=0;i<=400;i++){
    const t=i/200;
    const {height,roots,trace}=intermediateMotion(t);
    near(trace,Math.min(1,t));
    near(height(0),-1);
    near(height(1),1);
    near(height(.5),0);
    assert.equal(roots.length,t>1.25?3:1);
    const bounds=[0,...roots,1];
    for(const x of roots)near(height(x),0);
    for(let k=1;k<bounds.length;k++){
      const lo=bounds[k-1],hi=bounds[k];
      assert.ok(lo<hi);
      for(let j=1;j<32;j++){
        const x=lo+(hi-lo)*j/32;
        near(height(x),-height(1-x));
        assert.equal(Math.sign(height(x)),k%2?-1:1);
        if(t<=1)near(height(x),2*x-1);
        if(t===2)near(height(x),-Math.cos(3*Math.PI*x));
      }
    }
  }
  intermediateMotion(2).roots.forEach((x,i)=>near(x,[1/6,1/2,5/6][i]));
});

test("the same theorem can require quite different review decisions",async()=>{
  const { exerciseById } = await loadContent("lessons");
  const { sameReviewSkill } = await loadContent("foundation-links");
  const { reviewAlternateFor } = await loadContent("../lib/progress");
  const { localRepairFor } = await loadContent("local-repair");
  const question=n=>exerciseById["m3-intermediate-value-"+n+"-v1"];
  for(const i of [2,4,5,6,7,8,10,12]){
    const q=question(i),other=reviewAlternateFor(q.id);
    assert.equal(other.pairedReviewOf,q.id);
    assert.notEqual(q.prompt,other.prompt);
    assert.ok(sameReviewSkill(q,other));
    for(let j=2;j<=12;j++)if(i!==j)assert.ok(!sameReviewSkill(q,question(j)));
    assert.deepEqual(localRepairFor(other),localRepairFor(q));
  }
  for(const i of [3,9,11])assert.ok([3,9,11].some(j=>j!==i&&sameReviewSkill(question(i),question(j))));
});
