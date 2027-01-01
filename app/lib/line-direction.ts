import {fraction,gcd} from "./exact-tex";

export type Direction={run:number;rise:number;turn:boolean};

// These are components of a displacement, not the coordinates of a point.
// An anticlockwise quarter turn sends (u,0) to (0,u) and (0,v) to (−v,0).
export function directions({run,rise,turn}:Direction){
  if(![run,rise].every(Number.isSafeInteger)||run<=0||rise===0||gcd(run,Math.abs(rise))!==1)
    throw Error("Use a reduced direction with both changes nonzero");
  const dx=turn?-rise:run,dy=turn?run:rise;
  return {dx,dy,slope:fraction(rise,run),result:fraction(dy,dx)};
}

export function directionFrame(task:Direction,fraction:number){
  const {run,rise,turn}=task;
  const {dx,dy}=directions(task);
  const advance=(lo:number,hi:number)=>{
    const x=Math.max(0,Math.min(1,(fraction-lo)/(hi-lo)));
    return x*x*(3-2*x);
  };
  const shift=advance(.10,turn?.42:.74);
  const angle=turn?advance(.46,.90):0;
  const settle=advance(turn?.9:.74,1);
  const cos=angle===1?0:Math.cos(angle*Math.PI/2),sin=angle===1?1:Math.sin(angle*Math.PI/2);
  const scale=92/Math.hypot(run,rise);
  function triangle(x:number,c:number,s:number){
    const y=76;
    const ax=(run*c-rise*s)*scale/2,ay=(run*s+rise*c)*scale/2;
    const start=[x-ax,y+ay],tip=[x+ax,y-ay];
    const vertex=[start[0]+run*c*scale,start[1]-run*s*scale];
    return {start,vertex,tip};
  }
  return {
    scale,shift,angle,settle,
    source:triangle(85,1,0),moving:triangle(85+180*shift,cos,sin),
    target:triangle(265,turn?0:1,turn?1:0),
    dx,dy
  };
}
