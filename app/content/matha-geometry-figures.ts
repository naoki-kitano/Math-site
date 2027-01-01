import type {CompassCircle} from "../lib/compass";
export type Point=[number,number];
type Measure = [from: string, to: string, tex: string, offsetX: number, offsetY: number];
export type GeoFigure={caption:string;points:Record<string,Point>;edges:string[][];dashed?:string[][];circles?:CompassCircle[];labels?:Record<string,string>;labelOffsets?:Record<string,Point>;rightAngles?:string[][];angleMarks?:[a:string,vertex:string,b:string,radius:number][];arrows?:string[][];measures?:Measure[]};
// Keep the circles fixed. Only the side of the common tangent changes.
export function commonTangentPair(inner:boolean,r=3,s=1,d=5) {
 const leg=inner?r+s:r-s;
 const O:Point=[0,0],P:Point=[d,0];
 const ux=leg/d,uy=Math.sqrt(1-ux**2);
 const T:Point=[r*ux,r*uy],U:Point=[d+(inner?-1:1)*s*ux,(inner?-1:1)*s*uy];
 const H:Point=[leg*ux,leg*uy];
 return {O,P,T,U,H,r,s,d};
}
