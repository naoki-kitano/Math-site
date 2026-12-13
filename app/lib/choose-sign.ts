import {fraction,gcd,root} from "./exact-tex";
import {inside,type Quadrant} from "./trig-point";
import type {Pair} from "./point-gap";

export type SignTask=
 | {given:"sin"|"cos";legs:Pair;onlySign?:boolean}
 | {given:"tan";legs:Pair};
const m=String.raw;
export function signChoice({legs:[a,b],given}:SignTask){
  const d=a*a+b*b,r=Math.sqrt(d);
  if(!a||!b||![a,b,d].every(Number.isSafeInteger)||gcd(Math.abs(a),Math.abs(b))!==1)
    throw Error("Choose nonzero coprime legs");
  const rational=Number.isInteger(r);
  if(!rational&&(given!=="tan"||root(d)!==m`\sqrt{${d}}`))throw Error("Unsupported triangle");
  const coordinate=(v:number)=>rational?fraction(v,r):
    (v<0?"-":"")+m`\frac{${Math.abs(v)===1?"":Math.abs(v)}\sqrt{${d}}}{${d}}`;
  const quadrant:Quadrant=a>0?b>0?1:4:b>0?2:3;
  const x=a/r,y=b/r;
  const vertical=given==="cos";
  const candidate:Pair=[vertical?x:-x,given==="sin"?y:-y];
  const value=vertical?b:a;
  return {d,x,y,angle:inside(quadrant),quadrant,candidate,vertical,
    c:coordinate(a),s:coordinate(b),tan:fraction(b,a),
    squared:fraction(value*value,d),positive:coordinate(Math.abs(value)),
    signed:coordinate(value),other:coordinate(-value)};
}

// The known coordinate or slope locates a line. The intersections are
// equally valid until we use the specified range of angles.
export function constraint(task:SignTask,t:number){
  const {x,y,candidate,quadrant,...rest}=signChoice(task);
  const start:Pair=task.given==="tan"?[-x,-y]:task.given==="cos"?[x,-Math.abs(y)]:[-Math.abs(x),y];
  const finish:Pair=task.given==="tan"?[x,y]:task.given==="cos"?[x,Math.abs(y)]:[Math.abs(x),y];
  const f=Math.max(0,Math.min(1,t/.34));
  const end:Pair=[start[0]+(finish[0]-start[0])*f,start[1]+(finish[1]-start[1])*f];
  const wedge=Math.max(0,Math.min(1,(t-.55)/.33))*Math.PI/2;
  return {x,y,candidate,quadrant,...rest,start,end,wedge,visible:f===1,selected:t>=.88};
}
