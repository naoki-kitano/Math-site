"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

type Pairs=[number,number][];
export type PairedTask=
  | {mode:"plot"|"trend"|"product"|"curve";pairs:Pairs}
  | {mode:"magnitude";coefficients:number[]};
const ink="#183452",teal="#176c82",gold="#936114",light="#ccdbe1";

function Points({mode,pairs,t}:{mode:"plot"|"trend"|"product";pairs:Pairs;t:number}){
  const product=mode==="product",n=product?3:5;
  const left=80,base=210,unit=product?53:33;
  const X=(x:number)=>left+x*unit,Y=(y:number)=>base-y*unit;
  const show=phase(t,.13,.82);
  const label=mode==="plot"?"同一組の横の値と縦の値が交わる位置に点を打つ。":
    product?"横と縦の平均はともに 2。左下の点だけ偏差の積が正で、他の二点は一方の偏差が 0。":
    "左の二点は低く、右の二点は高い。最初の二点は右下がりでも、全体は右上がり。";
  return <svg role="img" data-time={t} viewBox="0 0 360 250"
    aria-label={label+pairs.map(([x,y])=>`(${x},${y})`).join("、")}>
    {Array.from({length:n},(_,i)=>i+1).map(k=><g key={k}>
      <line x1={X(k)} x2={X(k)} y1={base} y2="33" stroke={light}/>
      <line x1={left} x2="268" y1={Y(k)} y2={Y(k)} stroke={light}/>
      <Label x={X(k)} y={base+22} tex={String(k)} color={ink}/>
      <Label x={left-22} y={Y(k)} tex={String(k)} color={ink}/>
    </g>)}
    <path d="M80 32V210H277M74 39L80 32 86 39M270 204L277 210 270 216" fill="none" stroke={ink} strokeWidth="2"/>
    <Label x={left-20} y={base+20} tex="0" color={ink}/>
    <Label x={300} y={base} tex="x" color={ink}/>
    <Label x={left} y={14} tex="y" color={ink}/>
    {mode==="trend"&&[0,1].map(i=><rect key={i} data-group={i}
      x={X(1+3*i)-14} y={Y(i?5:2)-14} width={unit+28} height={(i?2:1)*unit+28} rx="13"
      fill={teal} fillOpacity=".09" stroke={teal} strokeWidth="2" opacity={phase(t,.05+i*.4,.43+i*.4)}/>)}
    {product&&<>
      <path d="M186 33V210M80 104H268" fill="none" stroke={ink} strokeDasharray="5 5" strokeWidth="2"/>
      <rect data-area="" x={X(1)} y={Y(1)-unit*show} height={unit*show} width={unit}
        fill={teal} fillOpacity=".17" stroke={teal} strokeWidth="2.5"/>
      {show===1&&<Label x={X(1.5)} y={Y(1.5)} tex="+1" color={teal}/>}
    </>}
    {pairs.map(([x,y],i)=>{
      const p=phase(t,.19*i,.19*i+.16);
      if(mode!=="plot"||p===0||p===1)return null;
      return <g key={i}>
        <line data-project={i} x1={X(x)} x2={X(x)} y1={base} y2={Y(y*p)} stroke={teal} strokeWidth="3"/>
        <line data-height={i} x1={left} x2={X(x*p)} y1={Y(y)} y2={Y(y)} stroke={gold} strokeWidth="3"/>
      </g>;
    })}
    {pairs.map(([x,y],i)=>mode==="plot"&&t<.19*i+.16?null:
      <circle key={i} cx={X(x)} cy={Y(y)} r={6.5} fill={mode==="trend"&&i===2?ink:teal} stroke="white" strokeWidth="1.2"/>)}
  </svg>;
}

function Magnitude({coefficients,t}:{coefficients:number[];t:number}){
  return <svg viewBox="0 0 360 181" role="img" data-time={t}
    aria-label="相関係数の目盛りで 0 からの距離を比べる。A の負の 0.9 の方が B の正の 0.4 よりも遠い。">
    {[-1,0,1].map(x=><g key={x}>
      <line x1={180+143*x} x2={180+143*x} y1={39} y2={158} stroke={x?light:ink} strokeDasharray="4 4" strokeWidth={1.7}/>
      <Label x={180+143*x} y={18} tex={String(x)} color={ink}/>
    </g>)}
    {coefficients.map((r,i)=>{
      const y=i?139:78,p=phase(t,.08+.1*i,.77+.1*i),x=180+143*r*p,c=i?gold:teal;
      return <g key={i}>
        <line x1={37} x2={323} y1={y} y2={y} stroke={light}/>
        <line data-r={i} x1={180} x2={x} y1={y} y2={y} stroke={c} strokeWidth="5"/>
        <circle cx={x} cy={y} r="6.4" fill={c}/>
        {p===1&&<Label x={i?255:104} y={y-25} tex={`r_{${i?"B":"A"}}=${r}`} width={120} color={c}/>}
      </g>;
    })}
  </svg>;
}

function Curve({pairs,t}:{pairs:Pairs;t:number}){
  const X=(x:number)=>180+99*x,Y=(y:number)=>184-135*y;
  const amount=phase(t,.04,.55),arc=phase(t,.51,.94);
  return <svg viewBox="0 0 360 226" role="img" data-time={t}
    aria-label="三点は放物線上。横の平均は 0、縦の平均は 3 分の 2。左と右で偏差の積は符号だけが違い、和は 0。">
    {[0,1].map(i=><rect key={i} data-side={i} x={X(i-1)} y={Y(1)} width={99} height={45*amount}
      fill={i?teal:gold} fillOpacity=".13" stroke={i?teal:gold} strokeWidth="2"/>)}
    <path d="M31 184H314M180 24V194M307 178L314 184 307 190M174 31L180 24 186 31" stroke={ink} fill="none" strokeWidth={2}/>
    <line x1="54" x2="298" y1="94" y2="94" stroke={ink} strokeWidth="1.8" strokeDasharray="5 5"/>
    <Label x={326} y={94} tex={String.raw`\bar y`} color={ink}/>
    <Label x={336} y={184} tex="x" color={ink}/>
    <Label x={200} y={18} tex="y" color={ink}/>
    <Label x={160} y={32} tex="1" color={ink}/>
    <path d="M175 49H185M81 179V189M279 179V189" stroke={ink} strokeWidth="2"/>
    <path data-parabola="" d="M81 49Q180 319 279 49" pathLength="1" strokeDasharray="1" strokeDashoffset={1-arc}
      fill="none" stroke={teal} strokeWidth="3"/>
    {pairs.map(([x,y])=><g key={x}>
      <circle cx={X(x)} cy={Y(y)} r={6} fill={ink}/>
      <Label x={X(x)} y={208} color={ink} tex={String(x)}/>
    </g>)}
  </svg>;
}

function Scene({task,reduced}:{task:PairedTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="plot"?4160:2960);
  if(task.mode==="magnitude")return <Magnitude coefficients={task.coefficients} t={t}/>;
  if(task.mode==="curve")return <Curve pairs={task.pairs} t={t}/>;
  return <Points pairs={task.pairs} mode={task.mode} t={t}/>;
}
export default function PairedValues({task}:{task:PairedTask}){
  return <MovingFigure className="paired-values">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
