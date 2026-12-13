export type Vector3=[number,number,number];
export type VolumePiece={
  key:string;
  size:Vector3;
  center:Vector3;
  turn?:"x"|"y";
  angle:number;
  group:number;
  opacity:number;
};
export type Cut="expand"|"factor";
export type XY=[number,number];
const clamp=(t:number)=>Math.max(0,Math.min(1,t));
const mix=(a:number,b:number,u:number)=>a+(b-a)*u;
const depthX=.43,depthY=.34;
export const sumColumns=[45,135,225,315];
export const baseColumns=[105,225,310];
const center=([x,y,z]:Vector3,[w,d,h]:Vector3):Vector3=>[x+w/2,y+d/2,z+h/2];

export function rotatePiece([x,y,z]:Vector3,{turn,angle}:VolumePiece):Vector3{
  const c=Math.cos(angle),s=Math.sin(angle);
  if(turn==="y")return [c*x-s*z,y,s*x+c*z];
  if(turn==="x")return [x,c*y-s*z,s*y+c*z];
  return [x,y,z];
}

// Bits of the vertex index select the far end of the x, y and z edges.
export function corners(piece:VolumePiece):Vector3[]{
  return Array.from({length:8},(_,i)=>{
    const local=piece.size.map((v,j)=>v*((i>>j&1)-.5)) as Vector3;
    return rotatePiece(local,piece).map((v,j)=>v+piece.center[j]) as Vector3;
  });
}

const sides=[
  [[-1,0,0],[0,2,6,4]],[[1,0,0],[1,3,7,5]],
  [[0,-1,0],[0,1,5,4]],[[0,1,0],[2,3,7,6]],
  [[0,0,-1],[0,1,3,2]],[[0,0,1],[4,5,7,6]],
] as [Vector3,number[]][];

export function visibleSides(piece:VolumePiece){
  return sides.flatMap(([normal,ids])=>{
    const [x,y,z]=rotatePiece(normal,piece);
    // Direction toward the viewer in the oblique projection used below.
    if(x*depthX-y+z*depthY<1e-8)return [];
    const shade=z>.707?"top":x>.707?"side":"front";
    return [{ids,shade} as const];
  });
}

export function cubeVolumes(kind:Cut,t:number){
  const expand=kind==="expand";
  const separate=clamp(t-(expand?0:1));
  const endScale=expand?20:23;
  const scale=mix(44,endScale,separate);
  // Interpolate the actual centres between their initial and final
  // 3-D positions. Compensate for zoom only in the playback timing.
  const travel=separate*endScale/scale;
  const lift=expand?3*travel:0;
  const axis=expand?1:-1;
  const mid=expand?180:mix(147,180,separate);
  const project=([x,y,z]:Vector3):XY=>[
    mid+scale*axis*(x-1.5+depthX*(y-1.5)),
    107-scale*(z-lift-1.5+depthY*(y-1.5)),
  ];
  const xAt=(u:number,y:number)=>1.5+axis*(u-180)/endScale-depthX*(y-1.5);
  const zAt=(v:number,y:number)=>1.5-(v-107)/endScale-depthY*(y-1.5);
  const pieces:VolumePiece[]=[];
  if(expand){
    // a=2, b=1. Index 1 chooses a short edge in that direction.
    // Keep the back layer behind the front layer, with no change of size.
    for(const y of [1,0])for(const z of [0,1])for(const x of [0,1]){
      const group=x+y+z;
      const size:Vector3=[2-x,2-y,2-z];
      const c=center([2*x,2*y,2*z],size);
      // Within a column put the top piece above the lower one.
      // Screen y decreases as the physical height increases.
      const rank=group===1?y+2*z:group===2?z*(2-x):1;
      const v=164-rank*65;
      c[0]=mix(c[0],xAt(sumColumns[group],c[1]),travel);
      c[2]=mix(c[2],zAt(v,c[1]),travel)+lift;
      pieces.push({key:`${x}${y}${z}`,size,center:c,group,angle:0,opacity:1});
    }
  }else{
    // a=3, b=1. Remove the front corner, separate horizontally, then
    // rotate about the centres. The turning boxes keep their lowest edge on the floor.
    const rotation=clamp(t-2);
    const angle=rotation*Math.PI/2;
    const add=(group:number,key:string,origin:Vector3,size:Vector3,turn?:VolumePiece["turn"])=>{
      const c=center(origin,size);
      if(group===2)c[1]=mix(c[1],.5,rotation);
      c[0]=mix(c[0],xAt(baseColumns[group],c[1]),travel);
      if(rotation>0){
        c[2]=turn?(size[2]*Math.cos(angle)+size[turn==="x"?1:0]*Math.sin(angle))/2:mix(c[2],1,rotation);
      }
      pieces.push({key,group,size,center:c,turn,angle:turn?angle:0,opacity:1});
    };
    add(2,"small",[0,1,0],[1,2,1],"x");
    if(separate<1)pieces.push({
      key:"removed",group:3,size:[1,1,1],
      center:[.5-1.94*clamp(t),.5,.5],angle:0,opacity:1-separate,
    });
    add(1,"strip",[0,0,1],[1,3,2]);
    add(0,"slab",[1,0,0],[2,3,3],"y");
  }
  return {pieces,scale,project};
}
