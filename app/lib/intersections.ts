import type {Pair} from "./point-gap";
import {lineGap} from "./line-gap";

// Each nonvertical line is stored as (slope, intercept). All current examples
// have integer intersections. Refuse to silently round new inputs to the grid.
export type LinePair={method:"height"|"add";first:Pair;second:Pair};
export type FixedCut={method:"fixed";center:Pair;square:number;axis:"x"|"y";at:number};
export type ObliqueCut={method:"oblique";square:number;line:Pair};
export type Intersection=LinePair|FixedCut|ObliqueCut;
export type Coefficients={a:number;b:number;c:number};
export const teal="#006c60",amber="#9a520a";
export function height([m,n]:Pair,x:number):Pair{return [x,m*x+n];}
export function crossing({first:[m,n],second:[u,v]}:LinePair){
  if(![m,n,u,v].every(Number.isSafeInteger)||m===u&&n===v)throw Error("Expected two different integer lines");
  if(m===u)return null;
  const x=(v-n)/(m-u);
  if(!Number.isSafeInteger(x))throw Error("Expected an integral crossing");
  return height([m,n],x);
}

// H is the closest point on a line. For a point H + s u along that line,
// the square of its distance to the center is CH² + s².
// Count the roots by an exact integer comparison, including tangency.
export function chord(center:Pair,square:number,line:Coefficients){
  if(!Number.isSafeInteger(square)||square<=0)throw Error("A circle requires a positive squared radius");
  const {a,b}=line;
  const {scale,foot,residual,answer}=lineGap({point:center,...line});
  const k=a*a+b*b,delta=square*k-residual*residual;
  if(!Number.isSafeInteger(delta))throw Error("Intersection is outside the exact calculation range");
  const sign=b>0||!b&&a<0?1:-1;
  const along:Pair=[sign*b/scale,-sign*a/scale];
  const offset=Math.sqrt(Math.max(0,delta))/k;
  const at=(side:number):Pair=>[foot[0]+side*sign*b*offset,foot[1]-side*sign*a*offset];
  const points=delta<0?[]:delta===0?[foot]:[at(-1),at(1)];
  return {center,square,line,foot,along,points,delta,distance:answer};
}
export function cut(task:FixedCut|ObliqueCut){
  const center:Pair=task.method==="oblique"?[0,0]:task.center;
  const line=task.method==="oblique"?{a:task.line[0],b:-1,c:task.line[1]}:
    {a:+(task.axis==="x"),b:+(task.axis==="y"),c:-task.at};
  const result=chord(center,task.square,line);
  if(result.points.length!==2||!result.points.flat().every(Number.isSafeInteger))
    throw Error("The two-root problem expects two integer points");
  return result;
}
