"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type FiniteTask={pairs: [number,number][]};
const input="#176c82",output="#97590d",ink="#183452";
const clamp=(t:number)=>Math.min(1,Math.max(0,t));

function Projections({task:{pairs},reduced}:{task:FiniteTask;reduced:boolean}){
  const t=useSweep(reduced,3200);
  const a=clamp(2*t),b=clamp(2*t-1);
  const xs=pairs.map(([x])=>x),ys=[...new Set(pairs.map(([,y])=>y))];
  // The points never move. Their projections meet when two values agree.
  const X=(x:number)=>129+46*x,Y=(y:number)=>133-48*y;
  return <svg viewBox="0 0 320 209" data-time={t} role="img"
    aria-label={`三点を横軸に写すと ${xs.join("、")}、縦軸に写すと ${ys.join("、")}。同じ高さは一つに重なる。`}>
    <path d="M10 133H306M129 201V9" fill="none" stroke="#839bb2" strokeWidth="1.5"/>
    <Label x={298} y={111} tex="x" color={ink}/>
    <Label x={150} y={16} tex="y" color={ink}/>
    <Label x={108} y={154} tex="O" color={ink}/>
    {pairs.map(([x,y])=>{
      const h=Y(y*(1-a)),k=X(x*(1-b));
      return <g key={x} data-pair={x}>
        <line x1={X(x)} x2={X(x)} y1={Y(y)} y2={h} stroke={input} strokeDasharray="5 5" strokeWidth="2" opacity={1-.54*a}/>
        <circle data-to-x="" cx={X(x)} cy={h} r="5.7" fill={input}/>
        {t>=.5&&<>
          <line x1={X(x)} x2={k} y1={Y(y)} y2={Y(y)} stroke={output} strokeDasharray="5 5" strokeWidth="2" opacity={1-.54*b}/>
          <circle data-to-y="" cx={k} cy={Y(y)} r="5.7" fill={output}/>
        </>}
        <circle data-fixed="" cx={X(x)} cy={Y(y)} r="6.4" fill={ink}/>
        <Label x={X(x)} y={133+22*Math.sign(y)} tex={String(x)} color={input}/>
      </g>;
    })}
    {ys.map(y=><Label key={y} x={105} y={Y(y)-(y>0?18:0)} tex={String(y)} color={output}/>)}
  </svg>;
}
export default function FiniteOutputs({task}:{task:FiniteTask}){
  return <MovingFigure className="finite-outputs">{reduced=><Projections task={task} reduced={reduced}/>}</MovingFigure>;
}
