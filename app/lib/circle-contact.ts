import type {Pair} from "./point-gap";
import {chord,type Coefficients} from "./intersections";
import {placeLabels,type Stroke,type DrawingLabel} from "./diagram-labels";

export type Contact={center:Pair;radius:number;line:Coefficients};
export function contact(task:Contact){
  const {center,radius,line}=task;
  if(!Number.isSafeInteger(radius)||radius<=0)throw Error("Expected a positive integer radius");
  const cut=chord(center,radius**2,line);
  const {a,b,c}=line;
  const length=Math.hypot(a,b);
  const value=a*center[0]+b*center[1]+c;
  const d=Math.abs(value)/length;
  const direction=value===0?1:-Math.sign(value);
  // Normal reflected into screen coordinates. The tangent points to
  // the right on both sides of the center.
  const normal:Pair=[direction*a/length,-direction*b/length];
  const along:Pair=[cut.along[0],-cut.along[1]];
  return {d,normal,along,count:cut.points.length,foot:cut.foot,distance:cut.distance};
}

const horizontal=(d:number):Contact=>({center:[0,0],radius:2,line:{a:0,b:1,c:-d}});
export const comparisonExamples=[horizontal(1),horizontal(2),horizontal(3)];

// Work in local perpendicular and tangential coordinates. One unit is
// one radius on both axes. Only the introductory diagram moves the line.
export function contactFrame(task:Contact,time:number,example=false){
  const {normal:n,along:u,d,count}=contact(task);
  const k=d/task.radius;
  const level=example?k-(k<1?.1:.5)*(1-time):k;
  const room=Math.max(1,k*Math.abs(n[1]));
  const R=example?73:Math.min(82,166/(1+room));
  const C:Pair=[170,example?139:118-(room-1)*Math.sign(n[1])*R/2];
  const at=(h:number,w:number):Pair=>[C[0]+R*(h*n[0]+w*u[0]),C[1]+R*(h*n[1]+w*u[1])];
  const H=at(level,0);
  const edge=(sign:number):Pair=>{
    const dx=sign*u[0],dy=sign*u[1];
    const run=Math.min(dx?((dx>0?321:19)-H[0])/dx:Infinity,dy?((dy>0?215:24)-H[1])/dy:Infinity);
    return [H[0]+dx*run,H[1]+dy*run];
  };
  const line:Stroke=[edge(-1),edge(1)];
  // Two equal radii rotate symmetrically. When the line is too far
  // away the closest endpoint remains strictly short of the line.
  const end=Math.acos(Math.min(1,level));
  const start=k<1?0:Math.PI/3;
  const angle=example?end:start+(end-start)*time;
  const point=(side:number)=>at(Math.cos(angle),Math.sin(angle)*side);
  const A=point(-1),B=point(1);
  const marker=9/R;
  const corner=level>=marker*1.5?[at(level-marker,0),at(level-marker,marker),at(level,marker)]:[];
  return {C,H,R,A,B,line,level,count,corner};
}

export function contactLabels(task:Contact,example:boolean){
  const {C,H,R,A,B,line,level,count}=contactFrame(task,1,example);
  const {normal,along}=contact(task);
  const labels:{name:string;data:DrawingLabel}[]=[];
  const label=(name:string,anchor:Pair,dir:Pair)=>labels.push({name,data:{
    anchor,offset:[dir[0]*21,dir[1]*21],width:22,height:23
  }});
  const length=(name:string,p:Pair,q:Pair)=>{
    labels.push({name,data:{
      anchor:[(p[0]+q[0])/2,(p[1]+q[1])/2],along:[p,q],
      offset:[-22*along[0],-22*along[1]],width:18,height:21
    }});
  };
  label("C",C,[-normal[0],-normal[1]]);
  if(level>0)label("H",H,normal);
  if(count===2){
    label("P",B,along);label("Q",A,[-along[0],-along[1]]);
  }
  if(level>0&&count!==1)length("d",C,H);
  length("r",C,B);
  const positions=placeLabels({width:340,height:237,lines:[line,[C,H],[C,A],[C,B]],
    circles:[{center:C,radius:R}],dots:[C,H,A,B]},labels.map(l=>l.data));
  return labels.map(({name},i)=>({name,x:positions[i][0],y:positions[i][1]}));
}
