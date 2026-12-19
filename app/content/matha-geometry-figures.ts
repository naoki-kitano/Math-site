import type {CompassCircle} from "../lib/compass";
export type Point=[number,number];
type Measure = [from: string, to: string, tex: string, offsetX: number, offsetY: number];
export type GeoFigure={caption:string;points:Record<string,Point>;edges:string[][];dashed?:string[][];circles?:CompassCircle[];labels?:Record<string,string>;labelOffsets?:Record<string,Point>;rightAngles?:string[][];angleMarks?:[a:string,vertex:string,b:string,radius:number][];arrows?:string[][];measures?:Measure[]};
// Keep the circles fixed. Only the side of the common tangent changes.
export function commonTangentPair(inner:boolean) {
 const r=3,s=1,d=5,leg=inner?r+s:r-s;
 const O:Point=[0,0],P:Point=[d,0];
 const ux=leg/d,uy=Math.sqrt(1-ux**2);
 const T:Point=[r*ux,r*uy],U:Point=[d+(inner?-1:1)*s*ux,(inner?-1:1)*s*uy];
 const H:Point=[leg*ux,leg*uy];
 return {O,P,T,U,H,r,s,d};
}
export function geometryFigure(slug:string,index:number):GeoFigure|null{
 if(slug==="ma-two-circles"&&index===0)return {caption:"半径 $5,2$、中心間距離 $7$。二円は外側で一つの接点を共有します。",points:{O:[0,0],P:[7,0],T:[5,0]},labelOffsets:{O:[0,17],P:[0,17],T:[0,-18]},measures:[["O","T","5",0,-12],["T","P","2",0,-12]],edges:[["O","P"]],circles:[{center:[0,0],radius:5},{center:[7,0],radius:2}]};
 if(slug==="ma-common-tangents"){
  const inner=index===1,{O,P,T,U,r,s,d}=commonTangentPair(inner);
  const labelOffsets:Record<string,Point>={O:[-18,14],P:inner?[32,-14]:[32,14],T:inner?[-7,-31]:[-10,-20],U:inner?[0,25]:[15,-20]};
  return {caption:inner?"中心は接線の反対側。垂直方向の長さは半径の和です。":"中心は接線の同じ側。垂直方向の長さは半径の差です。",points:{O,P,T,U},measures:[["O","T",String(r),-14,-5],["P","U",String(s),inner?22:6,inner?-7:14],["O","P",String(d),-13,14]],labelOffsets,edges:[["O","P"],["O","T"],["P","U"],["T","U"]],circles:[{center:O,radius:r},{center:P,radius:s}],rightAngles:[["T","O","U"],["U","P","T"]]};
 }
 return null;
}
