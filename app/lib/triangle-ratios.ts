// The ratios compare segments on one line. They are not lengths in units.
// With AF:FB given, leave concurrence or collinearity to be decided.
export type CevianTask={
  bd:number; dc:number; ce:number; ea:number;
  external:boolean;
  given?:{af:number;fb:number};
  conclusion?:boolean;
};
export type RatioPoint=readonly [number,number];
export function toward([x,y]:RatioPoint,[u,v]:RatioPoint,t:number):RatioPoint{
  return [x+(u-x)*t,y+(v-y)*t];
}

export function ratioTriangle(task:CevianTask){
  const {bd,dc,ce,ea,external,given}=task;
  const {af,fb}=given??{af:dc*ea,fb:bd*ce};
  if(![bd,dc,ce,ea,af,fb].every(x=>Number.isSafeInteger(x)&&x>0)||external&&af<=fb)
    throw Error("Inconsistent division of the sides");
  if(task.conclusion&&(!given||bd*ce*af!==dc*ea*fb))
    throw Error("A converse needs three specified ratios with product one");
  // Keep the full AF in view for an external F. When AF:FB is 2:1,
  // B is halfway along AF.
  const A:RatioPoint=[188,28],end:RatioPoint=[48,157];
  const B=external?toward(A,end,(af-fb)/af):end;
  const F=external?end:toward(A,B,af/(af+fb));
  const C:RatioPoint=[307,B[1]];
  const D=toward(B,C,bd/(bd+dc)),E=toward(C,A,ce/(ce+ea));
  return {A,B,C,D,E,F};
}
