import {specialPoint} from "./trig-point";
import {piRatio} from "./radians";

export type Cut={fn:"sin"|"cos"|"tan";at:number};
export type RepeatedCut=Cut&{scale:2|3;turns:1|2};
export type Equation=Cut&(
  |{form:"direct"|"twice"|"rearrange"|"product"|"general"}
  |{form:"scaled";turns:1|2;scale:2|3}
);
export type SolutionStage={show:"circle";cut:Cut;variable:"u"|"theta"}|{show:"lines";cut:RepeatedCut};
const normalize=(a:number)=>(a%360+360)%360;

// The same coordinate, or the same radial slope, has at most two
// preimages in one turn. Take care of tangencies and the seam at zero.
export function circleSolutions({fn,at}:Cut){
  if(!Number.isInteger(at)||at<0||at>=360||!["sin","cos","tan"].includes(fn))
    throw Error("Expected a direction in the first turn");
  const {s,c,tan,reference,x,y}=specialPoint(at);
  const sine=fn==="sin",cosine=fn==="cos";
  const other=normalize(sine?180-at:cosine?-at:at+180);
  const angles=at===other?[at]:[at,other].sort((a,b)=>a-b);
  if(fn==="tan"&&tan===null)throw Error("The vertical diameter has no slope");
  const value=sine?s:cosine?c:tan!;
  const coordinate=sine?y:cosine?x:y/x;
  const line=sine?"y="+s:cosine?"x="+c:"y="+(tan==="0"?"0":(tan==="1"?"":tan==="-1"?"-":tan)+"x");
  const direct=angles.map(a=>piRatio(a));
  return {angles,direct,reference,value,coordinate,line};
}
export function repeatedSolutions(task:RepeatedCut){
  const {turns,scale}=task;
  if(![1,2].includes(turns)||![2,3].includes(scale))throw Error("Expected a positive angle multiplier");
  const first=circleSolutions(task).angles;
  const second=turns===2?first.map(a=>a+360):[];
  const points=first.concat(second).map(a=>({a,u:piRatio(a),theta:piRatio(a,180*scale)}));
  const end=piRatio(360*turns),limit=piRatio(360*turns,180*scale);
  return {first,second,points,end,limit};
}
export function doubleValue(value:string){
  if(value==="0")return "0";
  if(value==="1"||value==="-1")return (value==="1"?"":"-")+"2";
  const half=value.match(/^(-?)\\frac\{(1|\\sqrt\{[23]\})\}\{2\}$/);
  if(!half)throw Error("Expected a sine or cosine level");
  return half[1]+half[2];
}
export function sweepAngle(angles:number[],fraction:number){
  // Each encounter lasts long enough to relate its point to the angle
  // marked below. No extra encounter at the excluded upper endpoint.
  const pause=.13;
  let travel=fraction;
  for(const a of angles){
    const arrival=(1-pause*angles.length)*a/360;
    if(travel<arrival)break;
    if(travel<=arrival+pause)return a;
    travel-=pause;
  }
  return Math.min(360,Math.max(0,travel*360/(1-pause*angles.length)));
}
export function solutionProgress(task:RepeatedCut,t:number){
  const {first,points}=repeatedSolutions(task);
  const moving=task.turns===2;
  const shift=moving?Math.min(1,t/.45):1;
  const divide=moving&&t<1?Math.max(0,(t-.55)/.45):t;
  const ease=(v:number)=>v*v*(3-2*v);
  return points.map(({a},i)=>({
    position:i<first.length?a:a-360*(1-ease(shift)),drop:ease(divide),second:i>=first.length,
  }));
}
