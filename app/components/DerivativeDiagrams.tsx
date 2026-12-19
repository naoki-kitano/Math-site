"use client";
import CoordinateDiagram, {type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const blue="#42648b";
const checkCubic=(x:number)=>x**3+3*x**2-1;
export const derivativeFigures:Record<string,Record<number,Diagram>>={
 "tangent-line":{
  0:{title:"高さは正で、傾きは負",pairedDescription:"",description:"横の位置が $-2$ なら、横の変化は $x+2$ です。点 $(-2,5)$ を通り、傾きは $-4$ です。",xRange:[-4,3],yRange:[-2,7],
   curves:[{label:"$y=x^2+1$",value:x=>x*x+1,color:"#176c82"},{label:"接線 $y=-4x-3$",value:x=>-4*x-3,color:"#936114"}],points:[{x:-2,y:5,label:"接点 $(-2,5)$"}]},
  1:{title:"水平な接線",pairedDescription:"",description:"傾きが $0$ なので、接点の高さ $2$ がそのまま直線の高さになります。",xRange:[-2,4],yRange:[-1,7],
   curves:[{label:"$y=x^2-2x+3$",value:x=>(x-1)**2+2,color:"#176c82"},{label:"接線 $y=2$",value:()=>2,color:"#936114"}],points:[{x:1,y:2,label:"接点 $(1,2)$"}]}
 },
 "chapter-six-check":{
  0:{title:"接点で高さと傾きが一致する",pairedDescription:"接線が曲線を横切る場合も、接点での傾きは同じです。",description:"接線が曲線を横切る場合も、接点での傾きは同じです。",xRange:[-3.4,1.4],yRange:[-2,4],
   curves:[{label:"$y=x^3+3x^2-1$",value:checkCubic},{label:"接線 $y=-3x-2$",value:x=>-3*x-2,color:blue}],
   points:[{x:-1,y:1,label:"接点 $(-1,1)$"}]}
 }
};
export default function DerivativeDiagrams({slug,index}:{slug:string;index:number}){
 const figure=derivativeFigures[slug]?.[index];return figure?<CoordinateDiagram {...figure}/>:null;
}
