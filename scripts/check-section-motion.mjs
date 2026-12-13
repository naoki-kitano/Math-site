// Check both the introductory section and the operation before example 2.
// The angles and distances are verified separately in learning-repair-planes.
import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

function record(el,end){
  const svg=el.querySelector("svg");
  const moving=svg.matches("[data-cuboid-plane]")?svg:svg.querySelector("[data-pyramid-plane]");
  const rect=node=>node.getBoundingClientRect();
  const visible=node=>{
    for(let e=node;e&&e!==svg;e=e.parentElement)if(Number(getComputedStyle(e).opacity)<.22)return false;
    return true;
  };
  window.operationFrames=[];
  function sample(){
    const t=Number(moving.dataset.cuboidPlane??moving.dataset.pyramidPlane);
    const bounds=rect(svg);
    const probes=[...svg.querySelectorAll("[data-tex]")].filter(visible).map(node=>{
      const html=node.querySelector(".katex-html");
      const text=rect(html).width?html:node.querySelector(".katex-mathml semantics>:first-child");
      return {box:rect(text),tex:node.dataset.tex};
    });
    const problems=[];
    const wires=[...svg.querySelectorAll("line,polyline,path,polygon")].filter(visible)
      .filter(line=>line.getAttribute("stroke")&&line.getAttribute("stroke")!=="none");
    const inverse=svg.getScreenCTM().inverse();
    for(const {box:b,tex} of probes){
      if(!b.width||b.left<bounds.left||b.right>bounds.right||b.top<bounds.top||b.bottom>bounds.bottom)
        problems.push("clipped "+tex);
      for(const {box:a,tex:other} of probes)
        if(b!==a&&Math.max(a.x,b.x)<Math.min(a.right,b.right)-1&&Math.max(a.y,b.y)<Math.min(a.bottom,b.bottom)-1)
          problems.push(tex+" touches "+other);
      // Only count strokes that actually enter a glyph box. Avoid using the
      // whitespace above the ascenders and below the baseline as ink.
      let hit=false;
      for(let y=b.top+1;y<=b.bottom-1&&!hit;y+=1)for(let x=b.left+1;x<=b.right-1;x+=1){
        const p=new DOMPoint(x,y).matrixTransform(inverse);
        if(wires.some(line=>line.isPointInStroke(p))){hit=true;break;}
      }
      if(hit)problems.push("line through "+tex);
    }
    const top=rect(document.querySelector(".topbar")).bottom,bottom=rect(el.querySelector(".learning-step-controls")).top;
    if(bounds.top<top-1||bounds.bottom>bottom+1)problems.push("figure behind controls");
    window.operationFrames.push({t,labels:probes.map(({tex})=>tex),problems});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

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
