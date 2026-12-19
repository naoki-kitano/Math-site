"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type RootLengthsTask={unit:number;left:2;right:3};
const ink="#153553",first="#176c82",second="#936114";
const root=(n:number)=>"\\sqrt{"+n+"}";
const clamp=(t:number)=>Math.max(0,Math.min(t,1));
const side=46,base=174,start=55;

function Lengths({task,reduced}:{task:RootLengthsTask;reduced:boolean}){
  const t=useSweep(reduced,5300);
  const {unit,left,right}=task;
  const grid=clamp((t-.08)/.20),join=clamp((t-.41)/.34);
  const gap=24*(1-join*join*(3-2*join)),total=clamp((t-.78)/.16);
  const end=start+side*(left+right);
  const description=`面積${unit*left**2}と${unit*right**2}の正方形を、面積${unit}の正方形で区切る。底辺はそれぞれ小さい正方形の辺${left}本分と${right}本分。つなぐと${left+right}本分。`;
  return <svg viewBox="0 0 340 248" role="img" data-time={t} aria-label={description}>
    {[left,right].map((n,i)=>{
      const x=i?start+side*left+gap:start-gap,y=base-n*side,w=n*side;
      const tone=i?second:first;
      const value=root(unit*n*n);
      return <g key={i} data-units={n}>
        <Label x={i?x+w/2:76} y={y-21} width={136} color={tone}
          tex={grid===1?value+"="+n+root(unit):value}/>
        <rect x={x} y={y} width={w} height={w} fill={tone} fillOpacity=".06" stroke={tone} strokeWidth="1.8"/>
        {Array.from({length:n-1},(_,j)=>{
          const offset=side*(j+1);
          return <path key={j} d={`M${x+offset} ${y}v${w*grid} M${x} ${y+offset}h${w*grid}`} stroke={tone} strokeWidth="1.5"/>;
        })}
        <g opacity={grid}>
          <path d={`M${x} ${base}h${w}`} stroke={tone} strokeWidth="4.5"/>
          {Array.from({length:n},(_,j)=>
            <Label key={j} x={x+(j+.5)*side} y={193} width={side} tex={root(unit)} color={tone}/>)}
        </g>
      </g>;
    })}
    <g data-length="" opacity={total}>
      <path d={`M${start} 207v6H${end}v-6`} fill="none" stroke={ink} strokeWidth="1.6"/>
      <Label x={170} y={232} width={100} tex={String(left+right)+root(unit)} color={ink}/>
    </g>
  </svg>;
}
export default function RootLengths({task}:{task:RootLengthsTask}){
  return <MovingFigure className="root-lengths" data-passage="root-lengths">
    {reduced=><Lengths task={task} reduced={reduced}/>}
  </MovingFigure>;
}
