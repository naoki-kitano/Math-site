import {Formula} from "./MathText";
import Math1DataPlot,{type DataFigure} from "./Math1DataPlot";
import Math1DataDiagram from "./Math1DataDiagram";
import {histogramData,boxData} from "../content/math1-data-distributions";
import {quartiles,m} from "../content/math1-data-authoring";
import {pairedRecords} from "../lib/paired-records";
import {scatterData} from "../content/math1-data-relationships";
import {coinSimulation} from "../content/math1-data-inference";
export const mathOneDataFigures:Record<string,(DataFigure|undefined)[]>={
 "m1-histogram":[{title:"5分以上10分未満の3人",description:"",ariaLabel:"5分以上10分未満の柱の高さは3人。5分、5分、8分の記録に対応します。",kind:"bars",xLabel:"所要時間（分）",yLabel:"度数（人）",xRange:[0,25],yMax:4,xTicks:[0,5,10,15,20,25],yTicks:[0,1,2,3,4],bars:histogramData.counts.map((c,i)=>({lo:histogramData.edges[i],hi:histogramData.edges[i+1],value:c,highlight:i===1}))}],
 "m1-boxplot":[{title:"五つの値を数直線上に置く",description:m`箱の幅は $8-2=6$、全体の範囲は $9-1=8$ です。`,kind:"box",xLabel:"データの値",yLabel:"",xRange:[0,10],yMax:1,xTicks:[0,1,2,3,4,5,6,7,8,9,10],yTicks:[],five:quartiles(boxData)}],
 "m1-scatterplot":[{title:"五組の記録を一つずつ点にする",description:"",ariaLabel:"同じ対象の二つの値を一組にした五つの点。(1,2)、(2,1)、(3,3)、(4,3)、(5,5)。",kind:"points",xLabel:m`変量 $x$`,yLabel:m`変量 $y$`,xRange:[0,6],yMax:6,xTicks:[0,1,2,3,4,5,6],yTicks:[0,1,2,3,4,5,6],points:scatterData}],
 "m1-correlation-coefficient":[{title:"平均からのずれを掛ける",description:m`$(1,1)$ では負どうしの積で $1$。破線上の二点は積が $0$ です。`,kind:"points",xLabel:m`変量 $x$`,yLabel:m`変量 $y$`,xRange:[0,4],yMax:4,xTicks:[0,1,2,3,4],yTicks:[0,1,2,3,4],points:pairedRecords},undefined,undefined,{title:"相関係数が0でも、曲線的な関係はある",description:m`$(-1,1),(0,0),(1,1)$ は全て $y=x^2$ 上にあります。$r=0$ は、あらゆる関係がないことを意味しません。`,kind:"points",xLabel:m`変量 $x$`,yLabel:m`変量 $y$`,xRange:[-2,2],yMax:2,xTicks:[-2,-1,0,1,2],yTicks:[0,1,2],points:[[-1,1],[0,0],[1,1]]}],
 "m1-hypothesis-thinking":[{title:"公平な硬貨の計算機実験",description:"",ariaLabel:"独立に硬貨を10回投げる試行を1万回繰り返した分布。",kind:"bars",xLabel:"10回中の表の回数",yLabel:"試行数（全1万回）",xRange:[-0.6,10.6],yMax:3000,xTicks:[0,2,4,6,8,10],yTicks:[0,1000,2000,3000],bars:coinSimulation.counts.map((c,k)=>({lo:k-0.4,hi:k+0.4,value:c,highlight:k>=9}))}],
};
export default function MathOneDataDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}){
 const full=complete??step===undefined;
 if(slug==='m1-histogram'&&index===1)return <Math1DataDiagram kind="m1-data-grouped" stage={full?2:Math.min(step??0,2)} reduce/>;
 if(slug==='m1-representative-values'&&index===3)return <Math1DataDiagram kind="m1-data-pooled" stage={full?2:Math.min(step??0,2)} reduce/>;
 if(slug==='m1-distribution-comparison'&&index===1)return <Math1DataDiagram kind="m1-data-box-limits" stage={full?2:Math.min(step??0,2)} reduce/>;
 if(slug==='m1-data-variance'&&index===1)return <Math1DataDiagram kind="m1-data-variance" stage={full?3:(step??0)+1} reduce/>;
 if(slug==='m1-variance-calculation'&&index===0)return <Math1DataDiagram kind="m1-data-moments" stage={full?2:Math.min(step??0,2)} reduce/>;
 const f=mathOneDataFigures[slug]?.[index];if(!f)return null;
 if(slug==='m1-boxplot'&&!full)return <Math1DataDiagram kind="m1-data-quartiles" stage={step===0?1:2} reduce/>;
 if(slug==='m1-histogram'&&!full)return <Math1DataDiagram kind="m1-data-frequency" stage={1} reduce/>;
 if(slug==='m1-scatterplot'&&!full){
  if(!step)return <table className="m1-data-pairs"><caption>同じ列が一組</caption>
   <tbody>{["x","y"].map((v,i)=><tr key={v}><th scope="row"><Formula tex={v}/></th>
    {f.points?.map((pair,j)=><td key={j}><Formula tex={String(pair[i])}/></td>)}
   </tr>)}</tbody>
  </table>;
  return <Math1DataPlot figure={{...f,title:'最初の組を一点にする',ariaLabel:'横は1、縦は2。補助線が交わる位置に最初の一点を打つ。',points:f.points?.slice(0,1),projectFirst:true}}/>;
 }
 if(slug==='m1-correlation-coefficient'&&index===0){
  if(step===1)return <table className="m1-data-table">
   <thead><tr><th scope="col">同じ組</th><th scope="col">偏差の組</th><th scope="col">積</th></tr></thead>
   <tbody>{pairedRecords.map(([x,y])=><tr key={x}>
    <td><Formula tex={`(${x},${y})`}/></td>
    <td><Formula tex={`(${x-2},${y-2})`}/></td>
    <td><Formula tex={String((x-2)*(y-2))}/></td>
   </tr>)}</tbody>
  </table>;
  if(step!==undefined&&step>1)return null;
  return <Math1DataPlot figure={step===undefined?{...f,mean:[2,2],shadeFirstProduct:true}:
   {...f,title:'',ariaLabel:'三つの組を表す点と、横と縦の平均を示す二本の破線',description:'',mean:[2,2]}}/>;
 }
 if(slug==='m1-correlation-coefficient'&&index===3&&step!==undefined)
  return <Math1DataPlot figure={{...f,title:'',ariaLabel:'左から順に、点 (−1,1)、(0,0)、(1,1) が谷形に並ぶ散布図',description:''}}/>;
 if(slug==='m1-hypothesis-thinking')return <Math1DataPlot figure={{...f,bars:f.bars?.map(b=>({...b,highlight:full||(step??0)>=1?b.highlight:false}))}}/>;
 return <Math1DataPlot figure={f}/>;
}
