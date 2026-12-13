import {polynomialTex} from "./polynomial-variation";

// One description for the boundaries in a question, its solution and its
// drawing. Only integer coefficients and integer or half-integer cuts are
// admitted in this chapter. The integration limits are always increasing.
export type Quadratic=readonly [number,number,number];
export type AreaTask={
  first:Quadratic;
  second?:Quadratic; // Omitted for the x-axis.
  interval?:readonly [number,number]; // Otherwise use the two intersections.
  signed?:true;
};
export const evaluate=([a,b,c]:Quadratic,x:number)=>(a*x+b)*x+c;
export const curveFormula=(p:Quadratic)=>polynomialTex([0,...p]);
export const subtract=(a:Quadratic,b:Quadratic):Quadratic=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];

// At x = k/2, 24 times an antiderivative is an integer. Keep the arithmetic
// exact even when the geometry is drawn using subpixel coordinates.
export function primitive24([a,b,c]:Quadratic,x:number){
  const k=2*x;
  const n=((a*k+3*b)*k+12*c)*k;
  if(!Number.isSafeInteger(k)||!Number.isSafeInteger(n))throw Error("Inexact bound in area exercise");
  return n;
}

export function areaBands(task:AreaTask){
  const first=task.first,second:Quadratic=task.second??[0,0,0];
  const diff=subtract(first,second);
  const [a,b,c]=diff,d=b*b-4*a*c;
  if([first,second].some(p=>p.length!==3||!p.every(Number.isSafeInteger))||!diff.some(Boolean))
    throw Error("Distinct boundaries with integer coefficients required");
  if(task.signed&&task.second)throw Error("Signed values use the x-axis");
  const roots=!a?b?[-c/b]:[]:d<0?[]:d===0?[-b/(2*a)]:
    [(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)].sort((l,r)=>l-r);
  const [left,right]=task.interval??roots;
  if(!(left<right&&Number.isSafeInteger(2*left)&&Number.isSafeInteger(2*right)))
    throw Error("A bounded region needs two distinct limits");
  const contacts=roots.filter(v=>left<=v&&v<=right);
  if(!contacts.every(x=>Number.isSafeInteger(2*x)))throw Error("Inexact intersection");
  // A double root gives height zero, but the upper boundary is unchanged.
  const cuts=[left,...contacts.filter(v=>left<v&&v<right&&(!a||d>0)),right];
  const pieces=cuts.slice(1).map((to,i)=>{
    const from=cuts[i];
    // At a double root the midpoint could be the point of tangency.
    const above=a&&d===0?a>0:evaluate(diff,(from+to)/2)>0;
    const upper=above?first:second,lower=above?second:first;
    const height=subtract(upper,lower);
    const atLeft=primitive24(height,from),atRight=primitive24(height,to);
    const amount=atRight-atLeft;
    if(!(amount>0))throw Error("The upper curve must stay above the lower curve");
    return {from,to,above,upper,lower,height,atLeft,atRight,amount};
  });
  const area=pieces.reduce((sum,p)=>sum+p.amount,0);
  const integral=pieces.reduce((sum,p)=>sum+(p.above?p.amount:-p.amount),0);
  return {first,second,left,right,contacts,pieces,area,integral};
}

export function fractionText(n:number,d=24){
  const sign=n<0?"-":"";
  let g=Math.abs(n),r=d;
  while(r)[g,r]=[r,g%r];
  const a=Math.abs(n/g),b=d/g;
  if(b===1)return sign+a;
  return sign+"\\frac"+(a<10&&b<10?String(a)+b:"{"+a+"}{"+b+"}");
}
