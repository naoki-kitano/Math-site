import {pyramidExample} from "./square-pyramid";
import type {Point2,Point3} from "./box-geometry";

// Orthographic camera. The solid keeps its dimensions throughout a turn.
function camera(yaw:number,pitch:number,scale:number,x0:number,y0:number){
  const c=Math.cos(yaw),s=Math.sin(yaw),up=Math.cos(pitch),depth=Math.sin(pitch);
  return ([x,y,z]:Point3):Point2=>[
    x0+scale*(c*x+s*y),
    y0-scale*(depth*(-s*x+c*y)+up*z)
  ];
}
const deg=Math.PI/180;
const blend=(a:number,b:number,t:number)=>a+(b-a)*t;
export const clamp=(value:number)=>Math.max(0,Math.min(1,value));

// Look along a direction normal to AC. Rotating about AC changes only the
// vertical projection. The pixel length of the shared edge is invariant.
export type CuboidSides=[width:number,depth:number,height:number];
export function cuboidPlanes(t:number,sides:CuboidSides=[9,12,8]){
  const base=clamp(t),section=clamp(t-1),shadow=clamp(t-2);
  const [w,d,h]=sides,r=Math.hypot(w,d),altitude=w*d/r;
  const pitch=blend(24,90,base)*(1-section)*deg;
  const scale=Math.min(162/r,102/h,88/altitude);
  // Centre all eight vertices at first, then frame the two chosen triangles.
  const upper=h*Math.cos(pitch)+(1-base)*altitude*Math.sin(pitch);
  const lower=altitude*Math.sin(pitch);
  const project=camera(Math.atan2(d,w),pitch,scale,160-scale*r/2,90+scale*(upper-lower)/2);
  const a=project([0,0,0]),b=project([w,0,0]),c=project([w,d,0]),g=project([w,d,h]);
  const points={A:a,B:b,C:c,D:project([0,d,0]),E:project([0,0,h]),F:project([w,0,h]),G:g,H:project([0,d,h])};
  return {a,b,c,g,points,pitch,scale,project,shadow,foot:project([w,d,(1-shadow)*h])};
}

const half=pyramidExample.side/2;
const pyramid={
  V:[0,0,pyramidExample.height],O:[0,0,0],M:[0,-half,0],
  A:[-half,-half,0],B:[half,-half,0],C:[half,half,0],D:[-half,half,0]
} satisfies Record<string,Point3>;

// The two face-on views use a common scale and place VO in exactly the
// same position. Change the section only while the base is in view.
export function pyramidPlanes(t:number){
  const first=clamp(1-Math.abs(1-t)),last=clamp(t-2);
  // Show the two planes clearly before turning. At the start of the turn
  // the unused edges fade without crossing the centre label.
  const face=first+last;
  const turn=clamp((face-.16)/.84);
  const travel=clamp((t-1.68)/.32);
  const yaw=blend(16,first>0?90:45,turn)*deg,pitch=blend(34,0,turn)*deg;
  const scale=blend(15.8,23,turn);
  const project=camera(yaw,pitch,scale,160+42*turn,blend(102,128,turn));
  const screen=(name:keyof typeof pyramid)=>project(pyramid[name]);
  const p=project([-half*travel,-half,0]);
  return {v:screen("V"),o:screen("O"),m:screen("M"),a:screen("A"),b:screen("B"),
    c:screen("C"),d:screen("D"),p,travel,face,yaw,pitch,scale,project};
}
