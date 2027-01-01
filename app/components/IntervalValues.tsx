"use client";
import {intervalValues,upperColor,lowerColor,type ClosedInterval} from "../content/interval-values";
import {slopeAt,valueAt} from "../lib/polynomial-variation";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#152f4e",muted="#798fa3";
const unit=(x:number)=>Math.min(1,Math.max(0,x));

function Levels({task,reduced}:{task:ClosedInterval;reduced:boolean}){
  const {curve}=task;
  const {lo,hi,bottom,top,highAt,lowAt,xs,heights}=intervalValues(task);
  const t=useSweep(reduced,4100);
  const x=(u:number)=>68+224*(u-lo)/(hi-lo);
  const low=Math.min(0,bottom),high=Math.max(0,top);
  const y=(v:number)=>55+92*(high-v)/(high-low);
  // The endpoint tangents give the exact cubic on the closed interval.
  const first=valueAt(curve,lo),last=valueAt(curve,hi),h=(hi-lo)/3;
  const path=`M${x(lo)} ${y(first)} C${x(lo+h)} ${y(first+h*slopeAt(curve,lo))} ${x(hi-h)} ${y(last-h*slopeAt(curve,hi))} ${x(hi)} ${y(last)}`;
  const up=unit((t-.025)/.38),down=unit((t-.5)/.38);
  const label=`区間${lo}から${hi}で、上からの水平線は高さ${top}でx=${highAt.join("と")}に、下からは高さ${bottom}でx=${lowAt.join("と")}に最初に触れる。`;
  return <svg role="img" aria-label={label} viewBox="0 0 340 244" data-time={t}>
    <path d={`M47 ${y(0)}H309`} stroke={muted} strokeWidth="1.3"/>
    <Label x={324} y={y(0)} tex="x" width={28}/>
    {lo<=0&&hi>=0&&<>
      <path d={`M${x(0)} 27V165`} stroke={muted} strokeWidth="1.3"/>
      <Label x={x(0)} y={14} tex="y" width={30}/>
    </>}
    <path data-curve="" d={path} stroke={ink} strokeWidth="2.7" fill="none"/>
    <Label x={23} y={192} tex="x" width={42}/>
    <Label x={23} y={225} tex="f(x)" width={46}/>
    <path d="M47 177V240M2 208H311" stroke={muted}/>
    {([["max",up,top,upperColor,29],["min",down,bottom,lowerColor,172]] as const).map(([kind,p,v,color,from])=>
      <g key={kind} data-level={kind}>
        <line x1="47" x2="309" y1={from+(y(v)-from)*p} y2={from+(y(v)-from)*p} stroke={color}
          strokeDasharray={p===1?undefined:"6 3"} strokeWidth="2.6" opacity={p===0?0:1}/>
        {p===1&&<Label x={23} y={y(v)} tex={String(v)} color={color}/>}
      </g>)}
    {xs.map((u,i)=>{
      const v=heights[i];
      const color=up===1&&v===top?upperColor:down===1&&v===bottom?lowerColor:ink;
      return <g key={u} data-candidate={u}>
        <line x1={x(u)} y1={y(v)} x2={x(u)} y2={173} stroke={color} strokeDasharray="4 4" strokeWidth="1.4"/>
        <circle cx={x(u)} cy={y(v)} r={color===ink?4.3:5.5} fill={color} stroke="white" strokeWidth="1"/>
        <Label x={x(u)} y={192} tex={String(u)} color={color}/>
        <Label x={x(u)} y={225} tex={String(v)} color={color}/>
      </g>;
    })}
  </svg>;
}

export default function IntervalValues({task}:{task:ClosedInterval}){
  return <MovingFigure className="rate-picture" data-passage="interval-values">
    {reduced=><Levels task={task} reduced={reduced}/>}
  </MovingFigure>;
}
