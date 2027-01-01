import type {Pair} from "./point-gap";
import type {Stroke} from "./diagram-labels";

// Fit both axes and the givens with one scale. Leave the two arrowheads
// and their labels outside the part used to clip the graphs.
export function frameFor(points:Pair[],maxScale=42){
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x0=Math.min(...xs,0),x1=Math.max(...xs,0),y0=Math.min(...ys,0),y1=Math.max(...ys,0);
  const s=Math.min(maxScale,252/(x1-x0||1),149/(y1-y0||1));
  const ox=160-(x0+x1)*s/2,oy=125+(y0+y1)*s/2;
  const project=([x,y]:Pair):Pair=>[ox+s*x,oy-s*y];
  const axes:Stroke[]=[[[9,oy],[310,oy]],[[ox,227],[ox,28]]];
  const clip=([x,y]:Pair,[dx,dy]:Pair):[Pair,Pair]=>{
    if(!(dx||dy))throw Error("Cannot draw a line from a zero vector");
    const [px,py]=project([x,y]);
    const edge=(u:number,v:number):Pair=>{
      const t=Math.min(u?((u>0?296:17)-px)/u:Infinity,v?((v>0?219:37)-py)/v:Infinity);
      if(t<0)throw Error("The anchor of a clipped line must be in the frame");
      return [px+t*u,py+t*v];
    };
    return [edge(-dx,dy),edge(dx,-dy)];
  };
  return {ox,oy,s,project,axes,clip};
}
export type Frame=ReturnType<typeof frameFor>;
export function around([x,y]:Pair,r:number):Pair[]{
  return [[x-r,y-r],[x+r,y+r]];
}
