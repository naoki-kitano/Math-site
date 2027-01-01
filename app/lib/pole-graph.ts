import {piRatio} from "./radians";
const m=String.raw;
const half=Math.PI/2;
// lo and hi count quarter-turns of the *inner* angle. This keeps endpoint
// exclusion exact, even when the upper bound itself is a pole.
export type Poles={
  b:.5|1|2|3; lo:number; hi:number; open:boolean;
  ask:"branch"|"poles"|"both"|"domain";
};
export function poleData({b,lo,hi,open,ask}:Poles){
  if(![.5,1,2,3].includes(b)||!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)||
    hi<=lo||hi-lo>8||lo< -4||hi>8||typeof open!=="boolean"||
    !["branch","poles","both","domain"].includes(ask)||
    (ask==="branch"&&(hi-lo!==2||lo%2===0||!open||b!==1))||
    (ask==="poles"&&b!==1))
    throw Error("Expected a bounded piece of a tangent graph");
  const angle=(k:number)=>piRatio(k*90/b);
  const odd=(k:number)=>k%2!==0;
  const limits=m`${angle(lo)}${open?"<":m`\le `}x<${angle(hi)}`;
  const ticks=Array.from({length:hi-lo+1},(_,i)=>lo+i);
  const ends=ticks.filter(k=>odd(k)||k===lo||k===hi);
  const poles=ticks.filter(k=>odd(k)&&k<hi&&(k!==lo||!open));
  const period=piRatio(180/b);
  const input=b===.5?m`\frac{x}{2}`:b===1?"x":b+"x";
  const arg=b===1?" x":m`\left(${input}\right)`;
  const expr=m`\tan${arg}`;
  const mid=(lo+hi)/2;
  const points=ask==="branch"?[-1,0,1].map(v=>({k:mid+v/2,value:v})):[];
  const marks=points.length?[lo,...points.map(p=>p.k),hi]:ends;
  if(!poles.length&&!points.length)throw Error("No interior asymptote to study");
  return {angle,period,input,arg,expr,limits,marks,points,mid,ends,poles,odd};
}

// Parameterise each visible piece by the argument, stopping exactly at the
// height of the frame. Never join opposite sides of a vertical asymptote.
export const bound=2.6;
export function pieces(ends:number[],t:number){
  const start=ends[0],last=ends[ends.length-1],cursor=start+t*(last-start);
  const margin=Math.atan(1/bound)/half;
  return ends.slice(1).flatMap((b,i)=>{
    const a=ends[i];
    const left=a+(a%2?margin:0),right=Math.min(cursor,b-(b%2?margin:0));
    if(right<=left)return [];
    return [{left,right}];
  });
}
export function poleHeight(k:number){
  return Math.tan(k*half);
}
