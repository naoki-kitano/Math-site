import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Read the names as well as the numbers. The same numeral on a drink and a
// bread is intentional, but either label without its category is ambiguous.
function record(el,end){
  const host=el.querySelector(".operation-drawing");
  const svg=host.querySelector("svg");
  window.operationFrames=[];
  function sample(){
    const t=Number(host.dataset.position);
    const rect=e=>e.getBoundingClientRect();
    const visible=e=>Number(getComputedStyle(e).opacity)>.2;
    const boxes=[...svg.querySelectorAll("[data-set]")].filter(visible);
    const issues=[];
    const items=[...svg.querySelectorAll("[data-item]")].filter(visible).map(e=>{
      const name=e.dataset.item,n=e.dataset.number,tag=name+n;
      const group=rect(e.querySelector("rect")),prose=e.querySelector("foreignObject div");
      const math=prose.querySelector("[data-tex]");
      const inside=(box,a)=>box.top<=a.top+1&&box.bottom>=a.bottom-1&&box.left<=a.left+1&&box.right>=a.right-1;
      if(!inside(rect(svg),group))issues.push("clipped "+tag);
      if(!prose.textContent.includes(name)||math.dataset.tex!==n)issues.push("name "+tag);
      const jp=rect(prose.firstElementChild);
      const html=math.querySelector(".katex-html");
      const digit=rect(html).width?rect(html):rect(math.querySelector(".katex-mathml semantics>:first-child"));
      if(!jp.width||!digit.width||!inside(group,jp)||!inside(group,digit)||jp.right>digit.left+1)issues.push("item "+tag);
      const pairs=boxes.filter(b=>inside(rect(b),group)).map(b=>b.dataset.set);
      return {tag,group:group.toJSON(),pairs};
    });
    for(const [i,a] of items.entries())for(const b of items.slice(i+1)){
      if(Math.min(a.group.bottom,b.group.bottom)-Math.max(a.group.top,b.group.top)>1&&
        Math.min(a.group.right,b.group.right)-Math.max(a.group.left,b.group.left)>1)issues.push(a.tag+" overlaps "+b.tag);
    }
    window.operationFrames.push({t,issues,items,boxes:boxes.map(b=>b.dataset.set)});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}
function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  assert.ok(frames.some(f=>Math.abs(f.t-(from+to)/2)<.2));
  for(const {t,issues,items,boxes} of frames){
    assert.deepEqual(issues,[],`${kind} at ${t}: ${issues.join(", ")}`);
    if(t===0)assert.deepEqual(items.map(e=>e.tag).sort(),["パン1","パン2","飲み物1","飲み物2"].sort());
    if(!Number.isInteger(t))continue;
    assert.deepEqual(boxes,["1,1","1,2","2,1","2,2"].slice(0,2*t));
    for(const key of boxes){
      const [i,j]=key.split(",");
      const assigned=items.filter(e=>e.pairs.includes(key)).map(e=>e.tag).sort();
      assert.deepEqual(assigned,["パン"+i,"飲み物"+j].sort());
    }
  }
}
await checkOperations({prefix:"menu",cases:[["ma-sum-product","menu",2]],record,checkFrames});
