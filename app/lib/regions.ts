import type {Pair} from "./point-gap";
export type HalfPlane={kind:"half-plane";slope:1|-1;intercept:number;side:"above"|"below";closed:boolean};
export type JointRegion={kind:"circle-region";h:number;k:number;side:"left"|"right";
  closed:boolean;cutClosed:boolean;outside?:boolean};
export type Region=HalfPlane|JointRegion;
const m=String.raw;
const plus=(v:number)=>v?(v>0?"+":"")+v:"";
const square=(s:string,v:number)=>(v?"("+s+plus(-v)+")":s)+"^2";
const compare=(more:boolean,closed:boolean)=>more?closed?m`\ge`:">":closed?m`\le`:"<";
export function lineRule({side,closed,slope,intercept}:HalfPlane){
  const above=side==="above",sign=above?1:-1;
  const op=compare(above,closed);
  const fx=(slope<0?"-x":"x")+plus(intercept);
  return {op,fx,sign,condition:"y"+op+" "+fx,side:above?"上側":"下側"};
}
export function circleRule({side:s,h,k,closed,cutClosed,outside}:JointRegion){
  const left=s==="left",side=left?"左":"右",sign=left?-1:1;
  const sum=square("x",h)+"+"+square("y",k);
  const op=compare(!!outside,closed),cutOp=compare(!left,cutClosed);
  const first=sum+op+"4",second="x"+cutOp+h;
  return {first,second,op,cutOp,sign,side,sum,condition:m`${first},\ ${second}`};
}
// Keep equality separate for the two boundaries. An included arc
// meeting an excluded vertical line still has two excluded endpoints.
export function pointTests(task:Region,[x,y]:Pair){
  const pass=(d:number,equal:boolean)=>d>0||equal&&d===0;
  if(task.kind==="half-plane"){
    return [pass((y-task.slope*x-task.intercept)*(task.side==="above"?1:-1),task.closed)];
  }
  const {h,k,closed,cutClosed,outside,side}=task;
  return [pass(((x-h)**2+(y-k)**2-4)*(outside?1:-1),closed),
    pass((x-h)*(side==="left"?-1:1),cutClosed)];
}
const pause=(t:number)=>t<.09?0:t<.38?(t-.09)/.29:t<.61?1:t<.92?1+(t-.61)/.31:2;
export function regionPlot(task:Region){
  const straight=task.kind==="half-plane";
  const h=straight?0:task.h,k=straight?task.intercept:task.k;
  if(!Number.isSafeInteger(h)||!Number.isSafeInteger(k)||Math.abs(h)>2||Math.abs(k)>2)throw Error("Region requires a wider coordinate frame");
  const scale=30,cx=160,cy=122,ox=cx-h*scale,oy=cy+k*scale;
  const project=([x,y]:Pair):Pair=>[ox+x*scale,oy-y*scale];
  const base={scale,ox,oy,project};
  if(straight){
    const {sign,condition}=lineRule(task);
    const direction=sign*task.slope;
    const low=project([-3*direction,k-3*sign]),high=project([3*direction,k+3*sign]);
    const far=project([-4*direction,k]);
    const polygon=[low,high,[far[0],high[1]],[far[0],low[1]]] as Pair[];
    function probe(t:number){
      const value=pause(t)-1;
      const p:Pair=[0,k+value*sign];
      return {p,ok:pointTests(task,p),step:Math.sign(value)};
    }
    return {...base,kind:"line" as const,low,high,polygon,condition,probe,slope:task.slope};
  }
  const {sign,first,second}=circleRule(task);
  const r=2*scale,top:Pair=[cx,cy-r],bottom:Pair=[cx,cy+r];
  // From the top of the circle to its bottom in screen coordinates.
  const arc="M"+top+"A"+r+","+r+" 0 0 "+(sign>0?1:0)+" "+bottom;
  const outside=!!task.outside;
  const upper:Pair=[cx,cy-3*scale],lower:Pair=[cx,cy+3*scale];
  const far=cx+sign*4*scale;
  const paint=outside?arc+"L"+lower+"H"+far+"V"+upper[1]+"H"+cx+"Z":arc+"Z";
  const cuts:[Pair,Pair][]=outside?[[upper,top],[bottom,lower]]:[[top,bottom]];
  function probe(t:number){
    // First keep the distance from the center fixed. Then keep x fixed
    // and reach the endpoint, exactly, so strict inequalities stay strict.
    const u=pause(t),radius=outside?2.6:1;
    const angle=u*Math.PI/2;
    const p:Pair=u<1?[h+sign*radius*Math.cos(angle),k+radius*Math.sin(angle)]:
      [h,k+(u===2?2:radius+(2-radius)*(u-1))];
    return {p,ok:pointTests(task,p),step:u===2?1:u>=1?0:-1};
  }
  return {...base,kind:"joint" as const,first,second,sign,top,bottom,paint,cuts,arc,outside,
    includeArc:task.closed,includeCut:task.cutClosed,includeTips:task.closed&&task.cutClosed,probe};
}
