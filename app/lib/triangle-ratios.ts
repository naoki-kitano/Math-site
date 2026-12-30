import {gcd} from "./exact-tex";

// The ratios compare segments on one line. They are not lengths in units.
// With AF:FB given, leave concurrence or collinearity to be decided.
export type CevianTask={
  bd:number; dc:number; ce:number; ea:number;
  external:boolean;
  given?:{af:number;fb:number};
  conclusion?:boolean;
  // For paired questions keep the same A–E in the two diagrams, even
  // when the current F is inside the segment.
  comparePositions?:boolean;
};
export type RatioPoint=readonly [number,number];
export function toward([x,y]:RatioPoint,[u,v]:RatioPoint,t:number):RatioPoint{
  return [x+(u-x)*t,y+(v-y)*t];
}

// Use exactly the same ratios on the three introductory pages. Only F
// changes places. The worked problems and independent tasks have other data.
export const cevaExample={bd:2,dc:3,ce:1,ea:2,external:false} as const satisfies CevianTask;
export const menelausExample={...cevaExample,external:true} as const satisfies CevianTask;
export const sideColors=["#006c74","#94500a","#68468e"] as const;
export function remainingRatio({bd,dc,ce,ea}:CevianTask){
  const n=dc*ea,d=bd*ce;
  if(![bd,dc,ce,ea,n,d].every(x=>Number.isSafeInteger(x)&&x>0))
    throw Error("Inconsistent division of the sides");
  const divisor=gcd(n,d);
  return {af:n/divisor,fb:d/divisor};
}

export function ratioTriangle(task:CevianTask,reserveExtension=false){
  const {bd,dc,ce,ea,external,given}=task;
  const {af,fb}=given??remainingRatio(task);
  const extended=external||reserveExtension||task.comparePositions;
  if(![bd,dc,ce,ea,af,fb].every(x=>Number.isSafeInteger(x)&&x>0)||extended&&af<=fb)
    throw Error("Inconsistent division of the sides");
  if(task.conclusion&&(!given||bd*ce*af!==dc*ea*fb))
    throw Error("A converse needs three specified ratios with product one");
  // Keep the full AF in view for an external F. When AF:FB is 2:1,
  // B is halfway along AF.
  const A:RatioPoint=[188,28],end:RatioPoint=[48,157];
  const B=extended?toward(A,end,(af-fb)/af):end;
  const F=external?end:toward(A,B,af/(af+fb));
  const C:RatioPoint=[307,B[1]];
  const D=toward(B,C,bd/(bd+dc)),E=toward(C,A,ce/(ce+ea));
  return {A,B,C,D,E,F};
}
