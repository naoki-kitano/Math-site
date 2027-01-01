import type {Pair} from "./point-gap";
import {fraction,gcd,root} from "./exact-tex";

export type LineGap={point:Pair;a:number;b:number;c:number};
export function lineGap({point:[x,y],a,b,c}:LineGap){
  const square=a*a+b*b;
  if(!square||![x,y,a,b,c].every(Number.isSafeInteger))throw Error("Expected an integral point and line");
  const residual=a*x+b*y+c;
  const foot:Pair=[x-a*residual/square,y-b*residual/square];
  const scale=Math.sqrt(square);
  const numerator=Math.abs(residual);
  const denominator=root(square);
  // Reduce n / sqrt(k) by multiplying both parts by sqrt(k).
  let answer=fraction(0,1);
  if(numerator&&Number.isInteger(scale))answer=fraction(numerator,scale);
  else if(numerator){
    let outside=1;
    for(let j=2;j*j<=square;j++)if(square%(j*j)===0)outside=j;
    const common=gcd(numerator*outside,square);
    const top=numerator*outside/common,bottom=square/common;
    const value=(top===1?"":String(top))+root(square/(outside*outside));
    answer=bottom===1?value:"\\frac{"+value+"}{"+bottom+"}";
  }
  return {foot,scale,numerator,denominator,answer,residual};
}

// In screen coordinates u points from H towards P and v follows the line.
// Use a single scale. Q stays at its initial position for comparison.
export function footFrame(task:LineGap,time:number) {
  const {scale,residual}=lineGap(task);
  if(!residual)throw Error("The point already lies on the line");
  const u:Pair=[task.a*Math.sign(residual)/scale,-task.b*Math.sign(residual)/scale];
  const v:Pair=[(task.b||0)/scale,task.a/scale];
  const offset=(p:Pair,h:number,d:number):Pair=>[p[0]+u[0]*h+v[0]*d,p[1]+u[1]*h+v[1]*d];
  const raw=(h:number,d:number)=>offset([0,0],h,d);
  const points=[raw(92,0),raw(0,-24),raw(0,152)];
  const mid=(k:number)=>(Math.min(...points.map(p=>p[k]))+Math.max(...points.map(p=>p[k])))/2;
  const H:Pair=[170-mid(0),130-mid(1)];
  const at=(h:number,d:number)=>offset(H,h,d);
  const P=at(92,0),Q=at(0,131);
  return {
    P,H,Q,initial:at(0,-24),end:at(0,152),moving:at(0,131*(1-time)),
    angle:[at(14,0),at(14,14),at(0,14)],
    letters:{P:at(112,0),H:at(-21,0),Q:at(-21,131),d:at(47,-20)}
  };
}
