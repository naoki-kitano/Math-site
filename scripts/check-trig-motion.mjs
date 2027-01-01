import assert from "node:assert/strict";
import {checkOperations,recordDiagram} from "./operation-check.mjs";

const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const cosine=(v,a,b)=>{
  const p=length(v,a),q=length(v,b);
  return (p*p+q*q-length(a,b)**2)/(2*p*q);
};
// SVGLength and SVGPoint store single-precision coordinates in WebKit.
// For a 300-unit viewBox each component can round by ~0.000015.
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-4,`${x} vs ${y}`);

// Measure the triangles drawn by the browser independently of the renderer.
function checkFrames(frames,kind,from,to){
  assert.equal(frames[0].t,from);
  assert.equal(frames.at(-1).t,to);
  for(const k of [.25,.5,.75])assert.ok(frames.some(({t})=>Math.abs(t-from-k*(to-from))<.18),"undersampled transition");
  for(const {t,problems,triangle,lines} of frames){
    assert.deepEqual(problems,[],kind+" at "+t+" "+problems.join(", "));
    if(kind==="square"){
      const [a,b,c]=triangle;
      close(cosine(b,a,c),0);
      close(length(a,b),length(b,c));
      close(length(...lines[0]),Math.SQRT2*length(a,b)*t);
    }else if(kind==="shared-height"||kind==="area"||kind==="area-turn"){
      const [a,b,c]=triangle;
      const [u,h]=lines.at(-1);
      close(length(u,c),0);
      close(h[0],c[0]);
      close(h[1]-c[1],(a[1]-c[1])*(kind==="area-turn"?1:Math.min(1,t)));
      if(kind==="area-turn"){
        close(length(a,c),length(triangle[0],frames[0].triangle[2]));
        close(cosine(a,b,c),Math.cos((60+60*t)*Math.PI/180));
        if(t===0||t===1)close(h[1]-c[1],frames[0].triangle[0][1]-frames[0].triangle[2][1]);
      }else{
        close(c[1],frames[0].triangle[2][1]);
        if(t>=1){
          const by=p=>length(c,p)*Math.sqrt(1-cosine(p,c,h)**2);
          close(by(a),by(b));
          close(by(a),length(c,h));
        }
      }
    }else if(kind==="classify"||kind==="hinge"){
      const [a,b,c]=triangle;
      const unit=length(a,c)/3,comparison=kind==="classify";
      close(length(a,b),unit*(comparison?4:3));
      close(cosine(a,b,c),Math.cos((comparison?60+30*t:38+72*t)*Math.PI/180));
      if(comparison){
        if(t===1)close(length(c,b)/unit,5);
        if(t===0||t===2)assert.equal(length(c,b)/unit<5,t===0);
      }
    }else if(kind==="inverse"){
      const [a,b,c]=triangle;
      close(length(a,c),length(frames[0].triangle[0],frames[0].triangle[2]));
      close(cosine(b,a,c),0);
      close(cosine(a,b,c),Math.cos((27+18*t)*Math.PI/180));
      if(t===1)close(length(a,b),length(b,c));
    }else if(kind==="survey"){
      const [eye,level,top]=triangle;
      const [ground]=lines[0];
      const [start,stop]=lines.at(-1);
      close(start[0],stop[0]);
      close(start[1],ground[1]);
      close(stop[1],eye[1]);
      close(level[0],top[0]);
      close(eye[1],level[1]);
      const rise=length(top,level),distance=length(eye,level);
      close(rise,distance*Math.tan(Math.acos(cosine(eye,level,top))));
      close(start[0],eye[0]+distance*Math.max(0,t-1));
      if(t===2)close(length(top,start),rise+length(start,stop));
    }else if(kind==="chord"){
      const [[a,c],[,b]]=lines;
      assert.deepEqual(lines[2],frames[0].lines[2]);
      close(cosine(a,b,c),.5);
      if(t===1)close(cosine(c,a,b),0);
    }else if(kind==="two-sides"){
      const [[a,ray],[,c]]=lines;
      const [,tip]=lines.at(-1);
      close(length(c,tip)*Math.SQRT2,length(a,c));
      close(cosine(a,c,ray),Math.sqrt(3)/2);
      if(t===0||t===1){
        close(tip[1],a[1]);
        close(cosine(tip,a,c),t===0?Math.SQRT1_2:-Math.SQRT1_2);
      }
    }
  }
}

const option={labelsOutside:false};
const cases=[
  ["m1-cosine-law-angle","classify",2,option],
  ["m1-cosine-law-side","hinge",1,option],
  ["m1-trig-sides-angles","inverse",1,option],
  ["m1-measurement","survey",2,option],
  ["m1-triangle-choice","two-sides",1,option],
  ["m1-special-angles","square",1,option],
  ["m1-sine-law","shared-height",2,option],
  ["m1-sine-circumcircle","chord",1,option],
  ["m1-triangle-area","area-turn",1,option],
  ["m1-trigonometry-check","area",1,option],
];
const selected=process.env.MATHCANVAS_SLUGS?.split(",");
await checkOperations({prefix:"trig",cases:selected?cases.filter(([slug])=>selected.includes(slug)):cases,
  record:recordDiagram,checkFrames});
