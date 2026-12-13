import {fraction,gcd} from "./exact-tex";
import {pointFromParts,type Triple} from "./trig-point";

export type ScaledAngle=
  | {mode:"wedge";lo:90|180;hi:180|360}
  | {mode:"half";cos:[number,number];below:boolean;ask:"sin"|"cos"|"both"|"all";rangeFirst?:boolean}
  | {mode:"value";given:"sin"|"cos";ratio:[number,number];supplied?:boolean}
  | {mode:"double";given:"sin"|"cos";point:Triple}
  | {mode:"slope";ratio:[number,number]}
  | {mode:"exists";angle:45|90|135};

const pi=Math.PI;
export function initialAngles(task:Exclude<ScaledAngle,{mode:"wedge"}>){
  switch(task.mode){
    case "double":{
      const {x,y}=pointFromParts(task.point);
      const a=Math.atan2(y,x);
      return [a<0?a+2*pi:a];
    }
    case "half":{
      const [p,q]=task.cos,a=Math.acos(p/q);
      return [task.below?2*pi-a:a];
    }
    case "value":{
      const [p,q]=task.ratio;
      const a=task.given==="sin"?Math.asin(p/q):Math.acos(p/q);
      return [a,task.given==="sin"?pi-a:-a];
    }
    case "slope":{
      const a=Math.atan2(...task.ratio);
      return [a,a-pi];
    }
    case "exists":return [pi*task.angle/180];
  }
}

// For an interval, map every incoming ray to half its angle. For isolated
// points, start the second construction at the original ray, then rotate
// it by theta or back through theta/2, preserving its unit radius.
export function anglePairs(task:ScaledAngle,t:number){
  if(task.mode==="wedge"){
    const a=(task.lo+(task.hi-task.lo)*t)*pi/180;
    return [{angle:a,image:a/2}];
  }
  return initialAngles(task).map(angle=>({angle,image:angle*(1+t*(task.mode==="half"?-.5:1))}));
}

const m=String.raw;
// sqrt(p/q) = sqrt(p*q)/q. Extract all square factors before
// reducing the rational coefficient. The sign comes from the quadrant.
export function signedRoot(p:number,q:number,negative=false){
  if(!Number.isSafeInteger(p)||!Number.isSafeInteger(q)||p<0||q<=0)throw Error("Expected a nonnegative ratio");
  if(p===0)return "0";
  const n=p*q;
  let k=1;
  for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;
  const inside=n/k/k,g=gcd(k,q),a=k/g,d=q/g;
  if(inside===1)return fraction(negative?-a:a,d);
  const top=m`${a===1?"":a}\sqrt{${inside}}`;
  return (negative?"-":"")+(d===1?top:m`\frac{${top}}{${d}}`);
}
export function halfValues({cos:[p,q],below}:Extract<ScaledAngle,{mode:"half"}>){
  if(Math.abs(p)>=q)throw Error("Angle is strictly inside one open semicircle");
  return {sin2:fraction(q-p,2*q),cos2:fraction(q+p,2*q),
    sin:signedRoot(q-p,2*q),cos:signedRoot(q+p,2*q,below),tan:signedRoot(q-p,q+p,below)};
}
