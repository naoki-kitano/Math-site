import {fraction} from "./exact-tex";
import {piRatio} from "./radians";

export type Triple=[number,number,number];
export type Quadrant=1|2|3|4;
export type Acute=30|45|60;
export type Pole=-270|0|90|180|270|360;
export type UnitTask=
  | {kind:"given"; point:Triple; ask:"cos"|"tan"|"all"}
  | {kind:"special"; degrees:Acute|Pole}
  | {kind:"signs"; quadrant:Quadrant}
  | {kind:"poles"; symmetric:boolean};
const m=String.raw;
const signed=(s:string,negative:boolean)=>negative&&s!=="0"?"-"+s:s;
const values={
  0:["1","0","0"],30:[m`\frac{\sqrt{3}}{2}`,m`\frac{1}{2}`,m`\frac{\sqrt{3}}{3}`],
  45:[m`\frac{\sqrt{2}}{2}`,m`\frac{\sqrt{2}}{2}`,"1"],
  60:[m`\frac{1}{2}`,m`\frac{\sqrt{3}}{2}`,m`\sqrt{3}`],90:["0","1",null],
} as const;
export const inside=(q:Quadrant)=>piRatio(90*(q-1))+m`<\theta<`+piRatio(90*q);
export function pointFromParts([a,b,r]:Triple){
  if(![a,b,r,a*a+b*b,r*r].every(Number.isSafeInteger)||r<=0||a*a+b*b!==r*r)
    throw Error("Expected integral sides on a circle of positive radius");
  return {x:a/r,y:b/r,c: fraction(a,r),s:fraction(b,r),tan:a===0?null:fraction(b,a)};
}
export function specialPoint(degrees:number){
  const n=(degrees%360+360)%360;
  const d=Math.min(n,Math.abs(180-n),360-n);
  if(d!==0&&d!==30&&d!==45&&d!==60&&d!==90)throw Error("Angle requires a basic reference triangle");
  const [u,v,w]=values[d];
  const left=n>90&&n<270,below=n>180;
  const a=n*Math.PI/180;
  return {reference:d,x:u==="0"?0:Math.cos(a),y:v==="0"?0:Math.sin(a),
    c:signed(u,left),s:signed(v,below),tan:w===null?null:signed(w,left!==below)};
}
export function quadrant(q:Quadrant){
  if(![1,2,3,4].includes(q))throw Error("Expected quadrant 1 to 4");
  const left=q===2||q===3,below=q>=3;
  return {left,below,c:left?"-":"+",s:below?"-":"+",tan:left!==below?"-":"+",
    from:(q-1)*Math.PI/2,to:q*Math.PI/2,range:inside(q)};
}
export const poleAngles=(symmetric:boolean)=>symmetric?[-90,90]:[90,270];
export const isAcute=(d:number):d is Acute=>d===30||d===45||d===60;
export function triangle(d:Acute){
  const [x,y,r]=d===30?[Math.sqrt(3),1,2]:d===60?[1,Math.sqrt(3),2]:[1,1,Math.SQRT2];
  const [u,v,w]=[x,y,r].map(n=>n===Math.SQRT2?m`\sqrt{2}`:n===Math.sqrt(3)?m`\sqrt{3}`:String(n));
  return {x,y,r,u,v,w};
}
