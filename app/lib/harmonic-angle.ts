import {piRatio} from "./radians";

// Build the original coefficients, the exact values and the drawing from
// the same point. Degrees are internal integers only. Learners see radians.
export type Phase=30|-30|45|-45|60|-60|135|-135;
type Pair={phase:Phase};
export type Harmonic=
  | {mode:"combine";phase:Phase|150;guided?:boolean}
  | Pair&{mode:"unrestricted"}
  | Pair&{mode:"extrema";end:30|45|60|90|360}
  | Pair&{mode:"roots";level:0|1|"sqrt3"};

const m=String.raw;
export const radians=(a:number)=>a*Math.PI/180;
export const signedPi=(a:number)=>(a>0?"+":"")+piRatio(a);
export function coefficients({phase}:Pick<Harmonic,"phase">){
  const u=Math.abs(phase);
  const reference=u>90?180-u:u;
  const equal=reference===45;
  const r=equal?Math.SQRT2:2, R=equal?m`\sqrt2`:"2";
  const a=(u>90?"-":"")+(reference===30?m`\sqrt3`:"1");
  const b=(phase<0?"-":"")+(reference===60?m`\sqrt3`:"1");
  const unit=(v:string)=>(v.startsWith("-")?"-":"")+m`\frac{${equal?R:v.replace("-","")}}2`;
  const factor=(v:string)=>v.replace("1","");
  const value=m`${factor(a)}\sin\theta${phase<0?"":"+"}${factor(b)}\cos\theta`;
  const combined=m`${R}\sin\left(\theta${signedPi(phase)}\right)`;
  return {a,b,R,r,cos:unit(a),sin:unit(b),value,combined};
}

export type Heights=Exclude<Harmonic,{mode:"combine"}>;
export const endAngle=(task:Heights)=>task.mode==="extrema"?task.end:360;
export const closedEnd=(task:Heights)=>task.mode==="unrestricted"||endAngle(task)<360;
export function heightValue(task:Heights,theta:number){
  return coefficients(task).r*Math.sin(radians(theta+task.phase));
}
// Refuse values outside the exact table instead of rounding a new endpoint.
export function exactHeight(task:Heights,theta:number){
  const h=heightValue(task,theta);
  const entry=([
    [0,"0"],[1,"1"],[2,"2"],[Math.SQRT2,m`\sqrt2`],[Math.sqrt(3),m`\sqrt3`],
  ] as const).find(([v])=>Math.abs(Math.abs(h)-v)<1e-10);
  if(!entry)throw Error("Extend the exact height table");
  return (entry[0]!==0&&h<0?"-":"")+entry[1];
}
function within(start:number,end:number,period:number){
  const first=start-period*Math.floor(start/period);
  const result:number[]=[];
  for(let angle=first;angle<=end;angle+=period)result.push(angle);
  return result;
}
export function extrema(task:Extract<Heights,{mode:"unrestricted"|"extrema"}>){
  const end=endAngle(task);
  const turns=within(90-task.phase,end,180);
  const candidates=[...new Set([0,...turns,...(closedEnd(task)?[end]:[])])].sort((a,b)=>a-b);
  const byHeight=candidates.map(t=>heightValue(task,t));
  const at=(h:number)=>candidates.filter((_,i)=>Math.abs(byHeight[i]-h)<1e-10);
  const max=at(Math.max(...byHeight)),min=at(Math.min(...byHeight));
  const top=exactHeight(task,max[0]),bottom=exactHeight(task,min[0]);
  return {max,min,top,bottom,turns,candidates};
}
export function intersections(task:Extract<Heights,{mode:"roots"}>){
  const {level,phase}=task;
  const {r}=coefficients(task);
  if(level==="sqrt3"&&r!==2)throw Error("Level outside amplitude");
  const alpha=level===0?0:level==="sqrt3"?60:r===2?30:45;
  const target=level==="sqrt3"?Math.sqrt(3):level;
  const height=level==="sqrt3"?m`\sqrt3`:String(level);
  const sine=level===0?"0":m`\frac{${level==="sqrt3"?height:r===2?"1":m`\sqrt2`}}2`;
  const all=[alpha,180-alpha].flatMap(angle=>within(angle-phase,360,360)).sort((a,b)=>a-b);
  const roots=all.filter(x=>x<360);
  return {target,height,sine,all,roots,alpha};
}
