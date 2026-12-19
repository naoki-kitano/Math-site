"use client";
import CoordinateDiagram, { type CoordinateDiagramProps as Diagram } from "./CoordinateDiagram";
import ExponentialDiagrams from "./ExponentialDiagrams";
import DerivativeDiagrams from "./DerivativeDiagrams";
import IntegralDiagrams from "./IntegralDiagrams";
const blue="#42648b";
type Pair=[number,number];
// At H draw the short sides of the right angle in the directions HP and
// along the given line. Both axes in these diagrams use the same scale.
function distanceMark(from:Pair,to:Pair,label:string,labelOffset:Pair){
 const [x,y]=to;
 const u=(from[0]-x)*.19,v=(from[1]-y)*.19;
 const a:Pair=[x+u,y+v],b:Pair=[x-v,y+u],joint:Pair=[x+u-v,y+u+v];
 return [
  {from,to,width:3,label,labelOffset},
  {from:a,to:joint,width:1.5},
  {from:joint,to:b,width:1.5}
 ];
}
const figures:Record<string,(Diagram|null)[]>={
 "coordinate-conditions":[
  {title:"直線上の点と横の範囲",pairedDescription:"",description:"$x$ を $-1$ から $2$ まで動かすと、点は太い線分上を動きます。両端も含みます。",xRange:[-2,3],yRange:[-1,7],
   curves:[{label:"$y=2x+2$、$-1\\le x\\le2$",value:x=>2*x+2,from:-1,to:2}],points:[{x:-1,y:0,label:"左端 $(-1,0)$"},{x:2,y:6,label:"右端 $(2,6)$"}]},
  {title:"固定される縦の座標",pairedDescription:"",description:"$y=1$ のまま、$x>0$ の側へ進みます。白丸の $(0,1)$ は含みません。",xRange:[-1,5],yRange:[-1,3],
   curves:[{label:"$y=1$、$x>0$（右へ続きます）",value:()=>1,from:0}],points:[{x:0,y:1,label:"$(0,1)$ は除きます。",open:true}]}
 ],
 "point-distance":[
  {title:"横・縦・斜辺を見分ける",description:"破線をたどる道のりと、実線の長さを比べます。",pairedDescription:"",xRange:[-1,5],yRange:[-1,5],
   segments:[{from:[0,0],to:[3,0],label:"横の長さ $3$",dashed:true},{from:[3,0],to:[3,4],label:"縦の長さ $4$",dashed:true},{from:[0,0],to:[3,4],label:"$AB$",width:3}],
   points:[{x:0,y:0,label:"$A(0,0)$"},{x:3,y:4,label:"$B(3,4)$"}]}
 ],
 "line-equations":[
  null,
  {title:"縦線と横線",pairedDescription:"",description:"縦線は横の座標が一定、横線は縦の座標が一定です。",xRange:[-3,3],yRange:[-3,3],
   segments:[{from:[0,-3],to:[0,3],label:"縦線 $x=0$"}],curves:[{label:"横線 $y=-1$",value:()=>-1}],points:[{x:0,y:-1,label:"両方が通る点 $P(0,-1)$"}]}
 ],
 "parallel-perpendicular":[
  {title:"傾きを保って平行にする",pairedDescription:"",description:"二つの直線は同じ方向に伸び、切片が異なります。",xRange:[-4,3],yRange:[-3,7],
   curves:[{label:"元の直線 $y=2x+5$",value:x=>2*x+5,color:blue},{label:"求めた直線 $y=2x+2$",value:x=>2*x+2}],points:[{x:-1,y:0,label:"指定点 $P(-1,0)$"}]}
 ],
 "point-line-distance":[
  {title:"距離は垂線の長さ",description:"点 $P$ から直線に下ろした垂線 $PH$ が最も短くなります。",pairedDescription:"",xRange:[-2,2],yRange:[-2,2],
   curves:[{label:"$3x+4y+1=0$",value:x=>(-3*x-1)/4}],points:[{x:-1,y:-1,label:"$P(-1,-1)$"},{x:-7/25,y:-1/25,label:"垂足 $H(-\\tfrac7{25},-\\tfrac1{25})$"}],
   segments:distanceMark([-1,-1],[-7/25,-1/25],"$PH=\\tfrac65$",[-4,53])},
  {title:"原点からの距離",description:"原点 $P$ から直線までの最短の線分が、垂線 $PH$ です。",pairedDescription:"",xRange:[-.5,1],yRange:[-.5,1],tick:.25,
   curves:[{label:"$3x+4y-2=0$",value:x=>(2-3*x)/4}],points:[{x:0,y:0,label:"$P(0,0)$"},{x:6/25,y:8/25,label:"垂足 $H(\\tfrac6{25},\\tfrac8{25})$"}],
   segments:distanceMark([0,0],[6/25,8/25],"$PH=\\tfrac25$",[70,-16])}
 ],
 "circle-completing-square":[
  {title:"括弧の符号から中心へ",description:"$(x+2)^2+(y-1)^2=2$。中心から右に $1$、上に $1$ 進むと、半径 $\\sqrt2$ の円周に届きます。",pairedDescription:"右に $1$、上に $1$。$CP^2=1^2+1^2=2$。",xRange:[-4,1],yRange:[-1,3],
   circles:[{x:-2,y:1,r:Math.SQRT2,label:""}],points:[{x:-2,y:1,label:"中心 $C(-2,1)$",labelOffset:[-18,19]},{x:-1,y:2,label:"$P(-1,2)$"}],
   segments:[{from:[-2,1],to:[-1,1],dashed:true},{from:[-1,1],to:[-1,2],dashed:true},{from:[-2,1],to:[-1,2],label:"$\\sqrt2$",labelOffset:[-16,-15]}]},
  {title:"右辺は半径の二乗",pairedDescription:"",description:"$(x+1)^2+y^2=4$ なので、半径は $2$ です。",xRange:[-4,2],yRange:[-3,3],
   circles:[{x:-1,y:0,r:2,label:""}],points:[{x:-1,y:0,label:"中心 $C(-1,0)$",labelOffset:[-18,17]}],
   segments:[{from:[-1,0],to:[-1,2],label:"$2$"}]}
 ]
};
export default function LessonDiagrams({slug,index}:{slug:string;index:number}){
 const figure=figures[slug]?.[index];
 return figure?<CoordinateDiagram {...figure} directLabels/>:<><ExponentialDiagrams slug={slug} index={index}/><DerivativeDiagrams slug={slug} index={index}/><IntegralDiagrams slug={slug} index={index}/><Math3FunctionDiagrams slug={slug} index={index}/><Math3LimitDiagrams slug={slug} index={index}/><Math3DerivativeDiagrams slug={slug} index={index}/><Math3ApplicationDiagrams slug={slug} index={index}/><Math3IntegralDiagrams slug={slug} index={index}/><Math3DefiniteDiagrams slug={slug} index={index}/><Math3IntegralApplicationDiagrams slug={slug} index={index}/></>;
}
export { figures };
import Math3FunctionDiagrams from "./Math3FunctionDiagrams";
import Math3LimitDiagrams from "./Math3LimitDiagrams";
import Math3DerivativeDiagrams from "./Math3DerivativeDiagrams";
import Math3ApplicationDiagrams from "./Math3ApplicationDiagrams";
import Math3IntegralDiagrams from "./Math3IntegralDiagrams";
import Math3DefiniteDiagrams from "./Math3DefiniteDiagrams";
import Math3IntegralApplicationDiagrams from "./Math3IntegralApplicationDiagrams";
