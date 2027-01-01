import {placeLabels,type DrawingLabel,type Stroke} from "./diagram-labels";
import type {Pair} from "./point-gap";

// The supplied point is either on the circle or strictly outside it.
// The two lines from an outside point stay distinct in this model even
// if only one of them can be written with a finite slope.
export type CircleTangent={center:Pair;radius:number;point:Pair};
export const throughContact:CircleTangent={center:[0,0],radius:5,point:[4,3]};
export const throughOutside:CircleTangent={center:[0,0],radius:2,point:[2,4]};
export function tangentData({center:[x,y],point:[u,v],radius:r}:CircleTangent){
  const a=u-x,b=v-y,sq=a*a+b*b;
  if(![x,y,u,v,r].every(Number.isSafeInteger)||r<=0||sq<r*r)
    throw Error("Expected an integer circle and a point on or outside it");
  return {a,b,sq,external:sq>r*r,vertical:Math.abs(a)===r};
}

// Rotate through the given point. The foot of the perpendicular is
// obtained by projection onto the actual line in every frame.
export function pivotFrame(task:CircleTangent,time:number){
  const {radius:r}=task;
  const {a,b,sq,external}=tangentData(task);
  const length=Math.sqrt(sq);
  const unit=Math.min(268/(r+Math.max(r,Math.abs(a))),171/(r+Math.max(r,Math.abs(b))));
  const R=r*unit;
  const C:Pair=[170-Math.sign(a)*Math.max(0,Math.abs(a)*unit-R)/2,
                118+Math.sign(b)*Math.max(0,Math.abs(b)*unit-R)/2];
  const P:Pair=[C[0]+unit*a,C[1]-unit*b];
  // Both initial secants already cut the circle. Keep the center
  // visible between them instead of drawing two coincident lines.
  const from=external?Math.asin(.42*r/length):0;
  const angle=from+(Math.asin(r/length)-from)*time;
  function turn(side:number){
    const c=Math.cos(angle),s=side*Math.sin(angle);
    // Rotate the inward ray PC in mathematical coordinates, then invert y.
    const x=(-a*c+b*s)/length,y=(b*c+a*s)/length;
    const end=(sign:number):Pair=>{
      const dx=x*sign,dy=y*sign;
      const run=Math.min(dx?((dx>0?325:15)-P[0])/dx:Infinity,dy?((dy>0?220:16)-P[1])/dy:Infinity);
      return [P[0]+run*dx,P[1]+run*dy];
    };
    const line:Stroke=[end(-1),end(1)];
    const H:Pair=[P[0]+unit*length*c*x,P[1]+unit*length*c*y];
    const foot=Math.hypot(C[0]-H[0],C[1]-H[1]);
    const dx=(C[0]-H[0])/(foot||1),dy=(C[1]-H[1])/(foot||1);
    const shift=(i:number,j:number)=>[H[0]+dx*i+x*j,H[1]+dy*i+y*j] as Pair;
    const sideLength=external?-9:9;
    const corner=foot>=20?[shift(9,0),shift(9,sideLength),shift(0,sideLength)]:[];
    const second:Pair=[2*H[0]-P[0],2*H[1]-P[1]];
    return {line,H,foot,corner,second};
  }
  return {C,P,R,unit,external,branches:external?[turn(-1),turn(1)]:[turn(1)]};
}

export function pivotNames(task:CircleTangent){
  const {C,P,R,external,branches}=pivotFrame(task,1);
  const marks:{name:string;data:DrawingLabel}[]=[];
  const point=(name:string,anchor:Pair,from:Pair)=>{
    const dx=anchor[0]-from[0],dy=anchor[1]-from[1],k=21/Math.hypot(dx,dy);
    marks.push({name,data:{anchor,offset:[k*dx,k*dy],width:21,height:23}});
  };
  const k=1/Math.hypot(P[0]-C[0],P[1]-C[1]);
  const x=k*(P[0]-C[0]),y=k*(P[1]-C[1]);
  const n:Pair=[y,-x];
  const label=(name:string,anchor:Pair,offset:Pair)=>marks.push({name,data:{anchor,offset,width:21,height:23}});
  if(external){
    point("C",C,P);
    const sign=P[1]>118?Math.sign(n[1])||1:-Math.sign(n[1])||1;
    label("P",P,[-30*sign*n[0],-30*sign*n[1]]);
    // If P is just outside the circle, both secants sweep through a
    // wide angle. The nearest safe sector may start beyond the usual
    // offsets. Keep the same name there for the entire turn.
    marks[1].data.searchRadius=52;
  }else{
    label("C",C,[24*n[0],24*n[1]]);
    label("T",P,[21*(x-n[0]),21*(y-n[1])]);
  }
  // A name which stays visible during the turn must clear the swept
  // sector as well as the terminal line. A and B appear only at the end.
  const path:Stroke[]=[];
  for(let i=0;i<=16;i++){
    for(const {line,H} of pivotFrame(task,i/16).branches)path.push(line,[C,H]);
  }
  const [c,p]=placeLabels({
    // Reserve both final feet now. Otherwise a later adjustment to
    // avoid A or B can put P straight back into the swept sector.
    width:340,height:237,circles:[{center:C,radius:R}],dots:[C,P,...branches.map(b=>b.H)],lines:path
  },marks.map(m=>m.data));
  marks[0].data.offset=[c[0]-C[0],c[1]-C[1]];
  marks[1].data.offset=[p[0]-P[0],p[1]-P[1]];
  if(external)branches.forEach(({H},i)=>point(i?"B":"A",H,C));
  const positions=placeLabels({
    width:340,height:237,circles:[{center:C,radius:R}],dots:marks.map(m=>m.data.anchor),
    lines:branches.flatMap(({line,H})=>[line,[C,H] as Stroke])
  },marks.map(m=>m.data));
  return marks.map(({name},i)=>({name,x:positions[i][0],y:positions[i][1]}));
}
