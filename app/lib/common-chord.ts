import {chord} from "./intersections";
import {around,frameFor} from "./cartesian-frame";
import {placeLabels,type DrawingLabel} from "./diagram-labels";
import type {Pair} from "./point-gap";

export type CircleCondition={at:Pair;square:number;scale?:number};
export type CommonLine={first:CircleCondition;second:CircleCondition};
export const equalCircles:CommonLine={first:{at:[1,0],square:5},second:{at:[-1,0],square:5}};
export const residual=(c:CircleCondition,[x,y]:Pair)=>(x-c.at[0])**2+(y-c.at[1])**2-c.square;
const origin:Pair=[0,0];
export function commonLine({first,second}:CommonLine){
  for(const {at,square,scale=1} of [first,second]){
    if(![...at,square,scale].every(Number.isSafeInteger)||square<=0||scale<1)
      throw Error("Expected integer centers, positive squared radii and positive multipliers");
  }
  const [x,y]=first.at,[u,v]=second.at;
  const line={a:2*(u-x),b:2*(v-y),c:residual(first,origin)-residual(second,origin)};
  if(!line.a&&!line.b)throw Error("The difference for concentric circles does not define a line");
  return chord(first.at,first.square,line);
}

// On the difference line the two normalized residuals agree everywhere.
// At a displacement h from the foot, both equal h² minus the squared
// half-chord. Two, one and zero solutions follow from the same construction.
export function commonDrawing(task:CommonLine){
  const {first,second}=task;
  const {foot,along,points,delta,line}=commonLine(task);
  const frame=frameFor([first,second].flatMap(c=>around(c.at,Math.sqrt(c.square))).concat([foot]));
  const {project,clip,s}=frame;
  const axis=clip(foot,along);
  const circles=[first,second].map(c=>({center:project(c.at),radius:s*Math.sqrt(c.square)}));
  const dots=points.map(project);
  const tags:DrawingLabel[]=dots.map((anchor,i)=>({
    anchor,offset:[i?20:-20,i?-18:18],width:20,height:23,searchRadius:52
  }));
  const positions=placeLabels({width:340,height:236,dots,lines:[...frame.axes,axis],circles,
    reserved:[{center:[327,frame.oy],width:29,height:27},{center:[frame.ox,13],width:28,height:28}]
  },tags);
  const h2=delta/(line.a*line.a+line.b*line.b);
  const projectedFoot=project(foot);
  const room=Math.min(...axis.map(p=>Math.hypot(p[0]-projectedFoot[0],p[1]-projectedFoot[1])));
  const start=.8*room/s;
  function sample(time:number){
    const h=h2>0?Math.sqrt(h2)*time:start*(1-time);
    const at=(side:number):Pair=>[foot[0]+side*h*along[0],foot[1]+side*h*along[1]];
    const low=at(-1),high=at(1);
    return {low,high,h,offset:h*h-h2};
  }
  return {axis,circles,dots,positions,frame,foot,points,sample};
}

export function chordEquation({first,second}:CommonLine){
  const {line:{a,b,c}}=commonLine({first,second});
  if(a&&b&&a!==b)throw Error("This set uses vertical, horizontal or slope -1 lines");
  const value=-c/(a||b);
  if(!Number.isSafeInteger(value))throw Error("Expected an integer constant on the difference line");
  const variable=!a?"y":!b?"x":"x+y";
  return {variable,value,tex:variable+"="+value};
}
