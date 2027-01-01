import {fraction,root} from "./exact-tex";
import {degrees,piRatio} from "./radians";

const m=String.raw;
type Sign=1|-1;
type Ratio=[number,number];
export type CoordinateSum=
  | {fn:"sin"|"cos"; b:30|60; sign:Sign; degrees?:boolean; supplied?:boolean; specified?:boolean}
  | {fn:"sin"; given:3|4};
export type TangentSum=
  | {fn:"tan"; b:30|60; sign:Sign; supplied?:boolean}
  | {fn:"tan"; check:0|45}
  | {fn:"tan"; first:Ratio; second:Ratio; sign:Sign};
export type Compound=CoordinateSum|TangentSum;

export function turnParts(task:Compound){
  if("given" in task)return {a:Math.asin(task.given/5),b:Math.asin(5/13)};
  if("first" in task)return {
    a:Math.atan2(...task.first),b:task.sign*Math.atan2(...task.second),
  };
  return {a:Math.PI/4,b:("check" in task?task.check:task.sign*task.b)*Math.PI/180};
}

// Rotate each of (cos a,0), (0,sin a) through the same signed angle.
// H and P are the two successive endpoints, not absolute side lengths.
export function partsAt(task:Compound,t:number){
  const {a,b}=turnParts(task);
  const u=t*b;
  const c=Math.cos(a),s=Math.sin(a),dx=Math.cos(u),dy=Math.sin(u);
  const hx=c*dx,hy=c*dy;
  return {a,u,hx,hy,x:hx-s*dy,y:hy+s*dx};
}

export function splitAngle(task:Extract<Compound,{b:number}>){
  const label="degrees" in task&&task.degrees?degrees:piRatio;
  const sign=task.sign>0?"+":"-";
  const total=label(45+task.sign*task.b);
  const split=label(45)+sign+label(task.b);
  const angle=total.startsWith("-")?m`\left(${total}\right)`:total;
  return {total,split,sign,a:label(45),b:label(task.b),name:"\\"+task.fn+angle};
}
export function coordinateTerms(task:CoordinateSum){
  if("given" in task){
    const s=task.given,c=s===3?4:3;
    const first=fraction(s,5),second=fraction(c,5);
    const answer=fraction(12*s+5*c,65);
    return {first,second,answer,work:m`\frac{${s}\cdot12+${c}\cdot5}{5\cdot13}=${answer}`};
  }
  const cos=task.fn==="cos";
  const sign=(cos?-task.sign:task.sign)>0?"+":"-";
  const p=task.b===30?3:1,q=4-p;
  const term=(n:number)=>m`\frac{\sqrt{2}}2\cdot\frac{${root(n)}}2`;
  const answer=m`\frac{${root(2*p)}${sign}${root(2*q)}}4`;
  return {answer,work:term(p)+sign+term(q)};
}

export function slopes(task:Extract<TangentSum,{first:Ratio}>){
  const {first:[p,q],second:[r,s],sign}=task;
  if(![p,q,r,s].every(n=>Number.isSafeInteger(n)&&n>0))throw Error("Two finite positive slopes required");
  const n=p*s+sign*q*r,d=q*s-sign*p*r;
  return {
    first:fraction(p,q),second:fraction(r,s),
    numerator:fraction(n,q*s),denominator:fraction(d,q*s),
    answer:d===0?null:fraction(n,d),
  };
}
