// A nonconstant affine function takes each endpoint height exactly once.
// Keep source order here, including for a decreasing graph.
export type AffineRange={
  a:number;b:number;left:number;right:number;open?:"left"|"right";
};
export const firstRange:AffineRange={a:-1,b:2,left:0,right:3,open:"right"};
export function endpoints({a,b,left,right,open}:AffineRange){
  if(!a||right<=left)throw Error("Expected a nonconstant line and ordered endpoints");
  return [
    {x:left,y:a*left+b,open:open==="left"},
    {x:right,y:a*right+b,open:open==="right"},
  ] as const;
}
export function rangeFrame(task:AffineRange){
  const [p,q]=endpoints(task);
  const minX=Math.min(0,p.x),maxX=Math.max(0,q.x);
  const minY=Math.min(0,p.y,q.y),maxY=Math.max(0,p.y,q.y);
  const x=(u:number)=>52+212*(u-minX)/(maxX-minX);
  const y=(v:number)=>174-134*(v-minY)/(maxY-minY);
  const position=(time:number)=>{
    const u=p.x+(q.x-p.x)*time;
    return {x:x(u),y:y(task.a*u+task.b)};
  };
  return {x,y,origin:{x:x(0),y:y(0)},p,q,position};
}
