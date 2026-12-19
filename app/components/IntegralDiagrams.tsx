"use client";
import CoordinateDiagram, {type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const blue="#42648b";
export const integralFigures:Record<string,Record<number,Diagram>>={
 "antiderivatives":{
  0:{title:"通る点と傾き",pairedDescription:"",description:"二つの曲線は $(0,3)$ で交わります。そこで $x^2+3$ の接線は水平ですが、$F$ の接線は右下がりです。",xRange:[-3,3],yRange:[-1,6],
   curves:[{label:"$y=x^2+3$",value:x=>x*x+3,color:blue},{label:"$y=x^2-x+3$",value:x=>x*x-x+3,color:"#936114"}],
   segments:[{from:[-1.15,3],to:[1.15,3],dashed:true,color:blue},{from:[-1.15,4.15],to:[1.15,1.85],dashed:true,color:"#936114"}],points:[{x:0,y:3,label:"$(0,3)$"}]},
  1:{title:"傾きが $3$ の直線",pairedDescription:"",description:"すべての原始関数を表すには、縦の位置を決める定数が必要です。ここでは三本の例を描いています。",xRange:[-3,3],yRange:[-4,4],
   curves:[{label:"$y=3x-1$",value:x=>3*x-1,color:blue},{label:"$y=3x$",value:x=>3*x},{label:"$y=3x+1$",value:x=>3*x+1,color:"#936114"}]}
 },
 "definite-integrals":{
  0:{title:"軸より上の部分を足し合わせる",description:"この区間では高さが非負なので、定積分は三角形の面積と一致します。",xRange:[-.5,2.5],yRange:[-.5,4.5],
   curves:[{label:"$y=2x$",value:x=>2*x}],areas:[{from:0,to:2,upper:x=>2*x,lower:()=>0,label:"$\\int_0^2 2x\\,dx=4$"}],segments:[{from:[2,0],to:[2,4],label:"右端 $x=2$"}],points:[{x:0,y:0,label:"$(0,0)$"},{x:2,y:4,label:"$(2,4)$"}]},
 },
};
export default function IntegralDiagrams({slug,index}:{slug:string;index:number}){
 const figure=integralFigures[slug]?.[index];return figure?<CoordinateDiagram {...figure}/>:null;
}
