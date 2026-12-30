"use client";
import {memo} from "react";
import {ratioTriangle,toward,sideColors,type RatioPoint,type CevianTask} from "../lib/triangle-ratios";
import {useSweep} from "../lib/use-figure-motion";
import {Formula} from "./MathText";
import {MovingFigure,FigureLabel} from "./MovingFigure";

const fraction=(n:string|number,d:string|number)=>`\\dfrac{${n}}{${d}}`;
const clamp=(v:number)=>Math.min(1,Math.max(0,v));

const Ratio=memo(function Ratio({index,tex}:{index:number;tex:string}){
  return <foreignObject x={index*120} y={192} width={120} height={60}>
    <div className="side-ratio" style={{color:sideColors[index]}}><Formula tex={tex}/></div>
  </foreignObject>;
});

function Segment({from,to,color,progress=1,weight=2}:{
  from:RatioPoint;to:RatioPoint;color:string;progress?:number;weight?:number;
}){
  const target=toward(from,to,progress);
  return <line x1={from[0]} y1={from[1]} x2={target[0]} y2={target[1]} stroke={color} strokeWidth={weight} strokeLinecap="round"/>;
}

export function RatioTrace({task,reduced,intro}:{
  task:CevianTask;reduced:boolean;intro?:"given"|"measure";
}){
  const givensOnly=intro==="given";
  // In a paired chapter question the ratios have already been traced.
  // Keep them on the page and draw just the lines that follow from them.
  const showResult=task.comparePositions&&task.conclusion;
  const t=useSweep(reduced||givensOnly,showResult?1750:task.conclusion?4650:3300);
  // On the second introductory screen the hypothesis is already drawn.
  // Keep it intact and use the whole interval to trace the three ratios.
  const trace=showResult?1:intro ? .16+.84*t:task.conclusion?clamp(t/.7):t;
  const reveal=showResult?clamp(t/.88):clamp((t-.72)/.26);
  const points=ratioTriangle(task,!!intro);
  const {A,B,C,D,E,F}=points;
  const {bd,dc,ce,ea,external,given}=task;
  const paths=[[B,D,C],[C,E,A],[A,F,B]];
  // The intersection of AD and BE has weights bd·ce : dc·ea : bd·ea
  // at A, B and C. Show it only after the three lines meet.
  const meeting=showResult&&!external&&reveal===1?
    toward(A,D,1/(1+bd/(bd+dc)*(ce/ea))):null;
  const labels=[
    fraction("BD","DC")+"="+fraction(bd,dc),
    fraction("CE","EA")+"="+fraction(ce,ea),
    fraction("AF","FB")+(given?"="+fraction(given.af,given.fb):""),
  ];
  const offsets:Record<keyof typeof points,RatioPoint>={
    A:[0,-16],B:task.comparePositions?[4,20]:external||intro?[-20,-8]:[-6,19],C:[18,5],
    D:[0,19],E:[22,-9],F:external?[0,19]:[-20,-7],
  };
  const condition=external?"FはB側の延長上":"Fは辺ABの内部";
  const lines=given&&!task.conclusion?"":external?"。D、E、Fが一直線上":"。AD、BE、CFが一点で交わる";
  const last=given?`、AF対FBは${given.af}対${given.fb}`:"。求める比はAF対FB";
  const aria=`${condition}${lines}。BD対DCは${bd}対${dc}、CE対EAは${ce}対${ea}${last}`;
  return <svg viewBox={givensOnly?"0 -4 360 200":intro?"0 -4 360 258":"0 0 360 254"} role="img" aria-label={aria} data-time={t}>
    <path d={`M${A}L${B}L${C}Z${external?`M${B}L${F}`:""}`} fill="none" stroke="#a5b5c2" strokeWidth="2"/>
    {!given&&<g data-hypothesis>
      {(external?[[F,E]]:[[A,D],[B,E],[C,F]]).map(([from,to],i)=>
        <Segment key={i} from={from} to={to} color="#415673" progress={intro?1:clamp(t*6)}/>)}
    </g>}
    {task.conclusion&&<g data-conclusion="">
      {(external?[[F,E]]:[[A,D],[B,E],[C,F]]).map(([from,to],i)=>
        <Segment key={i} from={from} to={to} color="#415673" progress={reveal} weight={showResult?3:2}/>)}
    </g>}
    {!givensOnly&&paths.map(([from,via,end],i)=>{
      // D, E, F split the trace in two. On an extension the last
      // segment really retraces FB, so retain the outline of AF.
      const phase=clamp((trace-.16)*3/.84-i);
      const first=clamp(phase*2.4),second=clamp((phase-.48)*2.4);
      const here=second?toward(via,end,second):toward(from,via,first);
      const color=sideColors[i],backtrack=i===2&&external;
      return <g key={i} data-route={i}>
        <Segment from={from} to={via} color={color} progress={first} weight={backtrack?6:4}/>
        <Segment from={via} to={end} color={backtrack?"white":color} progress={second} weight={backtrack?2:4}/>
        {phase>0&&phase<.91&&<circle cx={here[0]} cy={here[1]} r="6" fill={color} stroke="#fff" strokeWidth="1.4"/>}
        <g data-ratio={i} opacity={clamp(phase*3)}>
          <Ratio index={i} tex={labels[i]}/>
        </g>
      </g>;
    })}
    {meeting&&<circle data-meeting="" cx={meeting[0]} cy={meeting[1]} r="5" fill={sideColors[0]} stroke="white" strokeWidth="1.5"/>}
    {(Object.keys(points) as (keyof typeof points)[]).map(name=>{
      const [x,y]=points[name],[dx,dy]=offsets[name];
      return <g key={name}>
        <circle data-corner={name} cx={x} cy={y} r="3" fill="#122f4c"/>
        <FigureLabel x={x+dx} y={y+dy} width={32} tex={name}/>
      </g>;
    })}
  </svg>;
}

export default function TriangleRatios({task}:{task:CevianTask}){
  return <MovingFigure className="triangle-ratios">{reduced=><RatioTrace task={task} reduced={reduced}/>}</MovingFigure>;
}
