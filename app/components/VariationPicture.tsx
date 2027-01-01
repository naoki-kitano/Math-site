"use client";
import {useId} from "react";
import type {Variation} from "../lib/polynomial-variation";
import {variationPlot,variationSweep} from "../lib/variation-motion";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",axis="#8396a8",up="#006f63",down="#97510a";
const shade=(sign:number)=>sign>0?up:sign<0?down:ink;

function Trace({task,reduced}:{task:Variation;reduced:boolean}){
  const plot=variationPlot(task.curve),id=useId();
  const {from,to,left,right,roots,heights,signs,edges,x,y,point,path}=plot;
  const time=useSweep(reduced,roots.length===2?5850:4460);
  const t=variationSweep(plot,time),done=time===1;
  const index=roots.filter(v=>v<t).length;
  const here=roots.includes(t)?0:signs[index];
  const active=shade(here);
  const angle=Math.atan(plot.slope(t)),dx=38*Math.cos(angle),dy=38*Math.sin(angle);
  const ordinate=task.curve[3],mark="#24598a";
  const vertical=ordinate<0?1:-1,horizontal=vertical*Math.sign(task.curve[2]);
  const signsInWords=signs.map(n=>n>0?"増加":"減少").join("、");
  const turns=roots.length?`接線が水平になるのは x = ${roots.join(" と ")}。`:"接線は水平にならない。";
  const name=`接線の傾きと増減表。${turns}左から${signsInWords}。`;
  return <svg role="img" aria-label={name} viewBox="0 0 370 240" fill="none" strokeLinecap="round"
    data-time={time} data-sample={t} data-left={from} data-right={to}>
    <defs><clipPath id={id}><rect x={left} y={24} width={right-left} height={120}/></clipPath></defs>
    <path stroke={axis} strokeWidth={1.1} d={`M${left} ${y(0)} H${right} M${x(0)} 27 V141`}/>
    <Label x={x(0)} y={14} tex="y" color={ink} width={24}/>
    <Label x={356} y={y(0)} tex="x" color={ink} width={24}/>
    <path d={path(from,to)} stroke="#c8d2db" strokeWidth={2.7}/>
    {signs.map((s,i)=>{
      const a=edges[i],b=edges[i+1];
      const mid=(x(a)+x(b))/2,lit=!done&&index===i&&here!==0;
      return <g key={i} data-interval={s}>
        {lit&&<rect x={x(a)} y={149} width={x(b)-x(a)} height={86} rx={5} fill={shade(s)} fillOpacity={.105}/>}
        {a<t&&<path data-trace="" d={path(a,done?b:Math.min(t,b))} stroke={shade(s)} strokeWidth={3.1}/>}
        <Label x={mid} y={162} {...(roots.length?{tex:"\\cdots"}:{words:"実数全体",width:100})} color={ink}/>
        <Label x={mid} y={192} tex={s>0?"+":"-"} color={shade(s)}/>
        <Label x={mid} y={221} tex={s>0?"\\nearrow":"\\searrow"} color={shade(s)}/>
      </g>;
    })}
    {roots.map((v,i)=>{
      const seen=done||v<=t;
      return <g key={v} data-stationary={v}>
        {seen&&<>
          <path stroke={ink} strokeDasharray="3 4" strokeWidth={1.2} d={`M${x(v)} ${point(v)} V147`}/>
          <line x1={x(v)-19} x2={x(v)+19} y1={point(v)} y2={point(v)} stroke={ink} strokeWidth={1.8}/>
          <circle cx={x(v)} cy={point(v)} r={4.4} fill={ink} stroke="white" strokeWidth={1.2}/>
        </>}
        {v===t&&<rect x={x(v)-19} y={149} width={38} height={86} rx={5} fill={ink} fillOpacity={.105}/>}
        <Label x={x(v)} y={162} tex={String(v)} color={ink}/>
        <Label x={x(v)} y={192} tex="0" color={ink}/>
        <Label x={x(v)} y={221} tex={String(heights[i])} color={ink}/>
      </g>;
    })}
    <path stroke={axis} d={`M4 177 H${right} M${left} 149 V235`}/>
    <Label x={27} y={162} width={52} tex="x" color={ink}/>
    <Label x={27} y={192} width={52} tex="f'(x)" color={ink}/>
    <Label x={27} y={221} width={52} tex="f(x)" color={ink}/>
    {!done&&<>
      {here!==0&&<path d={`M${x(t)} ${point(t)} V147`} stroke={active} strokeWidth={1.6} strokeDasharray="4 4"/>}
      <line data-slope={here} x1={x(t)-dx} y1={point(t)-dy} x2={x(t)+dx} y2={point(t)+dy}
        stroke={ink} strokeWidth={2.5} clipPath={`url(#${id})`}/>
      <circle data-contact="" cx={x(t)} cy={point(t)} r={5.2} fill={active} stroke="white" strokeWidth={1.4}/>
    </>}
    {done&&task.goal==="graph-sketch"&&!roots.includes(0)&&<g data-ordinate={ordinate}>
      <path stroke={mark} strokeWidth={1.4} d={`M${x(0)} ${point(0)} l${horizontal*14} ${vertical*14}`}/>
      <circle data-intercept="" cx={x(0)} cy={point(0)} r={5.1} stroke="white" fill={mark} strokeWidth={1.3}/>
      <Label x={x(0)+horizontal*34} y={point(0)+vertical*26} tex={`(0{,}{${ordinate}})`} width={66} color={mark}/>
    </g>}
  </svg>;
}

export default function VariationPicture({task}:{task:Variation}){
  return <MovingFigure className="variation-picture" data-passage="variation">
    {reduced=><Trace task={task} reduced={reduced}/>}
  </MovingFigure>;
}
