// Orthographic views of the same right triangle. The horizontal basis of
// the final view is HQ, so looking from the side recovers its true lengths.
type Point=[number,number];
export type PlaneProjection={p:[number,number,number];q?:Point};
export type PlaneHeights={foot:Point;distance:number}&(
  {given:"points"} | {given:"distance";side:"above"|"below"|"both"}
);
export type PlaneDistance=PlaneProjection|PlaneHeights;

const ease=(u:number)=>{
  const v=Math.max(0,Math.min(1,u));
  return v*v*(3-2*v);
};

function orthographic([x,y]:Point,[ox,oy]:Point,scale:number,pitch:number,yaw:number){
  const u=Math.cos(yaw),v=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  return (a:number,b:number,c:number):Point=>{
    const east=a-x,north=b-y;
    return [ox+scale*(east*u+north*v),oy-scale*((north*u-east*v)*sp+c*cp)];
  };
}

export function planeDistanceFrame(task:PlaneProjection,time:number){
  const {p:[x,y,z],q}=task;
  const dx=q?q[0]-x:0,dy=q?q[1]-y:0;
  const square=dx*dx+dy*dy,base=Math.sqrt(square),height=-z;
  if(z>=0||q&&(!base||!Number.isSafeInteger(base))||
    ![x,y,z,dx,dy].every(Number.isSafeInteger))throw Error("Expected a lattice point below the plane and an integral base");
  const turn=q?ease((time-.15)/.7):0;
  const pitch=.51*(1-turn),yaw=(q ? .52 : .26)*(1-turn);
  const cp=Math.cos(pitch);
  const scale=q?Math.min(128/base,98/height):100/height;
  const ox=160-base*scale/2,oy=q?80:76;
  // Rotate the viewing frame, keeping the perpendicular fixed in space.
  const direction=Math.atan2(dy,dx);
  const screen=orthographic([x,y],[ox,oy],scale,pitch,direction-yaw);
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

// Coordinates are signed, lengths are not. Both sides are possible until
// a stated side restricts the solution. Keep the two candidates unnamed.
export function planeHeights(task:PlaneHeights){
  const {foot:[x,y],distance:d}=task;
  if(![x,y,d].every(Number.isSafeInteger)||d<=0)
    throw Error("Use an integral foot and a positive distance for the two-sided comparison");
  const candidates=[d,-d].map(z=>{
    const allowed=task.given==="points"||task.side==="both"||((z>0)===(task.side==="above"));
    const name=task.given==="points"?(z>0?"Q":"P"):"";
    return {z,allowed,name,point:`(${x},${y},${z})`};
  });
  return {h:`H(${x},${y},0)`,candidates,solutions:candidates.filter(c=>c.allowed)};
}

export function heightFrame(task:PlaneHeights,t:number){
  const {foot:[x,y],distance:d}=task;
  const {h,candidates}=planeHeights(task);
  const pitch=.46,scale=85/(d*Math.cos(pitch));
  const project=orthographic([x,y],[160,116],scale,pitch,.14);
  const ground=(a:number,b:number)=>project(x+a/scale,y+b/scale,0);
  const floor=[ground(-135,-66),ground(135,-66),ground(135,66),ground(-135,66)];
  const foot=ground(0,0),inward=task.given==="points";
  const travel=ease((t-.05)/(inward ? .72 : .51)),arrived=travel===1;
  const rejection=ease((t-.72)/.21);
  const branches=candidates.map(candidate=>{
    const {z,allowed}=candidate;
    const tip=project(x,y,z*(inward?1-travel:travel));
    const end=project(x,y,z);
    const opacity=allowed?1:1-rejection;
    // Only name a reconstructed point once it is the unique remaining solution.
    const name=!inward&&task.side!=="both"&&allowed&&rejection===1?"P":candidate.name;
    return {...candidate,name,from:inward?end:foot,tip,end,opacity};
  });
  const side=task.given==="distance"&&task.side==="below"?-1:1;
  const mark=[ground(-11,0),project(x-11/scale,y,side*11/scale),project(x,y,side*11/scale)];
  return {inward,arrived,foot,h,branches,floor,mark,travel};
}
