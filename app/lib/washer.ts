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
  const turn=2*Math.PI*progress(t,.22,.82);
  const view=Math.PI/2*(.42*progress(t,.04,.29)+.58*progress(t,.74,.98));
  const point=(h:number,u:number):WasherPoint=>[h*Math.sin(u)*Math.sin(view),h*Math.cos(u)];
  const arc=(radius:number)=>Array.from({length:113},(_,j)=>point(radius,turn*j/112));
  return {outer,inner,turn,view,outerArc:arc(outer),innerArc:arc(inner)};
}
