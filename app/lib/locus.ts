import {trackingOffsets} from "./diagram-labels";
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
  const frame=frameFor([left,right,...bounds],70);
  const {project,s}=frame;
  const A=project(left),B=project(right),C=project(center),R=s*r;
  const path=frame.clip(center,onAxis(task,0,1));
  const dir=Math.sign(b-a);
  const tangent=task.axis==="x"?[0,-1] as Pair:[1,0] as Pair;
  const outward=onAxis(task,dir);
  outward[1]*=-1;
  const first=add(add(A,outward,-14),tangent,-20);
  const second=add(add(B,outward,14),tangent,-20);
  const max=(r?Math.abs(h-a)+r:Math.hypot((b-a)/2,extent))*s;
  const barScale=225/max;
  function sample(t:number){
    const theta=Math.PI/3+2*Math.PI*t;
    const v:Pair=[Math.cos(theta),-Math.sin(theta)];
    const P=r?add(C,v,R):project(onAxis(task,h,extent*(2*t-1)));
    const label=r?add(P,v,24):add(P,outward,22);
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
  const [pOffset,qOffset,originOffset]=trackingOffsets([image,domain,[O,O]],
    [...domain,...image],[[frame.ox,13],[327,frame.oy]]);
  const origin=add(O,originOffset,1);
  function sample(t:number){
    const current=at(lo+(hi-lo)*(exclude==="right"?1-t:t));
    if(!size(current))throw Error("Unexpected coincident labels");
    const Q=project(current),P=project(half(current));
    const active=!exclude||t>0;
    const pName=add(P,pOffset,1),qName=add(Q,qOffset,1);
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
