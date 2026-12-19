import Math1DataPlot,{type DataFigure} from "./Math1DataPlot";
import {coinSimulation} from "../content/math1-data-inference";
export const mathOneDataFigures:Record<string,(DataFigure|undefined)[]>={
 "m1-hypothesis-thinking":[{title:"公平な硬貨の計算機実験",description:"",ariaLabel:"独立に硬貨を10回投げる試行を1万回繰り返した分布。",kind:"bars",xLabel:"10回中の表の回数",yLabel:"試行数（全1万回）",xRange:[-0.6,10.6],yMax:3000,xTicks:[0,2,4,6,8,10],yTicks:[0,1000,2000,3000],bars:coinSimulation.counts.map((c,k)=>({lo:k-0.4,hi:k+0.4,value:c,highlight:k>=9}))}],
};
export default function MathOneDataDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}){
 const full=complete??step===undefined;
 const f=mathOneDataFigures[slug]?.[index];if(!f)return null;
 if(slug==='m1-hypothesis-thinking')return <Math1DataPlot figure={{...f,bars:f.bars?.map(b=>({...b,highlight:full||(step??0)>=1?b.highlight:false}))}}/>;
 return <Math1DataPlot figure={f}/>;
}
