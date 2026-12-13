import type {Endpoints} from "./point-gap";

export type Division={m:number;n:number;external:boolean};
export type Section=Division&(Endpoints|{a:number;b:number});

// Count equal intervals from A towards B. Lengths are unsigned. Only the
// position of P can become negative, when P lies on the far side of A.
export function sectionPlan({m,n,external}:Division){
  if(![m,n].every(v=>Number.isSafeInteger(v)&&v>0)||external&&m===n)
    throw Error("A nonzero segment cannot have this ratio");
  const direction=external&&m<n?-1:1;
  const ab=external?Math.abs(m-n):m+n;
  const p=m*direction;
  const order=external?(p<0?"PAB":"ABP"):"APB";
  const relation=external?(p<0?"PB-AP":"AP-PB"):"AP+PB";
  const count=external?(p<0?n+"-"+m:m+"-"+n):m+"+"+n;
  return {ab,p,order,relation,count,direction};
}

// AP, PB and AB share a common scale and endpoint columns. The first
// two strips either adjoin or overlap. The third measures only AB.
export function sectionFrame(task:Division,time:number){
  const plan=sectionPlan(task);
  const {p,ab}=plan;
  const low=Math.min(0,p),high=Math.max(ab,p),unit=266/(high-low);
  const x=(i:number)=>62+(i-low)*unit;
  const bands=[
    {key:"AP",a:0,b:p},
    {key:"PB",a:p,b:ab},
    {key:"AB",a:0,b:ab}
  ].map(({key,a,b},row)=>{
    const progress=Math.max(0,Math.min(1,(time-.04-.295*row)/.26));
    const start=x(a),end=x(b);
    const ticks=Array.from({length:Math.abs(a-b)+1},(_,i)=>x(a+Math.sign(b-a)*i));
    return {key,start,end,y:21+row*35,tip:start+(end-start)*progress,ticks};
  });
  return {...plan,unit,points:{A:x(0),B:x(ab),P:x(p)},bands};
}
