"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type DataChangeTask=
  | {mode:"order"|"translate"|"mean";values:number[]}
  | {mode:"reverse"};
const ink="#183452",teal="#176c82",gold="#936114",soft="#b0c5ce";
type Series={values:number[];t:number};
const average=(values:number[])=>values.reduce((a,b)=>a+b,0)/values.length;

function Order({values,t}:Series){
  const squares=values.map(x=>x*x),mean=average(values);
  return <svg role="img" data-time={t} viewBox="0 0 360 226"
    aria-label="同じ四つの記録。二乗してから平均すると 28.5。平均の 5 を二乗すると 25。">
    <Label x={180} y={16} tex={values.join(",")} width={190} color={ink}/>
    {[teal,gold].map((color,i)=>{
      const x=i?270:90;
      return <g key={i}>
        {[0,1].map(j=>{
          const p=phase(t,j*.44,.37+j*.44),top=38+j*93;
          const value=j===0?(i?String(mean):squares.join(",")):String(i?mean**2:average(squares));
          return <g key={j}>
            <line x1={x} x2={x} y1={top} y2={top+39*p} stroke={color} strokeWidth="2.4"/>
            {p===1&&<path d={`M${x-6} ${top+34}l6 9 6 -9Z`} fill={color}/>}
            <Label x={x+36} y={top+21} words={i===j?"二乗":"平均"} color={color} width={58}/>
            {p===1&&<Label x={x} y={top+66} tex={value} width={165} color={color}/>}
          </g>;
        })}
      </g>;
    })}
    <path d="M90 38H270M180 31V38" stroke={soft} fill="none" strokeWidth="2"/>
  </svg>;
}

function Translate({values,t}:Series){
  const mean=average(values),cx=180;
  const p=phase(t,.06,.82),row=52+105*p;
  return <svg role="img" data-time={t} viewBox="0 0 360 207"
    aria-label="上の四点と平均 102 からそれぞれ 100 を引く。下の四点は平均 2 からの左右の距離が上と同じ。">
    {[52,row].map((y,i)=><g key={i} data-shift={i}>
      <line x1="27" x2="333" y1={y} y2={y} stroke={soft} strokeWidth="2"/>
      <line x1={cx} x2={cx} y1={y-9} y2={y+9} stroke={gold} strokeWidth="3.2"/>
      {values.map((x,j)=>{
        const at=cx+26*(x-mean);
        return <g key={j}>
          <circle cx={at} cy={y} r="5.5" fill={teal}/>
          {(i===0||p===1)&&<Label x={at} y={i?187:21} tex={String(x-100*i)} width={50} color={teal}/>}
        </g>;
      })}
      {p===1&&<Label x={cx} y={i?128:82} tex={String(mean-100*i)} color={gold} width={58}/>}
    </g>)}
    {p===1&&<>
      <path d="M93 76V134m-6-7 6 7 6-7" fill="none" stroke={ink} strokeWidth="2"/>
      <Label x={49} y={105} tex="-100" width={73} color={ink}/>
    </>}
  </svg>;
}

function Mean({t,values}:Series){
  const grow=phase(t,.04,.48),move=phase(t,.54,.95);
  const X=(x:number)=>22+x*16.4;
  const after=values.map(x=>x*(1+grow)+3*move);
  return <svg role="img" data-time={t} viewBox="0 0 360 195"
    aria-label="上は四つの記録と平均 5。下で各記録を二倍にすると平均は 10、さらに 3 を足すと 13。">
    {[values,after].map((xs,i)=>{
      const y=i?138:52,mean=X(average(xs));
      return <g data-sample={i} key={i}>
        <line x1={18} x2={342} y1={y} y2={y} stroke={soft} strokeWidth="2"/>
        <line data-center="" x1={mean} x2={mean} y1={y-9} y2={y+9} stroke={gold} strokeWidth="3.2"/>
        {xs.map((x,j)=><g key={j}>
          <circle cx={X(x)} cy={y} r="5.5" fill={teal}/>
          {(i===0||move===1)&&<Label x={X(x)} y={i?171:20} tex={String(x)} width={42} color={teal}/>}
        </g>)}
        <Label x={mean} y={i?108:79} tex={i?(move===1?"13":move===0&&grow===1?"10":String.raw`\bar y`):"5"} color={gold}/>
      </g>;
    })}
  </svg>;
}

function Reverse({t}:{t:number}){
  const p=phase(t,.05,.88),x0=233,unit=55;
  return <svg role="img" data-time={t} viewBox="0 0 360 162"
    aria-label="偏差 1 の例。向きは右から左へ反転し、長さは 3 倍になって偏差は負の 3。">
    <line x1={x0} x2={x0} y1={22} y2={131} stroke={soft} strokeWidth="1.8" strokeDasharray="4 4"/>
    <Label x={x0} y={145} tex="0" color={ink}/>
    {[1,1-4*p].map((d,i)=>{
      const y=i?106:51,x=x0+d*unit;
      return <g key={i}>
        <line x1="37" x2="329" y1={y} y2={y} stroke={soft} strokeWidth="1.7"/>
        <line data-delta="" x1={x0} x2={x} y1={y} y2={y} stroke={teal} strokeWidth="4.5"/>
        <circle cx={x} cy={y} r="6" fill={teal}/>
        {(i===0||p===1)&&<Label x={x} y={y-28} tex={i?"-3":"+1"} color={teal}/>}
        {i===1&&p===1&&[1,2].map(j=><line key={j} x1={x0-unit*j} x2={x0-unit*j} y1={y-7} y2={y+7} stroke={teal} strokeWidth="2.4"/>)}
      </g>;
    })}
  </svg>;
}

function Scene({task,reduced}:{task:DataChangeTask;reduced:boolean}){
  const t=useSweep(reduced,3100);
  if(task.mode==="reverse")return <Reverse t={t}/>;
  const View=task.mode==="mean"?Mean:task.mode==="order"?Order:Translate;
  return <View t={t} values={task.values}/>;
}
export default function DataChanges({task}:{task:DataChangeTask}){
  return <MovingFigure className="data-changes">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
