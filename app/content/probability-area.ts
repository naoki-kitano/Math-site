/** The interval and the picture travel with the worked step, including in
 * chapter copies. A problem with a new step never borrows the old figure. */
export type ProbabilityArea =
 | {kind:"middle"; distance:number}
 | {kind:"tail"; boundary:number}
 | {kind:"between"; lo:number; hi:number}
 | {kind:"point"; end:number; left:number; right:number};

export const normalArea:Record<string,number>={
 "0":0,"0.5":0.1915,"0.75":0.2734,"0.8":0.2881,"1":0.3413,"1.2":0.3849,"1.25":0.3944,"1.5":0.4332,
 "1.64":0.4495,"1.645":0.45,"1.75":0.4599,"1.96":0.475,"2":0.4772,
 "2.25":0.4878,"2.5":0.4938,"2.58":0.4951,
};
export const decimal=(x:number)=>Number(x.toFixed(4)).toString();

export type CurveArea=Exclude<ProbabilityArea,{kind:"point"}>;
/** Work with signed boundaries throughout. The standard normal table reports
 * unsigned areas from zero. A negative lower bound adds to the right half. */
export function areaParts(area:CurveArea){
 if(area.kind==="middle"){
  const d=area.distance,part=normalArea[d];
  return {base:part,change:part,from:0,to:d,edge:-d,action:"double" as const};
 }
 if(area.kind==="tail"){
  const z=area.boundary,part=normalArea[Math.abs(z)];
  return {base:.5,change:part,from:0,to:Infinity,edge:z,action:z>0?"subtract" as const:"add" as const};
 }
 const {lo,hi}=area;
 if(!(lo<hi&&lo*hi>0))throw Error("Expected a band strictly on one side of the mean");
 const far=lo<0?lo:hi,near=lo<0?hi:lo;
 return {base:normalArea[Math.abs(far)],change:normalArea[Math.abs(near)],
   from:0,to:far,edge:near,action:"subtract" as const};
}
export function estimatedArea(area:CurveArea){
 const {base,action,change}=areaParts(area);
 const value=base+(action==="subtract"?-change:change);
 if(!Number.isFinite(value))throw Error("The supplied z table is missing an endpoint");
 return Number(decimal(value));
}
