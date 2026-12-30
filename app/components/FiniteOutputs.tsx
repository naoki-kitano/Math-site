"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {finitePlot,inputColor as input,outputColor as output,type FiniteTask} from "../lib/finite-function";

const ink="#183452";
const clamp=(t:number)=>Math.min(1,Math.max(0,t));

function Projections({task,reduced}:{task:FiniteTask;reduced:boolean}){
  const t=useSweep(reduced,3200);
  const a=clamp(2*t),b=clamp(2*t-1);
  const {pairs}=task;
  const {xs,ys,X,Y}=finitePlot(task);
  const u=X(0),v=Y(0),xZero=xs.includes(0),yZero=ys.includes(0);
  return <svg viewBox="0 0 320 209" data-time={t} role="img"
    aria-label={`横軸に写すと ${xs.join("、")}、縦軸に写すと ${ys.join("、")}。${ys.length<xs.length?"同じ高さは一つに重なる。":""}`}>
    <path d={`M10 ${v}H306M${u} 201V9`} fill="none" stroke="#839bb2" strokeWidth="1.5"/>
    <Label x={298} y={v-22} tex="x" color={ink}/>
    <Label x={u+22} y={15} tex="y" color={ink}/>
    <Label x={u-22} y={v+21} tex={xZero||yZero?"0":"O"} color={xZero===yZero?ink:xZero?input:output}/>
    {pairs.map(([x,y])=>{
      const h=Y(y*(1-a)),k=X(x*(1-b));
      return <g key={x} data-pair={x}>
        <line x1={X(x)} x2={X(x)} y1={Y(y)} y2={h} stroke={input} strokeDasharray="5 5" strokeWidth="2" opacity={1-.54*a}/>
        <circle data-to-x="" cx={X(x)} cy={h} r="5.7" fill={input}/>
        {t>=.5&&<>
          <line x1={X(x)} x2={k} y1={Y(y)} y2={Y(y)} stroke={output} strokeDasharray="5 5" strokeWidth="2" opacity={1-.54*b}/>
          <circle data-to-y="" cx={k} cy={Y(y)} r="5.7" fill={output}/>
        </>}
        {x!==0&&<Label x={X(x)} y={v+(y<0?-22:22)} tex={String(x)} color={input}/>}
      </g>;
    })}
    {/* A given point on an axis stays visible inside its projection. */}
    {pairs.map(([x,y])=><circle key={x} data-fixed={x} cx={X(x)} cy={Y(y)} r={x&&y?6.4:3.8} fill={ink}/>)}
    {ys.filter(y=>y!==0).map(y=><Label key={y} x={u-23}
      y={Y(y)-(pairs.some(p=>p[1]===y&&p[0]<0)?20:0)} tex={String(y)} color={output}/>)}
  </svg>;
}

export default function FiniteOutputs({task}:{task:FiniteTask}){
  return <MovingFigure className="finite-outputs">{reduced=><Projections task={task} reduced={reduced}/>}</MovingFigure>;
}
