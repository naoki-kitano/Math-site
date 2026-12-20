"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {teal,gold,ink} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type OrderedTask={mode:"median"|"quartiles"};

function Scene({mode,reduced}:OrderedTask&{reduced:boolean}){
  const halves=mode==="quartiles";
  const t=useSweep(reduced,halves?4600:5100);
  const values=halves?[2,1,5,4,8,7,11,10]:[8,3,5,4];
  const sorted=values.slice().sort((a,b)=>a-b);
  const shift=phase(t,.07,.38),swap=halves?shift:phase(t,.42,.64);
  const divide=halves?phase(t,.4,.6):0,join=phase(t,.66,.87);
  const spacing=halves?43:82;
  const position=(i:number)=>196+(i-(values.length-1)/2)*spacing+(i<4?-14:14)*divide;
  const center=(group:number)=>halves?196+(group?1:-1)*100:196;
  const groups=halves?[0,1]:[0];
  return <svg role="img" viewBox="0 0 392 218" data-time={t}
    aria-label={halves?"小さい順に並べ、下の四つの中央の2と4、上の四つの中央の8と10をそれぞれ平均します。第一四分位数は3、第三四分位数は9です。":"小さい順に並べると3、4、5、8。中央の4と5を平均すると4.5です。"}>
    {halves&&<path d="M196 27V187" stroke="#71899d" strokeWidth="2" strokeDasharray="5 4" opacity={divide}/>}
    {values.map((value,i)=>{
      const slot=sorted.indexOf(value),middle=slot%4===1||slot%4===2;
      // Move the largest above the others before interchanging the middle pair.
      const from=halves?i:i===0?3*shift:i-shift;
      const progress=halves||i>1?swap:0;
      const rank=from+(slot-from)*progress;
      const lift=halves?(i%2?-1:1)*39*Math.sin(Math.PI*swap):
        i===0?-50*Math.sin(Math.PI*shift):i>1?(i===2?-1:1)*39*Math.sin(Math.PI*swap):0;
      return <g key={value} data-observation={value}>
        <Label x={position(rank)} y={76+lift} tex={String(value)} color={middle&&swap===1?(slot<4?teal:gold):ink}/>
      </g>;
    })}
    {groups.map(group=>{
      const i=4*group+1,a=sorted[i],b=sorted[i+1],x=center(group),color=group?gold:teal;
      return <g key={i} data-median={group}>
        {join>0&&[i,i+1].map(j=><line key={j} x1={position(j)} x2={position(j)+(x-position(j))*join}
          y1="98" y2={98+32*join} stroke={color} strokeWidth="2.7"/>)}
        <g opacity={phase(t,.87,.98)}>
          <Label x={x} y={170} width={187} height={72} color={color} tex={`\\dfrac{${a}+${b}}2=${(a+b)/2}`}/>
        </g>
      </g>;
    })}
  </svg>;
}

export default function OrderedCenters({task}:{task:OrderedTask}){
  return <MovingFigure className="ordered-centers">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
