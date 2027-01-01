import {trackingLabels,type XY,type Stroke} from "./diagram-labels";
import {around,frameFor,type Frame} from "./cartesian-frame";
import type {Pair} from "./point-gap";

export type DistanceLocus={
  kind:"distances";axis:"x"|"y";a:number;b:number;ratio:1|2|3;
};
export type MiddleLocus={
  kind:"middle";slope:number;intercept:number;lo:number;hi:number;exclude?:"left"|"right";
};
export type Locus=DistanceLocus|MiddleLocus;

export function onAxis(task:DistanceLocus,v:number,w=0):Pair{
  return task.axis==="x"?[v,w]:[w,v];
}
export function distanceResult({a,b,ratio:k}:DistanceLocus){
  if(![a,b].every(Number.isSafeInteger)||a===b||![1,2,3].includes(k))throw Error("Expected two distinct points and a positive distance ratio");
  const h=k===1?(a+b)/2:(k*k*b-a)/(k*k-1);
  const r=k===1?0:k*Math.abs(a-b)/(k*k-1);
  if(![h,r].every(Number.isSafeInteger))throw Error("This set uses integer centers and radii");
  return {h,r};
}
export function ends(task:MiddleLocus){
  const {slope:m,intercept:b,lo,hi}=task;
  if(![m,b,lo,hi].every(Number.isSafeInteger)||hi<=lo||b%2||!m)
    throw Error("Expected an increasing parameter interval and an even intercept");
  const at=(t:number):Pair=>[t,m*t+b];
  return {from:at(lo),to:at(hi),at};
}
const size=(p:Pair)=>Math.hypot(...p);
const half=([x,y]:Pair):Pair=>[x/2,y/2];
const add=([x,y]:Pair,[u,v]:readonly number[],length:number):Pair=>[x+u*length,y+v*length];
// A common scale is fixed for an entire turn. Splitting the longer bar into
// k copies of the shorter one shows which length is changing and which ratio is fixed.
export function distanceDrawing(task:DistanceLocus){
  const {h,r}=distanceResult(task),{a,b}=task;
  const left=onAxis(task,a),right=onAxis(task,b);
  const center=onAxis(task,h),extent=Math.abs(a-b)*.74;
  const bounds=r?around(center,r):[onAxis(task,h,extent),onAxis(task,h,-extent)];
  if(r&&task.axis==="y")bounds.push([0,h+r*1.5]);
  if(r&&task.axis==="x")bounds.push([h+Math.sign(b-a)*1.22*r,0]);
  const frame=frameFor([left,right,...bounds],70);
  const {project,s}=frame;
  const A=project(left),B=project(right),C=project(center),R=s*r;
  const path=frame.clip(center,onAxis(task,0,1));
  const dir=Math.sign(b-a);
  const tangent=task.axis==="x"?[0,-1] as Pair:[1,0] as Pair;
  const outward=onAxis(task,dir);
  outward[1]*=-1;
  const first=add(add(A,outward,-14),tangent,-20);
  const second=r&&task.axis==="y"?add(add(B,outward,17),tangent,-15):add(add(B,outward,14),tangent,-20);
  // Keep the name of P closer to P even at the nearest approach to A.
  const margin=Math.min(24,(Math.abs(h-a)*s-R)*.48);
  const max=(r?Math.abs(h-a)+r:Math.hypot((b-a)/2,extent))*s;
  const barScale=225/max;
  function sample(t:number){
    const theta=Math.PI/3+2*Math.PI*t;
    const v:Pair=[Math.cos(theta),-Math.sin(theta)];
    const P=r?add(C,v,R):project(onAxis(task,h,extent*(2*t-1)));
    // On the bisector, put the name outside triangle APB. Change sides
    // smoothly as P passes the midpoint.
    const lift=16*Math.tanh((t-.5)*12);
    const label=r?add(P,v,margin):add(add(P,outward,h*dir<0?-22:22),tangent,lift);
    const length=(end:Pair)=>Math.hypot(P[0]-end[0],P[1]-end[1])*barScale;
    return {P,label,pa:length(A),pb:length(B),angle:theta};
  }
  return {frame,A,B,C,R,path,first,second,barScale,sample};
}

// The two traces are homothetic with center O. An excluded endpoint is a
// limit of the trace. Neither point may be shown there as an attained value.
export function middleDrawing(task:MiddleLocus){
  const {lo,hi,exclude}=task;
  const {from,to,at}=ends(task);
  const frame=frameFor([from,to],70),{project}=frame;
  const O=project([0,0]);
  const domain=[project(from),project(to)] as [Pair,Pair];
  const image=[project(half(from)),project(half(to))] as [Pair,Pair];
  if(!task.intercept&&lo*hi<=0)throw Error("Use the interactive origin case for coincident points");
  const along=([[x,y],[u,v]]:Stroke,t:number):Pair=>[x+(u-x)*t,y+(v-y)*t];
  const distance=([x,y]:XY,[[a,b],[c,d]]:Stroke)=>{
    const u=c-a,v=d-b;
    const t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));
    return Math.hypot(x-a-u*t,y-b-v*t);
  };
  // Keep names out of the two traces and the dashed line that turns
  // with Q. Penalize the closest approach, including during the motion.
  const costFor=(track:Stroke,index:number)=>{
    let clearance=Infinity,axes=Infinity,proximity=Infinity,crossings=0;
    for(let i=0;i<=12;i++){
      const t=i/12,p=along(track,t);
      const points=[along(image,t),along(domain,t),O];
      const d=points.map(([x,y])=>Math.hypot(p[0]-x,p[1]-y));
      const nearest=Math.min(d[(index+1)%3],d[(index+2)%3]);
      proximity=Math.min(proximity,nearest-d[index]);
      clearance=Math.min(clearance,distance(p,[O,points[1]]),distance(p,domain),distance(p,image));
      const gap=Math.min(Math.abs(p[0]-frame.ox),Math.abs(p[1]-frame.oy));
      if(gap<12)crossings++;
      if(i===0||i===12)axes=Math.min(axes,gap);
    }
    return 10*Math.max(0,1-proximity)+18*Math.max(0,15-clearance)+3*Math.max(0,13-axes)+crossings;
  };
  const [pTrack,qTrack,oTrack]=trackingLabels([image,domain,[O,O]],
    [...domain,...image],[[frame.ox,13],[327,frame.oy]],costFor);
  const origin=along(oTrack,0);
  function sample(t:number){
    const progress=exclude==="right"?1-t:t;
    const current=at(lo+(hi-lo)*progress);
    if(!size(current))throw Error("Unexpected coincident labels");
    const Q=project(current),P=project(half(current));
    const active=!exclude||t>0;
    const pName=along(pTrack,progress),qName=along(qTrack,progress);
    return {P,Q,pName,qName,active};
  }
  return {frame,O,origin,domain,image,sample};
}

export function placement(frame:Frame,[x,y]:Pair):Pair{
  let u=Math.max(15,Math.min(303,x)),v=Math.max(18,Math.min(222,y));
  if(Math.abs(u-frame.ox)<23&&v<38)v=38;
  if(Math.abs(v-frame.oy)<23&&u>301)u=301;
  return [u,v];
}
