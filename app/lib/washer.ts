export type Profile="diagonal"|"level";
export type WasherPoint=[number,number];

export function radii(profile:Profile,x:number){
  return {outer:profile==="level"?4:2*x,inner:x*x};
}

const progress=(t:number,a:number,b:number)=>Math.min(1,Math.max(0,(t-a)/(b-a)));

// At x=1 a point of height h has coordinates (1,h cos u,h sin u).
// Turn the view from the xy plane to the yz plane about the y axis.
// The apparent width changes with the camera angle, never the two radii.
export function washerFrame(profile:Profile,t:number){
  const {outer,inner}=radii(profile,1);
  return sweepRing(outer,inner,t);
}

export function sweepRing(outer:number,inner:number,t:number){
  const turn=2*Math.PI*progress(t,.22,.82);
  const view=Math.PI/2*(.42*progress(t,.04,.29)+.58*progress(t,.74,.98));
  const point=(h:number,u:number):WasherPoint=>[h*Math.sin(u)*Math.sin(view),h*Math.cos(u)];
  const arc=(radius:number)=>Array.from({length:113},(_,j)=>point(radius,turn*j/112));
  return {outer,inner,turn,view,outerArc:arc(outer),innerArc:arc(inner)};
}
// Hold x fixed. With the axis above the strip the lower end is farther
// away. With the axis below it, the very same end cuts out the hole.
export type ShiftedWasher =
  | {axis:2|3|-2;lower:"zero"}
  | {axis:-1;lower:"square"};

export function shiftedSection({axis,lower}:ShiftedWasher,x:number){
  const top=x,bottom=lower==="zero"?0:x*x;
  const above=axis>0;
  const far=above?bottom:top,near=above?top:bottom;
  return {above,top,bottom,far,near,outer:Math.abs(axis-far),inner:Math.abs(axis-near)};
}

// Give both radii as distances on the source segment as well as a simplified
// expression for the area calculation. The upper endpoint is always y=x.
export function shiftedLabels({axis,lower}:ShiftedWasher){
  const low=lower==="zero"?"0":"x^2";
  const R=axis>0?String(axis):"x+"+(-axis);
  const r=axis>0?axis+"-x":lower==="zero"?String(-axis):low+"+"+(-axis);
  return {low,R,r,outer:axis>0?"R="+axis+"-0="+R:"R=x-("+axis+")="+R,
    inner:axis>0?"r="+r:"r="+low+"-("+axis+")="+r};
}

// The same boundary point is the left end of a horizontal slice and
// the lower end of a vertical one. Measure both radii from the chosen axis.
export type RotationAxis="x"|"y";
export function parabolaSection(axis:RotationAxis,x:number){
  const y=x*x;
  const horizontal=axis==="y";
  const foot:WasherPoint=horizontal?[0,y]:[x,0];
  const near:WasherPoint=horizontal?foot:[x,y];
  const far:WasherPoint=horizontal?[x,y]:[x,1];
  return measuredSection(foot,near,far);
}

function measuredSection(foot:WasherPoint,near:WasherPoint,far:WasherPoint){
  const distance=([u,v]:WasherPoint)=>Math.hypot(u-foot[0],v-foot[1]);
  return {foot,near,far,inner:distance(near),outer:distance(far)};
}

// The segment and both circular traces use the same two endpoints.
// A disk has one endpoint on the axis. In a washer neither end reaches it.
export type RotationTask=RotationAxis|"disk"|"ring";

export function rotationSlice(task:RotationTask){
  if(task==="disk")return measuredSection([3/4,0],[3/4,0],[3/4,Math.sqrt(1-3/4)]);
  if(task==="ring")return measuredSection([1/2,0],[1/2,1/2],[1/2,1]);
  return parabolaSection(task,-3/4);
}
