import type {Pair} from "./point-gap";
import {fraction,gcd} from "./exact-tex";

// Integer degrees are the exact input for both units. Only the drawing uses
// a floating point angle. A sector given by its arc has length arcPi * pi cm.
export type Turn={
  kind:"turn";degrees:number;
  ask:"radians"|"degrees"|"wrap"|"degrees-range"|"radians-range";
};
export type Sector={kind:"sector";radius:number}&(
  |{given:"degrees"|"radians";degrees:number;ask:"arc"|"area"|"both"}
  |{given:"unit";ask:"arc"}
  |{given:"arc";arcPi:number;ask:"inverse"}
);
export type Angle=Turn|Sector;
const m=String.raw;
export const degrees=(n:number)=>n+"^\\circ";
export function piRatio(n:number,d=180){
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error("Expected an exact multiple of pi");
  if(!n)return "0";
  const g=gcd(Math.abs(n),d),k=Math.abs(n)/g;
  const num=(k===1?"":k)+"\\pi";
  return (n<0?"-":"")+(d===g?num:m`\frac{${num}}{${d/g}}`);
}
const radians=(v:number)=>Math.PI*v/180;
export function turn(task:Turn){
  const {degrees:n,ask}=task;
  const normal=(n%360+360)%360;
  const wrap=ask==="wrap"||ask.endsWith("-range");
  if(!Number.isSafeInteger(n)||normal===0||Math.abs(normal-n)!==(wrap?360:0))
    throw Error("The example requires a nonzero direction, displaced at most once");
  const toDegrees=ask.startsWith("degrees");
  const main=toDegrees?degrees:piRatio;
  const original=ask==="wrap"?piRatio(n):toDegrees?piRatio(n):degrees(n);
  return {normal,wrap,toDegrees,original,converted:main(n),result:main(normal),angle:radians(n),
    positive:radians(normal),factor:fraction(n,180),ticks:360/gcd(360,normal)};
}
export function sector(task:Sector){
  const r=task.radius;
  if(!Number.isSafeInteger(r)||r<=0)throw Error("Expected a positive integer radius");
  if(task.given==="unit")return {angle:1,theta:"1",arc:String(r),area:fraction(r*r,2),share:m`\frac{1}{2\pi}`,ticks:0};
  const n=task.given==="arc"?180*task.arcPi/r:task.degrees;
  if(!Number.isSafeInteger(n)||n<=0||n>=360)throw Error("Expected a proper sector in whole degrees");
  return {angle:radians(n),theta:piRatio(n),arc:piRatio(n*r),area:piRatio(n*r*r,360),
    share:fraction(n,360),ticks:360/gcd(360,n)};
}
export function polar([x,y]:Pair,r:number,a:number):Pair{
  return [x+r*Math.cos(a),y-r*Math.sin(a)];
}
export function circularPath(c:Pair,r:number,angle:number){
  const arc=(a:number)=>"A"+r+","+r+" 0 0 "+(angle>0?0:1)+" "+polar(c,r,a);
  const count=Math.ceil(Math.abs(angle)/Math.PI);
  return "M"+polar(c,r,0)+Array.from({length:count},(_,i)=>arc(angle*(i+1)/count)).join("");
}

// Pivot a copy of the radius onto the tangent. Bend it with curvature u/r.
// The circular part subtends u radians at radius r/u, so at every instant
// its length is r. The limiting case u=0 is the straight tangent.
export function sameLength(t:number,growing:boolean){
  const c:Pair=[141,116];
  const r=growing?44+44*t:88;
  const start=polar(c,r,0);
  const phase=Math.max(0,Math.min(1,(t-.05)/.32));
  const u=growing?1:Math.max(0,Math.min(1,(t-.42)/.52));
  const v=phase*Math.PI/2;
  const tip:Pair=u?[start[0]-r*2*Math.sin(u/2)**2/u,start[1]-r*Math.sin(u)/u]:
    [start[0]-r*Math.cos(v),start[1]-r*Math.sin(v)];
  const path="M"+start+(u?"A"+r/u+","+r/u+" 0 0 0 ":"L")+tip;
  return {c,r,start,tip,u,path};
}
