import type {Pair} from "./point-gap";
import type {DrawingLabel,Stroke} from "./diagram-labels";
import {placeLabels} from "./diagram-labels";

// In this series of problems the two centers lie on the same horizontal.
// r belongs to the left-hand circle, s to the right-hand one.
export type TwoCircles={a:number;b:number;r:number;s:number};
export function position(r:number,s:number,d:number){
  if(!(r>0&&s>0&&d>=0&&Number.isFinite(r+s+d)))throw Error("Invalid radii or distance");
  // A coincident center must be handled before the internal tangency test.
  if(!d)return r===s?"same":"concentric";
  if(d>r+s)return "apart";
  if(d===r+s)return "outside";
  if(d<Math.abs(r-s))return "inside";
  if(d===Math.abs(r-s))return "within";
  return "cross";
}
export function shared(r:number,s:number,d:number):Pair[]|null{
  const which=position(r,s,d);
  if(which==="same")return null;
  if(which==="concentric"||which==="inside"||which==="apart")return [];
  if(which!=="cross")return [[which==="within"&&r<s?-r:r,0]];
  const x=(d*d+r*r-s*s)/(2*d),y=Math.sqrt(Math.max(0,r*r-x*x));
  return [[x,y],[x,-y]];
}

export const circleStops:TwoCircles[]=[4,3,2,1,0].map(b=>({a:0,b,r:3,s:1}));
circleStops.push({a:0,b:0,r:3,s:3});
export function circlePairFrame(task:TwoCircles,t:number,intro=false){
  const {a,b,r}=task;
  if(b<a||![a,b,r,task.s].every(Number.isSafeInteger))throw Error("Expected ordered integer abscissas and radii");
  const changing=!!(intro&&b===a&&r===task.s);
  const d=b-a+(intro&&!changing?1-t:0);
  const s=changing?1+2*t:task.s;
  const left=intro?r:Math.max(r,s-d);
  const far=intro?6:Math.max(r,d+s);
  const unit=Math.min(87/Math.max(r,s),282/(left+far));
  const A:Pair=[170+(left-far)*unit/2,99],B:Pair=[A[0]+unit*d,A[1]];
  const R=r*unit,S=s*unit;
  const which=position(r,s,d);
  const points=shared(r,s,d)?.map(([x,y])=>[A[0]+unit*x,A[1]-unit*y] as Pair)??null;
  // For a fixed problem turn two radii about their own centers. Stop at
  // a common point if one exists. Otherwise face the closest pair of
  // points, leaving the gap between the circumferences visible.
  const initial=Math.PI/2;
  function swing(center:Pair,size:number,angle:number):Pair{
    const target=points?.[0];
    if(target)angle=Math.atan2(center[1]-target[1],target[0]-center[0]);
    const theta=d===0?(intro?0:Math.PI*(1-t)):intro?angle:initial+(angle-initial)*t;
    return [center[0]+size*Math.cos(theta),center[1]-size*Math.sin(theta)];
  }
  const internal=d<=Math.abs(r-s);
  const U=swing(A,R,internal&&s>r?Math.PI:0);
  const V=swing(B,S,internal&&r>=s?0:Math.PI);
  const match=Math.hypot(U[0]-V[0],U[1]-V[1])<1e-6;
  return {A,B,R,S,d,r,s,unit,U,V,match,which,points} as const;
}

export function circlePairNames(task:TwoCircles,intro:boolean){
  const {A,B,R,S,d,r,s,U,V,points}=circlePairFrame(task,1,intro);
  const markers:{name:string;data:DrawingLabel}[]=[];
  const point=(name:string,anchor:Pair,offset:Pair)=>{
    markers.push({name,data:{anchor,offset,width:22,height:22,searchRadius:60}});
  };
  if(d){
    point("A",A,[-10,22]);point("B",B,[10,22]);
  }else point("C",A,[-10,22]);
  if(points?.length===1)point("T",points[0],[0,-22]);
  if(points?.length===2){
    point("P",points[0],[14,-19]);point("Q",points[1],[14,19]);
  }
  const lines:Stroke[]=[[A,U],[B,V],[A,B]];
  if(points?.length===2)lines.push([A,points[1]],[B,points[1]]);
  const length=(name:string,start:Pair,end:Pair)=>{
    // For nested circles the two arms can coincide. Put the longer
    // measurement near the start of its own arm, away from the smaller.
    const inner=d<=Math.abs(r-s);
    const longer=Math.hypot(start[0]-end[0],start[1]-end[1])>Math.min(R,S)+1;
    const t=inner&&longer&&d>0 ? .18 : .5;
    const anchor:Pair=[start[0]+t*(end[0]-start[0]),start[1]+t*(end[1]-start[1])];
    markers.push({name,data:{anchor,along:[start,end],offset:[0,-18],width:22,height:21,searchRadius:64}});
  };
  length(String(r),A,U);
  if(d||r!==s)length(String(s),B,V);
  const positions=placeLabels({width:340,height:196,dots:[A,B,U,V,...points??[]],
    lines,circles:[{center:A,radius:R},{center:B,radius:S}]},markers.map(m=>m.data));
  return markers.map(({name},i)=>({name,x:positions[i][0],y:positions[i][1]}));
}
