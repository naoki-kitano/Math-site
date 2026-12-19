// Preserve the earlier static constructions as independent geometry fixtures.
// Live examples now carry their own construction, box or polyhedron data.
import {angleBisectorTraces,verticalBisectorTraces} from "../../app/lib/compass";
import {cubeSection} from "../../app/lib/cube-section";
import type {GeoFigure,Point} from "../../app/content/matha-geometry-figures";
const cube={A:[0,0],B:[5,0],C:[7,2],D:[2,2],E:[0,5],F:[5,5],G:[7,7],H:[2,7]} as Record<string,Point>;
const boxEdges=[["A","B"],["B","C"],["C","G"],["G","H"],["H","E"],["E","A"],["E","F"],["F","G"],["B","F"]];
const hidden=[["A","D"],["D","C"],["D","H"]];
export function spaceFigure(slug:string,index:number):GeoFigure|null{
 if(slug==="ma-construction-bisectors"){
  if(index===0)return {caption:"同じ半径の二円の交点 $P,Q$ を結びます。円弧を消さずに残します。",points:{A:[-2,0],B:[2,0],P:[0,Math.sqrt(5)],Q:[0,-Math.sqrt(5)],M:[0,0]},edges:[["A","B"],["P","Q"]],labelOffsets:{P:[0,-25],Q:[0,25],M:[20,20]},circles:verticalBisectorTraces()};
  const u=Math.sqrt(3),P:Point=[3,0],Q:Point=[1.5,1.5*u],R:Point=[4.5,1.5*u];
  return {caption:"$OP=OQ$、$PR=QR$、$OR$ 共通。三辺相等から二つの角が等しくなります。",points:{O:[0,0],P,Q,R,A:[5,0],B:[2.5,2.5*u]},edges:[["O","A"],["O","B"],["O","R"]],dashed:[["P","R"],["Q","R"]],labelOffsets:{P:[-17,19],Q:[-23,9],R:[23,-16]},circles:angleBisectorTraces()};
 }
 if(slug==="ma-construction-perpendicular"){
  if(index===1)return {
   caption:"$PA=PB$ なので、$AB$ の垂直二等分線 $CD$ は $P$ を通り、元の直線と平行です。",
   points:{L:[-2.6,0],N:[2.6,0],H:[0,0],P:[0,3],A:[0,4],B:[0,2],C:[-2,3],D:[2,3]},
   edges:[["L","N"],["H","A"],["C","D"]],labels:{L:"",N:""},
   labelOffsets:{A:[0,-22],B:[0,24],C:[-23,0],D:[23,0],P:[-15,-16],H:[0,22]},
   circles:[{center:[0,3],radius:1,arcs:[[72,108],[-108,-72]]},{center:[0,4],radius:Math.sqrt(5),arcs:[[197,217],[-37,-17]]},{center:[0,2],radius:Math.sqrt(5),arcs:[[143,163],[17,37]]}],
   rightAngles:[["H","N","P"],["P","D","A"]]
  };
  return {
   caption:"$PA=PB$ なので、$AB$ の垂直二等分線は $P$ を通ります。",
   points:{A:[-2,0],B:[2,0],P:[0,3],H:[0,0],X:[0,Math.sqrt(5)],Y:[0,-Math.sqrt(5)]},
   edges:[["A","B"],["P","Y"]],dashed:[["P","A"],["P","B"]],labels:{X:"",Y:""},
   rightAngles:[["H","B","P"]],labelOffsets:{H:[-17,-16],A:[-23,-12],B:[23,-12]},
   circles:[{center:[0,3],radius:Math.sqrt(13),arcs:[[-136,-111],[-69,-44]]},...verticalBisectorTraces()]
  };
 }
 if(slug==="ma-construction-division"){
  if(index===1)return {caption:"$DP\\parallel CB$ より $AP:AB=AD:AC=2:5$。残りの $PB$ は $5-2=3$ 区間分なので、$AP:PB=2:3$ です。",points:{A:[0,0],B:[8,0],C:[5,5],D:[2,2],P:[3.2,0],T_1:[1,1],T_3:[3,3],T_4:[4,4]},labels:{T_1:"",T_3:"",T_4:""},edges:[["A","B"],["A","C"],["C","B"]],dashed:[["D","P"]]};
  const n=2,points:Record<string,Point>={A:[0,0],B:[8,0]},es=[["A","B"]],ds:string[][]=[];
  for(let i=1;i<=n;i++){points["P_"+i]=[i,i];if(i<n){points["Q_"+i]=[8*i/n,0];ds.push(["P_"+i,"Q_"+i]);}}
  es.push(["A","P_"+n],["P_"+n,"B"]);
  return {caption:"補助半直線を同じ間隔で区切り、最後の点と $B$ を結びます。途中の点から平行線を作ります。",points,labelOffsets:{P_1:[-25,-16],P_2:[-16,-21]},edges:es,dashed:ds};
 }
 if(slug==="ma-construction-tangents"){
  if(index===0)return {caption:"$T$ で半径 $OT$ に垂線を作図します。直線上の等距離二点から円弧を描きます。",points:{O:[0,0],T:[3,0],A:[2,0],B:[4,0],P:[3,Math.sqrt(3)],Q:[3,-Math.sqrt(3)]},edges:[["O","B"],["P","Q"]],labelOffsets:{A:[0,-18],B:[0,-18],T:[13,20]},rightAngles:[["T","B","P"]],circles:[{center:[0,0],radius:3},{center:[3,0],radius:1,arcs:[[-20,20],[160,200]]},{center:[2,0],radius:2,arcs:[[47,73],[-73,-47]]},{center:[4,0],radius:2,arcs:[[107,133],[-133,-107]]}]};
  return {caption:"$OP$ の中点 $M$ を中心に、直径 $OP$ の円を描きます。二つの交点で半径と接線が直角になります。",points:{O:[0,0],P:[5,0],M:[2.5,0],T:[1.8,2.4],U:[1.8,-2.4]},edges:[["O","P"],["P","T"],["P","U"]],dashed:[["O","T"],["O","U"]],circles:[{center:[0,0],radius:3},{center:[2.5,0],radius:2.5}]};
 }
 if(slug==="ma-solid-sections"){
  const cube=cubeSection(index!==0);
  return {
   points:cube.points,edges:[...cube.visible,...cube.edges],dashed:cube.hidden,labelOffsets:cube.offsets,
   caption:index===0?"$A$ 側から見た図です。切り口の各辺は、同じ面にある中点を結んだ線分です。":"同じ高さにある四つの中点を、側面ごとに結びます。"
  };
 }
 if(["ma-space-lines","ma-space-lines-planes","ma-space-angle-distance"].includes(slug)){
  const points={...cube},es=boxEdges.map(e=>[...e]),ds=hidden.map(e=>[...e]);
  const caption="破線は奥の辺・補助線です。図の角度は実際とは限りません。";
  if(slug==="ma-space-lines"&&index===1){ds.push(["A","C"],["F","H"]);}
  if(slug==="ma-space-angle-distance"){
   if(index===0){es.push(["E","B"]);}
   else {es.push(["A","G"]);ds.push(["A","C"]);}
  }
  return {points,edges:es,dashed:ds,caption,measures:slug==="ma-space-angle-distance"&&index===0?[["A","B","3",0,15],["A","E","4",-15,0]]:undefined};
 }
 if(slug==="ma-polyhedron-counts"){
  if(index===0||index===2)return {caption:index===2?"頂点6個・面5枚という条件を満たす立体の一例です。オイラーの関係式を使って辺の本数を求めます。":"三角柱は三角形の底面が二つと、側面が三つです。奥の辺も含めて数えます。",points:{A:[0,0],B:[4,0],C:[2,2],D:[0,4],E:[4,4],F:[2,6]},edges:[["A","B"],["A","D"],["B","E"],["D","E"],["E","F"],["F","D"]],dashed:[["A","C"],["B","C"],["C","F"]]};
  return {caption:"三角錐は底面の三辺と、頂点へつながる三辺を分けて数えます。",points:{A:[0,0],B:[4,0],C:[2,2],P:[2,5]},edges:[["A","B"],["A","P"],["B","P"],["C","P"]],dashed:[["A","C"],["B","C"]]};
 }
 return null;
}
