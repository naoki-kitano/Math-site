// Orthographic views of the same right triangle. The horizontal basis of
// the final view is HQ, so looking from the side recovers its true lengths.
type Point=[number,number];
export type PlaneDistance={p:[number,number,number];q?:Point};

const ease=(u:number)=>{
  const v=Math.max(0,Math.min(1,u));
  return v*v*(3-2*v);
};

export function planeDistanceFrame(task:PlaneDistance,time:number){
  const {p:[x,y,z],q}=task;
  const dx=q?q[0]-x:0,dy=q?q[1]-y:0;
  const square=dx*dx+dy*dy,base=Math.sqrt(square),height=-z;
  if(z>=0||q&&(!base||!Number.isSafeInteger(base))||
    ![x,y,z,dx,dy].every(Number.isSafeInteger))throw Error("Expected a lattice point below the plane and an integral base");
  const turn=q?ease((time-.15)/.7):0;
  const pitch=.51*(1-turn),yaw=(q ? .52 : .26)*(1-turn);
  const cp=Math.cos(pitch),sp=Math.sin(pitch);
  const scale=q?Math.min(128/base,98/height):100/height;
  const ox=160-base*scale/2,oy=q?80:76;
  // Rotate the viewing frame, keeping the perpendicular fixed in space.
  const direction=Math.atan2(dy,dx);
  const u=Math.cos(direction-yaw),v=Math.sin(direction-yaw);
  const screen=(a:number,b:number,c:number):Point=>{
    const east=a-x,north=b-y;
    return [ox+scale*(east*u+north*v),oy-scale*((north*u-east*v)*sp+c*cp)];
  };
  const w=q?1.25:79/scale,depth=q ? .85 : 44/scale;
  const ground=(along:number,across:number)=>screen(
    x+Math.cos(direction)*along-Math.sin(direction)*across,
    y+Math.sin(direction)*along+Math.cos(direction)*across,0,
  );
  const edge=base+w;
  const floor=[ground(-w,-depth),ground(edge,-depth),ground(edge,depth),ground(-w,depth)];
  const point=screen(x,y,z),foot=screen(x,y,0),target=q?screen(...q,0):undefined;
  const tip=screen(x,y,z*(1-ease((time-.05)/.78)));
  const size=10/scale,corner=ground(size,0),down:Point=[0,size*scale*cp];
  const mark=[corner,[corner[0],corner[1]+down[1]],[ox,oy+down[1]]] as Point[];
  return {foot,point,target,tip,base,height,total:square+z*z,scale,turn,
    floor,mark,across:[ground(0,-depth),ground(0,depth)],along:[ground(-w,0),ground(edge,0)]};
}
