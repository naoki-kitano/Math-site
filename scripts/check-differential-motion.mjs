import assert from "node:assert/strict";
import {checkOperations} from "./operation-check.mjs";

// Measure the actual painted positions without importing the construction.
// The marked sides of the tangent triangle lie on the tangent, not the graph.
function record(el,end){
  const host=el.querySelector(".operation-drawing");
  const frames=window.operationFrames=[];
  function sample(){
    const svg=host.querySelector("svg");
    const t=Number(host.dataset.position);
    const copy=sel=>[...svg.querySelectorAll(sel)].map(e=>[
      e.x1.baseVal.value,e.y1.baseVal.value,e.x2.baseVal.value,e.y2.baseVal.value
    ]);
    const point=svg.querySelector("circle");
    const hiddenArea=[...svg.querySelectorAll("path")].some(p=>{
      const style=getComputedStyle(p);
      if(style.fill==="none"||+style.fillOpacity===0)return false;
      const {x,y,width,height}=p.getBBox();
      if(!width||!height)return false;
      // Exclude points on a dashed stroke or on a lone segment.
      return [[.23,.17],[.77,.83],[.42,.56],[.17,.74],[.83,.26]].some(([u,v])=>{
        const px=x+width*u, py=y+height*v;
        return [[0,1],[0,-1],[1,0],[-1,0]].every(([dx,dy])=>p.isPointInFill(new DOMPoint(px+dx,py+dy)));
      });
    });
    const labels=[...svg.querySelectorAll("[data-tex]")].map(n=>n.dataset.tex);
    const widths=[...svg.querySelectorAll("path[stroke-width='5']")].map(p=>p.getTotalLength());
    frames.push({t,labels,hiddenArea,lines:copy(svg.querySelector("[data-tangent-length]")?"line[data-tangent-length]":"line"),widths,point:point?[point.cx.baseVal.value,point.cy.baseVal.value]:null});
    if(t!==end)requestAnimationFrame(sample);
  }
  sample();
}

function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  assert.ok(frames.some(f=>f.t>Math.min(from,to) && f.t<Math.max(from,to)),"no intermediate frame recorded");
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.015,`${kind}: ${a} != ${b}`);
  for(const {t,labels,hiddenArea,lines,widths,point} of frames){
    assert.ok(!hiddenArea,"an unfilled guide must not cover the graph");
    if(kind==="inverse"){
      const [a,b]=lines;
      const [x,y]=point;
      close(a[2],b[0]);
      close(a[3],b[1]);
      close((x-a[0])/(b[2]-a[0]),.875);
      close((y-a[1])/(b[3]-a[1]),.875);
      // Every point moves along a perpendicular to the mirror y=x.
      close((x-26)+(155-y),27*6);
      if(t===0 || t===1) {
        close(b[2]-a[0],27*(t?4:1));
        close(a[1]-b[3],27*(t?1:4));
        assert.ok(labels.includes(t?"g(4)=2":"f(2)=4"));
        assert.ok(labels.some(tex=>tex.includes(t?"g'(4)":"f'(2)")));
      }
    }else if(kind==="bands"){
      const [a,b]=lines.map(([x,y,X,Y])=>{
        close(x,X);
        close((x-31)/68,(y-Y)/30);
        return (x-31)/68;
      });
      close(b,a*a);
      close(a,t<1?1.5+.4*t:1.9-.32*(t-1));
      if(t>0) {
        assert.ok(labels.includes("\\Delta x"));
        assert.ok(labels.includes("\\Delta(x^2)"));
      }
    }else if(kind==="endpoints"){
      if(t===0)continue;
      const [dx,dt]=widths;
      close(dx,229*t/2.6);
      close(dt,dx*t);
      if(t===1) assert.deepEqual(labels.filter(x=>/^\d$/.test(x)).sort(),["0","1","1","2"]);
    }else{
      close(lines[0][0],lines[1][0]);
      const [h,dh]=lines.map(([x,,X])=>(X-x)/49);
      close(h,1-.8*t);
      close(dh,(1+h)**2-1);
      if(t===0 || t===1) {
        const [input,output]=kind;
        const factor=t?"2.2":"3";
        assert.ok(labels.includes(String.raw`\Delta ${output}=${factor}\,\Delta ${input}`));
      }
    }
  }
}

await checkOperations({
  prefix:"differential",
  cases:[
    ["m3-inverse-derivative","inverse",1,{labelsOutside:false}],
    ["m3-reverse-chain-integrals","xu",1],
    ["m3-substitution-integrals","xt",1],
    ["m3-radical-substitution","tx",1],
    ["m3-definite-substitution","endpoints",1],
    ["m3-moving-endpoints","bands",2,{labelsOutside:false}],
  ],
  record,checkFrames,
});
