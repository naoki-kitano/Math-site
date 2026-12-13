import type {Compound} from "../lib/compound-angle";
import {HarmonicPlot} from "./HarmonicPicture";
import {ScaledPlot} from "./ScaledPicture";
import type {ScaledAngle} from "../lib/scaled-angle";
import {AdditionPlot} from "./AdditionPicture";
import {BandPlot} from "./BandPicture";
import {AngleExample} from "./AnglePicture";
import {useId} from "react";
import {MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {sineTranslation,type Shift} from "../lib/wave-math";
import {Formula} from './MathText';
const m=String.raw;
const teal='#176c82',ochre='#936114',ink='#172d46',muted='#9baaba';
const stable=(n:number)=>Number(n.toFixed(4));
function Label({x,y,tex,width=74}:{x:number;y:number;tex:string;width?:number}){
 return <foreignObject x={x-width/2} y={y-15} width={width} height={38}><div style={{fontSize:19,lineHeight:1.2,textAlign:'center',color:ink}}><Formula tex={tex}/></div></foreignObject>;
}
export type TrigPlotProps={xMin:number;xMax:number;yMin:number;yMax:number;curves:{value:(x:number)=>number;from?:number;to?:number;color?:string;width?:number}[];ticks:{x:number;tex:string}[];points?:{x:number;y:number;open?:boolean;color?:string}[];asymptotes?:number[];level?:number;sineShift?:{offset:number;anchors:[number,number][];time:number};yTicks?:{y:number;tex:string}[];xLabel?:string;secondAxis?:{label:string;values:string[]};description:string};
/** Curves stop at poles; open dots denote finite values only. */
export function TrigPlot({xMin,xMax,yMin,yMax,curves,ticks,points=[],asymptotes=[],level,sineShift,yTicks,xLabel='x',secondAxis,description}:TrigPlotProps){
 const X=(x:number)=>stable(43+286*(x-xMin)/(xMax-xMin)),Y=(y:number)=>stable(18+170*(yMax-y)/(yMax-yMin));
 const id='shift-'+useId().replace(/:/g,'');
 const path=(f:TrigPlotProps['curves'][number])=>{
  let d='',started=false;const a=f.from??xMin,b=f.to??xMax;
  for(let i=0;i<=280;i++){const x=a+(b-a)*i/280,y=f.value(x);if(!Number.isFinite(y)||y<yMin||y>yMax){started=false;continue;}d+=`${started?'L':'M'}${X(x)} ${Y(y)} `;started=true;}
  return d;
 };
 return <svg data-time={sineShift?.time} viewBox={`0 0 360 ${secondAxis?285:240}`} role="img" aria-label={description} style={{display:'block',width:'100%',maxWidth:600,margin:'12px auto'}}>
  <path d={`M43 ${Y(0)}H329`+(xMin<=0&&xMax>=0?` M${X(0)} 18V188`:"")} fill="none" stroke={muted}/>
  {(yTicks??[-2,-1,1,2].filter(y=>y>=yMin&&y<=yMax).map(y=>({y,tex:String(y)}))).map(({y,tex})=><g key={y}><path d={`M39 ${Y(y)}H329`} stroke="#e2e9ed"/><Label x={24} y={Y(y)} tex={tex} width={43}/></g>)}
  {asymptotes.map(x=><path key={x} d={`M${X(x)} 18V188`} stroke={ochre} strokeDasharray="5 4"/>)}
  {level!==undefined&&<path d={`M43 ${Y(level)}H329`} stroke={ochre} strokeDasharray="4 4"/>}

  {curves.map((c,i)=><path key={i} d={path(c)} fill="none" stroke={c.color??teal} strokeWidth={c.width??2.5}/>)}
  {sineShift&&<>
   <defs><clipPath id={id}><rect x="43" y="12" width="286" height="182"/></clipPath></defs>
   {sineShift.anchors.map(([x,y])=>{
    const from=X(x),to=X(x+sineShift.offset),cy=Y(y),mid=(from+to)/2;
    const tail=mid-6*Math.sign(sineShift.offset);
    return <g key={x} data-shift-start={x}>
     <path d={`M${from} ${cy}H${to}`} stroke={teal} strokeDasharray="4 3" strokeWidth="1.6"/>
     <path d={`M${tail} ${cy-4}L${mid} ${cy}L${tail} ${cy+4}`} stroke={teal} strokeWidth="2" fill="none"/>
    </g>;
   })}
   <g clipPath={`url(#${id})`}>
    <g data-shift-layer="" transform={`translate(${(X(0)-X(sineShift.offset))*(1-sineShift.time)} 0)`}>
     <path d={path({value:x=>Math.sin(x-sineShift.offset),from:xMin-Math.abs(sineShift.offset),to:xMax+Math.abs(sineShift.offset)})}
       fill="none" stroke={teal} strokeWidth="2.5"/>
     {sineShift.anchors.map(([x,y])=><circle key={x} cx={X(x+sineShift.offset)} cy={Y(y)} r={5} fill={teal}/>)}
    </g>
   </g>
  </>}
  {points.map((p,i)=><circle key={i} cx={X(p.x)} cy={Y(p.y)} r="4" fill={p.open?'white':p.color??teal} stroke={p.color??teal} strokeWidth="2"/>)}
  <path d="M43 188H329" stroke={muted}/>
  {ticks.map(t=><g key={t.x}><path d={`M${X(t.x)} 188v5`} stroke={muted}/><Label x={X(t.x)} y={213} tex={t.tex} width={57}/></g>)}
  {secondAxis?<Label x={20} y={213} tex={xLabel} width={30}/>:<Label x={346} y={Y(0)+3} tex={xLabel} width={26}/>}
  <Label x={22} y={16} tex="y" width={30}/>
  {secondAxis&&<><path d="M43 242H329" stroke={muted}/><Label x={20} y={264} tex={secondAxis.label} width={30}/>{ticks.map((t,i)=><g key={t.x}><path d={`M${X(t.x)} 238v8`} stroke={muted}/><Label x={X(t.x)} y={264} tex={secondAxis.values[i]} width={57}/></g>)}</>}
 </svg>;
}
// The marked points and the curve travel the same distance. Open points
// keep the starting positions visible, including with reduced motion.
function SineShift({task,shown=true,reduced}:{task:Shift;shown?:boolean;reduced:boolean}){
 const {offset,ticks,origin,direction}=sineTranslation(task);
 const t=useSweep(reduced||!shown,1850);
 const anchors:[number,number][]=[[0,0],[Math.PI/2,1]];
 const distance=task.degrees===135?"3π/4":"π/2";
 return <TrigPlot xMin={origin-Math.PI/2} xMax={origin+5*Math.PI/2} yMin={-1.4} yMax={1.4}
   description={shown?`正弦曲線の白抜きの点を、高さを保って${direction}へ ${distance} 移した先が青緑の点。`:"正弦曲線に原点と最初の山の頂点を示す。"}
   ticks={ticks}
   curves={[{value:Math.sin,color:shown?"#75869a":teal}]}
   points={anchors.map(([x,y])=>({x,y,open:shown,color:shown?"#75869a":teal}))}
   sineShift={shown?{offset,anchors,time:t*t*(3-2*t)}:undefined}/>;
}
export function ShiftPicture({task}:{task:Shift}){
 return <MovingFigure className="sine-shift">
  {reduced=><SineShift task={task} reduced={reduced}/>}
 </MovingFigure>;
}
function RangePair({top,bottom,values,topOpen=[false,true],bottomOpen=topOpen,showPoints=true}:{top:string;bottom:string;values:{top:string;bottom:string}[];topOpen?:boolean[];bottomOpen?:boolean[];showPoints?:boolean}){
 const X=(i:number)=>58+268*i/(values.length-1);
 return <svg viewBox="0 0 360 190" role="img" aria-label={`${top}と${bottom}の角の範囲と、対応する点。端の白丸は含まない角。`} style={{display:'block',width:'100%',maxWidth:600,margin:'12px auto'}}>
  <Label x={20} y={42} tex={top} width={35}/><Label x={20} y={139} tex={bottom} width={35}/>
  <path d="M58 35H326 M58 132H326" stroke={muted} strokeWidth="2"/>
  {values.map((v,i)=>{const end=i===0||i===values.length-1;if(!end&&!showPoints)return null;return <g key={i}>
   <path d={`M${X(i)} 54V111`} stroke="#c8d6df" strokeDasharray="3 4"/>
   <circle cx={X(i)} cy="35" r="4" stroke={teal} strokeWidth="2" fill={end&&topOpen[i===0?0:1]?'white':teal}/>
   <circle cx={X(i)} cy="132" r="4" stroke={teal} strokeWidth="2" fill={end&&bottomOpen[i===0?0:1]?'white':teal}/>
   <Label x={X(i)} y={15} tex={v.top} width={58}/><Label x={X(i)} y={163} tex={v.bottom} width={58}/>
  </g>;})}
 </svg>;
}
function Coefficients({stage}:{stage:number}){
 const a=stage?'\\sqrt3':'a',b=stage?'1':'b';
 return <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px',textAlign:'center',padding:'12px 4px',background:'white',borderRadius:8}} aria-label="正弦と余弦を固定した、対応する係数の二列">
  <div><Formula tex={m`\sin\theta`} display/><Formula tex={m`{\color{#176c82}{${a}}}`} display/><Formula tex={m`{\color{#176c82}{R\cos\varphi}}`} display/></div>
  <div><Formula tex={m`\cos\theta`} display/><Formula tex={m`{\color{#936114}{${b}}}`} display/><Formula tex={m`{\color{#936114}{R\sin\varphi}}`} display/></div>
 </div>;
}
export default function Math2TrigDiagram({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 if(kind==='m2-trig-radian')return <AngleExample stage={stage} reduce={reduce}/>;
 if(kind==='m2-trig-double-range')return <RangePair top="u" bottom={m`\theta`} values={[{top:'0',bottom:'0'},{top:m`\pi`,bottom:m`\frac\pi2`},{top:m`2\pi`,bottom:m`\pi`},{top:m`3\pi`,bottom:m`\frac{3\pi}2`},{top:m`4\pi`,bottom:m`2\pi`}]} showPoints={stage>0}/>;
 if(kind==='m2-trig-wrap')return <BandPlot key={stage} task={{fn:"cos",at:60,op:"gt"}} reduced={reduce} boundaries={stage===0}/>;
 if(kind==='m2-trig-addition'){
  const task:Compound=stage===5?{fn:"tan",b:30,sign:1}:
    {fn:stage===2||stage===3?"cos":"sin",b:30,sign:stage===3||stage===4?-1:1};
  return <AdditionPlot key={stage} task={task} start={stage===0} reduced={reduce}/>;
 }
 if(kind==='m2-trig-scale'){
  const tasks:ScaledAngle[]=[
   {mode:"double",point:[3,4,5],given:"sin"},
   {mode:"value",given:"sin",ratio:[3,5]},
   {mode:"wedge",lo:180,hi:360},
  ];
  return <ScaledPlot key={stage} task={tasks[stage]} reduced={reduce}/>;
 }
 if(kind==='m2-trig-coefficients')return <Coefficients stage={stage}/>;
 if(kind==='m2-trig-tangent')return <BandPlot task={{fn:"tan",at:135,op:"le",half:true}} reduced={reduce}/>;
 if(kind==='m2-trig-shift')return <SineShift task={{degrees:90}} shown={stage>0} reduced={reduce}/>;
 if(kind==='m2-trig-direction')return <HarmonicPlot task={{mode:"combine",phase:30}} reduced={reduce}/>;
 if(kind==='m2-trig-height')return <HarmonicPlot task={{mode:"extrema",phase:30,end:60}} reduced={reduce}/>;
 return null;
}
