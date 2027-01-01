"use client";
import CoordinateDiagram, {type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const blue="#42648b";
export const integralFigures:Record<string,Record<number,Diagram>>={
 "antiderivatives":{
  0:{title:"通る点と傾き",pairedDescription:"",description:"二つの曲線は $(0,3)$ で交わります。そこで $x^2+3$ の接線は水平ですが、$F$ の接線は右下がりです。",xRange:[-3,3],yRange:[-1,6],
   curves:[{label:"$y=x^2+3$",value:x=>x*x+3,color:blue},{label:"$y=x^2-x+3$",value:x=>x*x-x+3,color:"#936114"}],
   segments:[{from:[-1.15,3],to:[1.15,3],dashed:true,color:blue},{from:[-1.15,4.15],to:[1.15,1.85],dashed:true,color:"#936114"}],points:[{x:0,y:3,label:"$(0,3)$"}]},
  1:{title:"積分定数はどこに現れるか",pairedDescription:"",description:"$y=3x+C$ の切片が $C$ です。上下にずらしても傾きは $3$ のままです。",xRange:[-3,3],yRange:[-4,4],
   curves:[{label:"$y=3x-1$",value:x=>3*x-1,color:blue},{label:"$y=3x$",value:x=>3*x},{label:"$y=3x+1$",value:x=>3*x+1,color:"#936114"}]}
 }
};
export default function IntegralDiagrams({slug,index}:{slug:string;index:number}){
 const figure=integralFigures[slug]?.[index];return figure?<CoordinateDiagram {...figure}/>:null;
}
