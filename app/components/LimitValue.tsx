"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type LimitValueTask={mode:"argument"|"hole"|"fill"};

function Argument({t}:{t:number}){
  const q=phase(t,.06,.91),x=.14+1.72*q;
  return <svg viewBox="0 0 366 181" role="img" data-time={t}
    aria-label="上の数直線でxが左から2に近づくと、下の数直線で2ひくxは右から0に近づきます。端の値は含みません。">
    {[true,false].map((top,i)=>{
      const y=48+84*i,value=top?x:2-x,color=top?teal:gold;
      return <g key={i} data-input={i}>
        <Label x={46} y={y} width={84} tex={top?"x":"2-x"} color={color}/>
        <path d={`M91 ${y}H357`} stroke={ink} strokeWidth="1.8"/>
        {[0,1,2].map(n=><g key={n}>
          <path d={`M${106+116*n} ${y-6}v12`} stroke={ink} strokeWidth="1.8"/>
          <Label x={106+116*n} y={y+27} width={38} tex={String(n)}/>
        </g>)}
        <path d={top?"M130 21H308l-10 -7m10 7l-10 7":"M314 105H136l10 -7m-10 7l10 7"} stroke={color} strokeWidth="2.6" fill="none"/>
        <circle cx={top?338:106} cy={y} r="6.5" stroke={color} fill="white" strokeWidth="2.3"/>
        <circle data-value="" cx={106+116*value} cy={y} r="6.3" fill={color}/>
      </g>;
    })}
  </svg>;
}

function Hole({t,fill}:{t:number;fill:boolean}){
  const gap=2.55-2.09*phase(t,.06,.93);
  return <svg viewBox="0 0 362 247" role="img" data-time={t}
    aria-label={fill?"直線の欠けた点に横座標5、縦座標10の点を補うと、点の値と極限が一致します。":
      "直線上で横座標を両側から5に近づけます。高さは10に近づきますが、点はまだ白丸です。"}>
    <path d="M46 9V213H347" fill="none" stroke={ink} strokeWidth="1.7"/>
    <Label x={21} y={18} width={38} tex="y"/>
    <Label x={341} y={189} width={36} tex="x"/>
    <Label x={26} y={232} width={38} tex="0"/>
    <path d="M46 58H211V213" fill="none" stroke={gold} strokeDasharray="5 4" strokeWidth="1.8"/>
    <Label x={211} y={232} tex="5" color={gold}/>
    <Label x={21} y={58} tex="10" width={42} color={gold}/>
    <Label x={27} y={135.5} tex="5" width={38}/>
    <path d="M46 135.5L310 11.5" fill="none" stroke={teal} strokeWidth="3.3"/>
    <Label x={141} y={24} width={159} height={44} tex="y=x+5" color={teal}/>
    {!fill&&[-1,1].map(s=><circle key={s} data-side={s} cx={211+33*s*gap} cy={58-15.5*s*gap}
      r="6" stroke="white" strokeWidth="1.6" fill={teal}/>)}
    <circle data-hole="" cx="211" cy="58" r="7" stroke={gold} strokeWidth="2.6" fill="white"/>
    {fill&&<circle data-defined="" cx="211" cy="58" r={7*phase(t,.26,.7)} fill={gold}/>}
  </svg>;
}

function Scene({mode,reduced}:LimitValueTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="fill"?2600:4100);
  if(mode==="argument")return <Argument t={t}/>;
  return <Hole t={t} fill={mode==="fill"}/>;
}
export default function LimitValue({task}:{task:LimitValueTask}){
  return <MovingFigure className="limit-value">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
