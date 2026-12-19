import {Formula,MathText} from './MathText';
import Math1DataPlot from './Math1DataPlot';
import {MathLabel} from "./math-one-operations/drawing";
import {useSweep} from "../lib/use-figure-motion";
import {affineRecords,transformRecord} from "../lib/data-motion";
import {coinSimulation} from '../content/coin-simulation';

const m=String.raw;
const Values=({values,selected=[]}:{values:number[];selected?:number[]})=><div className="m1-data-values">{values.map((v,i)=><span className={selected.includes(i)?'m1-data-selected':''} key={i}><Formula tex={String(v)}/></span>)}</div>;
function Quartiles({stage}:{stage:number}){
 if(stage>=4)return <Math1DataPlot figure={{title:'五つの位置から箱とひげへ',description:'',kind:'box',xLabel:'データの値',yLabel:'',xRange:[0,10],yMax:1,xTicks:[0,2,4,6,8,10],yTicks:[],five:[1,2,5,8,9]}}/>;
 return <div className="m1-data-quartiles">
  <Values values={[1,2,4,5,7,8,9]} selected={stage? [3]:[]}/>
  {stage>=1&&<div className="m1-data-halves">
   <div><p>下半分</p><Values values={[1,2,4]} selected={stage>=2?[1]:[]}/>{stage>=2&&<Formula tex="Q_1=2" display/>}</div>
   <div><p>上半分</p><Values values={[7,8,9]} selected={stage>=3?[1]:[]}/>{stage>=3&&<Formula tex="Q_3=8" display/>}</div>
  </div>}
 </div>;
}
function Frequency({stage}:{stage:number}){
 const values=[2,5,5,8,10,12,14,15,18,19,21,24];
 return <div>{stage<2&&<><p>所要時間（分）</p><Values values={values} selected={stage>=1?[1,2,3]:[]}/></>}
  {stage>=2&&<><Math1DataPlot figure={{title:'',ariaLabel:'所要時間の分布。5分以上10分未満の柱の高さは3人。',description:'',kind:'bars',xLabel:'所要時間（分）',yLabel:'度数（人）',xRange:[0,25],yMax:4,xTicks:[0,5,10,15,20,25],yTicks:[0,1,2,3,4],bars:[1,3,3,3,2].map((value,i)=>({lo:5*i,hi:5*(i+1),value,highlight:i===1}))}}/>
   <div className="m1-data-total"><Formula tex={m`\text{相対度数}=\frac{\textcolor{#176c82}{3}}{12}=\frac14`} display/></div></>}
 </div>;
}
function Variance({stage}:{stage:number}){
 const rows=[[2,-2,4],[4,0,0],[4,0,0],[6,2,4]];
 if(stage===0)return <div><Values values={[2,4,4,6]}/><Formula tex={m`\bar x=\frac{2+4+4+6}{4}=4`} display/></div>;
 return <div>
  <table className="m1-data-table"><thead><tr><th>値</th><th>偏差</th>{stage>=2&&<th>二乗</th>}</tr></thead><tbody>{rows.map(([x,d,sq],i)=><tr key={i}><td><Formula tex={String(x)}/></td><td><Formula tex={`${x}-4=${d}`}/></td>{stage>=2&&<td><Formula tex={String(sq)}/></td>}</tr>)}</tbody></table>
  {stage===1&&<Formula tex="(-2)+0+0+2=0" display/>}
  {stage===2&&<div className="m1-data-total"><Formula tex="4+0+0+4=8" display/></div>}
  {stage>=3&&<div className="m1-data-total"><Formula tex={m`s^2=\frac{4+0+0+4}{4}=\frac84=2`} display/></div>}
 </div>;
}
function Moments({stage}:{stage:number}){
 return <div>{stage===0&&<Values values={[1,2,4,5]}/>}
  <div className="m1-data-paths">
   <section className={stage===0?'m1-data-active':''}><h4>二乗してから平均</h4>{stage===0&&<Values values={[1,4,16,25]}/>}<Formula tex={m`\overline{x^2}=\frac{1+4+16+25}{4}=\frac{23}{2}`} display/></section>
   {stage>=1&&<section><h4>平均してから二乗</h4><Formula tex={m`(\bar x)^2=\left(\frac{12}{4}\right)^2=9`} display/></section>}
  </div>
  {stage>=2&&<Formula tex={m`s^2=\frac{23}{2}-9=\frac52`} display/>}
 </div>;
}
function Affine({stage,reduce}:{stage:number;reduce:boolean}){
 const t=useSweep(reduce||stage===0,2100);
 const {values,mean}=transformRecord(stage,t);
 const X=(x:number)=>44+(x+10)*11.6;
 const final=transformRecord(stage,1);
 return <div className="m1-data-affine">
  <svg viewBox="0 0 320 167" role="img" data-time={t}
   aria-label={`記録 ${affineRecords.join("、")} に対して、${["元のまま","各値に 4 を足す","各値を負の 2 倍にする","各値を 6 にそろえる"][stage]}。平均は ${final.mean}。`}>
   <line x1="44" x2="276" y1="129" y2="129" stroke="#284353"/>
   {[-10,-5,0,5,10].map(v=><g key={v}>
    <line x1={X(v)} x2={X(v)} y1="129" y2="134" stroke="#284353"/>
    <MathLabel p={[X(v),150]} tex={String(v)} size={17} width={44}/>
   </g>)}
   <line data-mean="" x1={X(mean)} x2={X(mean)} y1="37" y2="129" stroke="#936114" strokeDasharray="4 3" strokeWidth={2}/>
   <MathLabel p={[X(mean),19]} width={110} size={16} color="#936114" tex={t===1?m`\text{平均 }${mean}`:m`\text{平均}`}/>
   {values.map((value,i)=>{
    const y=48+21*i;
    return <g key={i}>
      <line y1={y} y2={y} x1={X(mean)} x2={X(value)} stroke="#176c82" strokeWidth="2"/>
      <circle cx={X(value)} cy={y} r="5" fill="#176c82" />
      {(t===1||t===0)&&<MathLabel p={[X(value)+(value<mean?(value<=-10?-23:-21):21),y]} tex={String(value)} width={40} color="#176c82" size={16}/>}
    </g>;
   })}
  </svg>
 </div>;
}
function ProductSigns(){
 return <svg viewBox="0 0 300 172" className="deviation-signs" role="img" aria-label="偏差の積は右上と左下で正、左上と右下で負。軸上では0">
  {[-1,1].flatMap(dx=>[-1,1].map(dy=>{
   const positive=dx===dy;
   return <g key={`${dx},${dy}`}>
    <rect x={dx<0?41:140} y={dy>0?29:95} width="99" height="66" fill={positive?'#dceff1':'#f9eddb'}/>
    <MathLabel p={[140+49.5*dx,95-33*dy]} tex={positive?'+':'-'} size={23} color={positive?'#146a7c':'#936018'}/>
   </g>;
  }))}
  <path d="M35 95H249m-6 -4 6 4 -6 4M140 168V24m-4 6 4 -6 4 6" stroke="#63798c" strokeWidth="1.5" fill="none"/>
  <MathLabel p={[140,12]} tex={m`y-\bar y`} size={16}/>
  <MathLabel p={[274,95]} tex={m`x-\bar x`} size={16} width={50}/>
  <MathLabel p={[129,109]} tex="0" size={14} width={18}/>
 </svg>;
}
function BoxLimits({stage}:{stage:number}){
 if(stage>=2)return <div className="m1-data-counterexample">
  <p><MathText text={m`平均は一組目が $3$、二組目が $\frac{20}{7}$ です。`}/></p>
  <Math1DataPlot figure={{title:'',ariaLabel:'二組に共通の箱ひげ図。最小値から順に0、1、3、5、6。',description:'',kind:'box',xLabel:'データの値',yLabel:'',xRange:[0,6],yMax:1,xTicks:[0,1,2,3,4,5,6],yTicks:[],five:[0,1,3,5,6],showFiveLabels:false}}/>
 </div>;
 return <div className="m1-data-counterexample"><section><h4>一組目</h4><Values values={[0,1,2,3,4,5,6]} selected={[2]}/>{stage>=1&&<Formula tex={m`\text{平均}=\frac{21}{7}=3`} display/>}</section>
  <section><h4>二組目</h4><Values values={[0,1,1,3,4,5,6]} selected={[2]}/>{stage>=1&&<Formula tex={m`\text{平均}=\frac{20}{7}`} display/>}</section>
  {stage===0&&<><p>共通の五数要約</p><Values values={[0,1,3,5,6]}/></>}
 </div>;
}
function Tail({stage}:{stage:number}){
 return <div><Math1DataPlot figure={{title:'',ariaLabel:stage===0?'表の回数の分布。計算機で1万回の実験を行った結果。':'強調した二本は表が9回の99試行と10回の11試行。',description:'',kind:'bars',xLabel:'表の回数',yLabel:'試行の度数',xRange:[-.6,10.6],yMax:3000,xTicks:[0,2,4,6,8,10],yTicks:[0,1000,2000,3000],bars:coinSimulation.counts.map((value,k)=>({lo:k-.4,hi:k+.4,value,highlight:stage>=1&&k>=9,callout:stage<1?undefined:k===9?[244,130]:k===10?[292,102]:undefined}))}}/>
  {stage===1&&<div className="m1-data-total"><Formula tex="99+11=110" display/></div>}
  {stage>=2&&<div className="m1-data-total"><Formula tex={m`\frac{99+11}{10000}=\frac{110}{10000}=1.1\%`} display/></div>}
 </div>;
}
const visitors:[number,number][]=[[1,2],[2,1],[3,2],[6,7],[7,6],[8,7]];
function IceCreamAndVisitors({stage}:{stage:number}){
 if(stage===2)return <svg className="m1-data-weather-model" viewBox="0 0 290 102" role="img"
   aria-label="一つの仮説。暑さがアイスの販売数とプールの来場者数の両方に影響する。">
   <g fill="none" stroke="#496773" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M133 31 81 66 M84 58 81 66 90 65"/><path d="M157 31 209 66 M200 65 209 66 206 58"/>
   </g>
   <g fill="#153048" textAnchor="middle" fontSize="16"><text x="145" y="22">暑さ</text>
    <text x="77" y="92">アイスの販売数</text><text x="218" y="92">プールの来場者数</text></g>
  </svg>;
 return <Math1DataPlot figure={{title:'',description:'',kind:'points',
  ariaLabel:stage===0?'六日の記録全体で、販売数が多い日ほど来場者も多く見える散布図。':'同じ六点を三日ずつに分類。涼しい日は来場者が2人、1人、2人。暑い日は7人、6人、7人。',
  xLabel:'アイスの販売数（個）',yLabel:'プールの来場者数（人）',
  xRange:[0,9],yMax:9,xTicks:[0,2,4,6,8],yTicks:[0,2,4,6,8],points:visitors,
  pointGroups:stage===1?[{label:'涼しい日',x:[1,3],y:[1,2]},{label:'暑い日',x:[6,8],y:[6,7]}]:undefined}}/>;
}
export default function Math1DataDiagram({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 return <div className="m1-data-diagram">{
  kind==='m1-data-weather'?<IceCreamAndVisitors stage={stage}/>:
  kind==='m1-data-quartiles'?<Quartiles stage={stage}/>:
  kind==='m1-data-frequency'?<Frequency stage={stage}/>:
  kind==='m1-data-variance'?<Variance stage={stage}/>:
  kind==='m1-data-moments'?<Moments stage={stage}/>:
  kind==='m1-data-affine'?<Affine key={stage} stage={stage} reduce={reduce}/>:
  kind==='m1-data-correlation'?<ProductSigns/>:
  kind==='m1-data-box-limits'?<BoxLimits stage={stage}/>:
  kind==='m1-data-tail'?<Tail stage={stage}/>:null
 }</div>;
}
