"use client";
import {useId} from "react";
import {confidenceSweep,criticalValue,exampleError,exampleMean,intervalAt,rounded,type ConfidenceComparison} from "../lib/confidence";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {MathText} from "./MathText";

const ink="#133456",initial="#295e9f",final="#006e62";
const axis=109,center=198,unit=44;
const x=(z:number)=>center+z*unit;
const value=(n:number)=>x((n-exampleMean)/exampleError);
const density=(z:number)=>axis-101*Math.exp(-z*z/2);
const curve=Array.from({length:205},(_,i)=>{
  const z=(i-102)/30;
  return `${x(z).toFixed(2)},${density(z).toFixed(2)}`;
}).join(" ");
const region=`${x(-3.4)},${axis} ${curve} ${x(3.4)},${axis}`;
const pct=(n:number)=>n+"\\%";

// The same horizontal unit is one standard error on either interval.
// Never put the target percentage on a changing area or an unfinished bar.
function Comparison({task,reduced}:{task:ConfidenceComparison;reduced:boolean}){
  const clip=useId(),time=useSweep(reduced,4350);
  const {before,current,level,progress}=confidenceSweep(task,time);
  const color=level===task.from?initial:final;
  const label=(n:number)=>`${rounded(n)}`;
  const target=intervalAt(criticalValue[task.to]);
  const describe=(n:number,v:typeof target)=>`${n}%では約${label(v.left)}から${label(v.right)}。`;
  const name=`標準正規分布の中央の面積と、同じ標本から作った二つの信頼区間。${describe(task.from,before)}${describe(task.to,target)}`;
  function interval({left,right}:typeof current,at:number,shade:string,n?:number){
    const a=value(left),b=value(right);
    return <g data-confidence={n} data-interval={at}>
      <path d={`M${a} ${at} H${b} M${a} ${at-6} v12 M${b} ${at-6} v12`}
        stroke={shade} strokeWidth={3} fill="none"/>
      <circle cx={center} cy={at} r={5} fill={ink} stroke="white"/>
      {n&&<>
        <Label x={31} y={at} width={60} tex={pct(n)} color={shade}/>
        <Label x={center} y={at+21} width={52} tex={String(exampleMean)} color={ink}/>
        <Label x={a} y={at+21} width={86} tex={label(left)} color={shade}/>
        <Label x={b} y={at+21} width={86} tex={label(right)} color={shade}/>
      </>}
    </g>;
  }
  return <svg role="img" aria-label={name} viewBox="0 0 360 241" data-time={time}
     data-quantile={current.k} data-level={level??undefined} strokeLinecap="round">
    <defs><clipPath id={clip}><polygon points={region}/></clipPath></defs>
    <g clipPath={`url(#${clip})`}>
      <rect x={x(-3.4)} width={x(3.4)-x(-3.4)} height={axis} fill="#f8fbff"/>
      <rect data-area="" x={x(-current.k)} width={current.k*unit*2} height={axis}
        fill={level===task.from?"#d4e5fb":"#b8ede2"}/>
    </g>
    <polyline points={curve} fill="none" stroke={ink} strokeWidth={2}/>
    <path d={`M${x(-3.4)} ${axis} H${x(3.4)}`} stroke={ink} strokeWidth={1.4}/>
    <Label x={center} y={axis+14} width={20} tex="0" color={ink}/>
    <Label x={346} y={axis-16} tex="z" width={22} color={ink}/>
    {[-1,1].map(s=>{
      const start=x(s*before.k),at=x(s*current.k);
      return <g key={s}>
        <line x1={start} x2={start} y1={57} y2={146} stroke={initial} strokeWidth={1.6} strokeDasharray="4 5"/>
        <line data-limit={s} x1={at} x2={at} y1={48} y2={axis+5} stroke={color} strokeWidth={2.5}/>
        <Label x={at} y={31} tex={s===1?"k":"-k"} width={52} color={color}/>
      </g>;
    })}
    {level&&<>
      <Label x={center} y={49} width={80} tex={pct(level)} color={color}/>
      <Label x={center} y={81} width={132} tex={"k\\approx "+label(current.k)} color={color}/>
    </>}
    {interval(before,146,initial,task.from)}
    {progress>0&&interval(current,201,final,level??undefined)}
  </svg>;
}

export default function ConfidencePicture({task}:{task:ConfidenceComparison}){
  return <MovingFigure className="confidence-picture" data-passage="confidence">
    {reduced=><>
      <figcaption><MathText text={`標本平均 $${exampleMean}$、標準誤差 $${exampleError}$ の例`}/></figcaption>
      <Comparison task={task} reduced={reduced}/>
    </>}
  </MovingFigure>;
}
