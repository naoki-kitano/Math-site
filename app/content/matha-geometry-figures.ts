import type {CompassCircle} from "../lib/compass";
export type Point=[number,number];
type Measure = [from: string, to: string, tex: string, offsetX: number, offsetY: number];
export type GeoFigure={caption:string;points:Record<string,Point>;edges:string[][];dashed?:string[][];circles?:CompassCircle[];labels?:Record<string,string>;labelOffsets?:Record<string,Point>;rightAngles?:string[][];angleMarks?:[a:string,vertex:string,b:string,radius:number][];arrows?:string[][];measures?:Measure[]};
const mix=(a:Point,b:Point,t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const tri=(ab:number,ac:number,bc:number)=>{const x=(ab*ab-ac*ac+bc*bc)/(2*bc);return {A:[x,Math.sqrt(ab*ab-x*x)] as Point,B:[0,0] as Point,C:[bc,0] as Point};};
const edges=[["A","B"],["B","C"],["C","A"]];
const circlePoint=(deg:number):Point=>[4*Math.cos(deg*Math.PI/180),4*Math.sin(deg*Math.PI/180)];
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
 if(slug==="ma-incenter-circumcenter"){
  if(index===0)return {caption:"内心 $I$ から各辺への距離は、垂線の長さで測ります。",points:{A:[0,3],B:[0,0],C:[4,0],I:[1,1],J:[1,0],K:[0,1],L:[1.6,1.8]},labelOffsets:{I:[20,0],J:[0,22],K:[-22,0],L:[20,-10],B:[-12,16],C:[12,16]},edges,dashed:[["I","J"],["I","K"],["I","L"]],circles:[{center:[1,1],radius:1}]};
  if(index===1){const pt=(a:number)=>circlePoint(a).map(v=>v/2) as Point;return {caption:"外心 $O$ から三つの頂点へ線分を引きます。$OA=2$ です。",points:{A:pt(80),B:pt(200),C:pt(330),O:[0,0]},edges,dashed:[["O","A"],["O","B"],["O","C"]],circles:[{center:[0,0],radius:2}]};}
  return {caption:"斜辺が $3$ の直角三角形。外心は斜辺の中点で、半径は $\\frac32$ です。",points:{A:[0,1.8],B:[0,0],C:[2.4,0],O:[1.2,.9]},edges,circles:[{center:[1.2,.9],radius:1.5}],rightAngles:[["B","A","C"]]};
 }
 if(slug==="ma-parallel-ratios"||slug==="ma-area-ratios"){
  if(index>0)return null;
  const pts={A:[2,6] as Point,B:[0,0] as Point,C:[10,0] as Point};
  if(slug==="ma-area-ratios")return {caption:"二つの三角形は、同じ頂点から同じ直線への高さを使います。",points:{...pts,D:[4,0],H:[2,0]},edges:[...edges,["A","D"]],dashed:[["A","H"]]};
  // AB is five units, AC ten units, as in the first example.
  const base=tri(5,10,8),D=mix(base.A,base.B,0.4),E=mix(base.A,base.C,0.4);
  return {caption:"$AD:DB=2:3$。平行な $DE$ と $BC$ から、二つの三角形を対応させます。",points:{...base,D,E},labelOffsets:{D:[-18,-9],E:[17,-13]},measures:[["A","D","2",-15,2],["D","B","3",-15,0],["A","C","AC=10",44,-5]],edges:[...edges,["D","E"]]};
 }
 if(slug==="ma-triangle-sides-angles"&&index===1)return {caption:"最長辺 $CA$ の向かいは、頂点 $B$ の角です。",points:tri(3,5,4),measures:[["A","B","3",-16,0],["B","C","4",0,17],["C","A","5",14,-10]],edges};
 if(slug==="ma-angle-bisector"){
  const pts=tri(6,9,10);
  if(index===0)return {caption:"内側は $BD+DC=BC$。二つの三角形の面積比を比べます。",points:{...pts,D:[4,0]},measures:[["A","B","6",-15,-2],["A","C","9",14,-9],["B","C","BC=10",32,32]],edges:[...edges,["A","D"]]};
  if(index===1)return {caption:"外側は $CE-BE=BC$。$E$ は $B$ 側の延長上にあります。",points:{...pts,E:[-20,0]},measures:[["A","B","6",-12,0],["A","C","9",13,-9],["B","C","10",0,16]],labelOffsets:{A:[0,-22],B:[0,22],C:[12,18],E:[-12,18]},edges:[...edges,["A","E"],["E","B"]]};
 }
 if(slug==="ma-centroid"&&index===0){
  const A:Point=[0,3],B:Point=[-2,0],C:Point=[2,0],D:Point=[0,0],E=mix(A,C,.5),G:Point=[0,1];
  return {caption:"$D,E$ は中点。頂点側の部分が長く、$AG:GD=2:1$ です。",points:{A,B,C,D,E,G},edges:[...edges,["A","D"],["B","E"]],dashed:[["D","E"]]};
 }
 if(slug==="ma-ceva"||slug==="ma-geometry-converses"){
  if(index>0)return null;
  const A:Point=[2,6],B:Point=[0,0],C:Point=[10,0];
  const converse=slug==="ma-geometry-converses";
  const D=mix(B,C,converse?1/3:2/5),E=mix(C,A,converse?1/4:3/7),F=mix(A,B,converse?6/7:2/3);
  return {caption:"$D,E,F$ は三辺の内部。比を $BD:DC,CE:EA,AF:FB$ の順に読みます。",points:{A,B,C,D,E,F},labelOffsets:converse?{B:[-20,16],F:[-20,-15]}:undefined,edges:[...edges,["A","D"],["B","E"],["C","F"]]};
 }
 if(slug==="ma-menelaus"&&index===1){
  return {caption:"$A,B,F$ の順に並ぶので、$AF$ は $BF$ を含みます。",points:{A:[0,0],B:[6,0],F:[8,0],C:[2,4]},labelOffsets:{A:[-8,20],B:[-2,20],F:[4,20]},edges,dashed:[["B","F"]]};
 }
 if(slug==="ma-menelaus"&&index===0){
  const A:Point=[0,6],B:Point=[0,0],C:Point=[9,0],D=mix(B,C,1/3),E=mix(C,A,1/4),F:Point=[0,-1.2],G:Point=[9,2.4];
  return {caption:"$D,E,F$ は一直線。$CG\\parallel AB$ を引くと、二組の相似が見つかります。",points:{A,B,C,D,E,F,G},labelOffsets:{B:[-22,-10],F:[-22,18],E:[-2,-24],G:[18,-4],D:[8,23]},edges:[...edges,["B","F"],["F","G"]],dashed:[["C","G"]]};
 }
 if(slug==="ma-inscribed-angle"&&index===0){
  const A=circlePoint(20),B=circlePoint(70),C=circlePoint(220),O:Point=[0,0];
  return {caption:"中心角の頂点は $O$、円周角の頂点は $C$ です。",points:{A,B,C,O},angleMarks:[["A","O","B",17]],measures:[["O","O","50^\\circ",31,-32]],labelOffsets:{O:[-18,15]},edges:[["C","A"],["C","B"],["O","A"],["O","B"]],circles:[{center:O,radius:4}]};
 }
 if(slug==="ma-cyclic-quadrilateral"&&index===0){
  const A=circlePoint(170),B=circlePoint(40),C=circlePoint(0),D=circlePoint(-60);
  return {caption:"対角 $A,C$ が見込む二つの弧で一周になります。",points:{A,B,C,D},measures:[["A","A","50^\\circ",30,7]],edges:[["A","B"],["B","C"],["C","D"],["D","A"]],circles:[{center:[0,0],radius:4}]};
 }
 if(slug==="ma-circle-tangent"){
  const O:Point=[0,0],P:Point=[5,0],T:Point=[1.8,2.4],U:Point=[1.8,-2.4];
  if(index===0)return {caption:"$OT=3,OP=5$。接点 $T$ で半径と接線が直角になります。",points:{O,P,T},measures:[["O","T","3",-12,-2],["O","P","5",0,15]],edges:[["O","P"],["O","T"],["P","T"]],circles:[{center:O,radius:3}],rightAngles:[["T","O","P"]]};
  const shrink=(a:Point)=>a.map(v=>v*.75) as Point;
  return {caption:"$OP$ を共通の斜辺とする二つの直角三角形を比べます。",points:{O,P:shrink(P),T:shrink(T),U:shrink(U)},measures:[["P","T","3",12,-10]],edges:[["O","P"],["O","T"],["P","T"],["O","U"],["P","U"]],circles:[{center:O,radius:2.25}],rightAngles:[["T","O","P"],["U","O","P"]]};
 }
 if(slug==="ma-tangent-chord"){
  const A:Point=[4,0],B=circlePoint(100),C=circlePoint(230),T:Point=[4,5],S:Point=[4,-5];
  return {caption:index===0?"直線 $AB$ を境に、$T$ と $C$ は反対側にあります。":"$\\angle TAB$ と $\\angle SAB$ の和は $180^\\circ$ です。",points:index===0?{A,B,C,T}:{A,B,C,T,S},angleMarks:[["T","A","B",18]],measures:[["A","A","50^\\circ",-18,-66]],edges:[["T",index===0?"A":"S"],["A","B"],["A","C"],["B","C"]],circles:[{center:[0,0],radius:4}]};
 }
 if(slug==="ma-power-of-point"){
  if(index===0){
   // Circle x²+y²-4x-y-12=0: intersections on axes (-2,0),(6,0),(0,-3),(0,4).
   return {caption:"交点 $P$ から、横の弦と縦の弦の両端までを測ります。",points:{P:[0,0],A:[-2,0],B:[6,0],C:[0,-3],D:[0,4]},labelOffsets:{P:[-13,-14]},measures:[["P","A","2",0,15],["P","B","6",0,15],["P","C","3",14,0]],edges:[["A","B"],["C","D"]],circles:[{center:[2,.5],radius:Math.sqrt(16.25)}]};
  }
  if(index===1)return {caption:"遠い交点 $B$ までの長さ $PB$ には、円の外側の $PA$ も含みます。",points:{P:[0,0],A:[3,0],B:[8,0],C:[0,2],D:[0,12]},labelOffsets:{P:[-19,13],C:[-18,1],A:[0,22],B:[13,17],D:[-15,-24]},measures:[["P","A","3",-3,17],["A","B","5",0,-14],["P","C","2",-38,0]],edges:[["P","B"],["P","D"]],circles:[{center:[5.5,7],radius:Math.sqrt(55.25)}]};
  // Circle through x=3,8; tangent from origin has length sqrt24.
  const O:Point=[5.5,0],P:Point=[0,0],A:Point=[3,0],B:Point=[8,0],tx=24/5.5,T:Point=[tx,Math.sqrt(24-tx*tx)];
  return {caption:"$PA=3,AB=5$ から $PB=8$ を作ります。接線なら $PT^2=3\\times8$ です。",points:{O,P,A,B,T},labelOffsets:{O:[0,18],P:[-14,17],A:[0,19],B:[14,17],T:[0,-21]},measures:[["P","A","3",1,15],["A","B","5",15,-15]],edges:[["P","B"],["P","T"]],dashed:[["O","T"]],circles:[{center:O,radius:2.5}]};
 }
 if(slug==="ma-two-circles"&&index===0)return {caption:"半径 $5,2$、中心間距離 $7$。二円は外側で一つの接点を共有します。",points:{O:[0,0],P:[7,0],T:[5,0]},labelOffsets:{O:[0,17],P:[0,17],T:[0,-18]},measures:[["O","T","5",0,-12],["T","P","2",0,-12]],edges:[["O","P"]],circles:[{center:[0,0],radius:5},{center:[7,0],radius:2}]};
 if(slug==="ma-common-tangents"){
  const inner=index===1,{O,P,T,U,r,s,d}=commonTangentPair(inner);
  const labelOffsets:Record<string,Point>={O:[-18,14],P:inner?[32,-14]:[32,14],T:inner?[-7,-31]:[-10,-20],U:inner?[0,25]:[15,-20]};
  return {caption:inner?"中心は接線の反対側。垂直方向の長さは半径の和です。":"中心は接線の同じ側。垂直方向の長さは半径の差です。",points:{O,P,T,U},measures:[["O","T",String(r),-14,-5],["P","U",String(s),inner?22:6,inner?-7:14],["O","P",String(d),-13,14]],labelOffsets,edges:[["O","P"],["O","T"],["P","U"],["T","U"]],circles:[{center:O,radius:r},{center:P,radius:s}],rightAngles:[["T","O","U"],["U","P","T"]]};
 }
 return null;
}
