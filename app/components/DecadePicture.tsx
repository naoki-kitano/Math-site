"use client";
import {logBounds,hundredths,type DecadeTask} from "../content/decade";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const colors=["#176c82","#936114"];
const unit=(t:number)=>Math.min(1,Math.max(0,t));

function Interval({task,reduced}:{task:DecadeTask;reduced:boolean}){
  const t=useSweep(reduced,3600);
  const {endpoints,floor,low,high}=logBounds(task);
  const x=(value:number)=>26+288*(value-100*floor)/100;
  const label=`常用対数の上下限0.30と0.31をそれぞれ${task.power}倍すると、${hundredths(low)}と${hundredths(high)}の間。${task.power<0?"左右の順序が逆になる。":""}`;
  return <svg viewBox="0 0 340 188" role="img" aria-label={label} data-time={t}>
    <Label x={170} y={19} tex={String.raw`<\log 2<`} width={120}/>
    <line x1="26" y1="133" x2="314" y2="133" stroke="#768797" strokeWidth="1.6" data-interval=""/>
    {[floor,floor+1].map(n=><g key={n}>
      <line x1={x(100*n)} y1="125" x2={x(100*n)} y2="141" stroke="#153553" strokeWidth="2"/>
      <Label x={x(100*n)} y={164} tex={String(n)}/>
    </g>)}
    <line data-bound-range="" x1={x(low)} y1="133" x2={x(high)} y2="133" stroke="#087764" strokeWidth="5" opacity={unit((t-.83)/.09)}/>
    {endpoints.map((v,i)=>{
      const color=colors[i],from=i?252:88,to=x(v);
      // Move each endpoint separately. With a negative multiplier their
      // paths cross, but the two markers never occupy the same spot.
      const p=unit((t-(i ? .49 : .05))/.34);
      const cx=from+(to-from)*p,cy=38+95*p;
      return <g key={i} data-endpoint={i}>
        <Label x={from} y={19} tex={hundredths(30+i)} color={color} width={76}/>
        <line x1={from} y1="38" x2={cx} y2={cy} stroke={color} strokeWidth="2" strokeDasharray="5 3"/>
        <circle cx={cx} cy={cy} r="5" fill="white" stroke={color} strokeWidth="3"/>
        {p===1&&<Label x={to} y={164} tex={hundredths(v)} color={color} width={70}/>}
      </g>;
    })}
  </svg>;
}
export default function DecadePicture({task}:{task:DecadeTask}){
  return <MovingFigure className="decade-picture" data-passage="decade">
    {reduced=><Interval task={task} reduced={reduced}/>}
  </MovingFigure>;
}
