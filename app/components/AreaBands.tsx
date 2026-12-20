"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type AreaBandsTask={mode:"cross"|"side"};
type Pair=(value:number)=>string;
const points=(a:number,b:number,f:Pair)=>Array.from({length:65},(_,i)=>f(a+(b-a)*i/64)).join(" ");

function Vertical({reduced}:{reduced:boolean}){
  const time=useSweep(reduced,5000);
  const X=(x:number)=>130+88*x;
  const Y=(y:number)=>130-31*y;
  const upperAtZero=(x:number)=>`${X(x)},${Y(1-x*x)}`;
  const lowerAtZero=(x:number)=>`${X(x)},${Y(x*x-1)}`;
  const left=-1+2*phase(time,.04,.5);
  const right=1+phase(time,.62,.98);
  const x=left<1?left:right;
  return <svg viewBox="0 0 370 260" role="img" data-time={time}
    aria-label="マイナス 1 から 1 までは上の曲線が 1 ひく x の 2 乗です。1 で帯の高さが 0 になり、右では x の 2 乗ひく 1 が上になります。">
    <path d="M15 130H340M130 12V242" stroke="#73879b" fill="none" strokeWidth="1.6"/>
    {[[-1,left],[1,right]].map(([a,b],i)=>
      <polygon data-area={i} key={i} fill={i?gold:teal} fillOpacity=".19" points={i
        ?points(a,b,lowerAtZero)+" "+points(b,a,upperAtZero)
        :points(a,b,upperAtZero)+" "+points(b,a,lowerAtZero)}/>)}
    <path d="M306 37V223" stroke="#718797" strokeWidth="1.5" strokeDasharray="5 4"/>
    <polyline points={points(-1,2,lowerAtZero)} fill="none" stroke={gold} strokeWidth="3"/>
    <polyline points={points(-1,2,upperAtZero)} fill="none" stroke={teal} strokeWidth="3"/>
    <path d="M269 20L299 47" stroke={gold} fill="none" strokeWidth="1.7"/>
    <path d="M269 240L299 213" stroke={teal} fill="none" strokeWidth="1.7"/>
    <line data-band="" x1={X(x)} x2={X(x)} y1={Y(Math.abs(1-x*x))} y2={Y(-Math.abs(1-x*x))} stroke={ink} strokeWidth="4.5"/>
    {[-1,1].map(k=><circle key={k} cx={X(k)} cy={130} r="4" fill={ink}/>)}
    <Label x={352} y={130} width={28} tex="x"/>
    <Label x={112} y={18} width={30} tex="y"/>
    <Label x={200} y={19} width={135} color={gold} tex="y=x^2-1"/>
    <Label x={200} y={241} width={135} color={teal} tex="y=1-x^2"/>
    <Label x={32} y={152} width={44} tex="-1"/>
    <Label x={218} y={154} width={27} tex="1"/>
    <Label x={323} y={151} width={27} tex="2"/>
  </svg>;
}

function Horizontal({reduced}:{reduced:boolean}){
  const time=useSweep(reduced,4150);
  const X=(x:number)=>140+80*x;
  const Y=(y:number)=>125-80*y;
  const curve=(y:number)=>`${X(2-3*y*y)},${Y(y)}`;
  const y=-1+2*phase(time,.06,.93);
  return <svg viewBox="0 0 370 244" role="img" data-time={time}
    aria-label="高さがマイナス 1 から 1 へ変わる間、横の帯の左端は直線上、右端は放物線上にあります。高さ 0 で最も長くなります。">
    <path d="M23 125H342M140 10V230" stroke="#73879b" fill="none" strokeWidth="1.6"/>
    <path d="M60 45H140M60 205H140" stroke="#718797" fill="none" strokeWidth="1.5" strokeDasharray="5 4"/>
    <polygon data-area="" points={points(-1,y,curve)+` 60,${Y(y)}`} fill={teal} fillOpacity=".17"/>
    <path d="M278 42L254 90" stroke={teal} fill="none" strokeWidth="1.6"/>
    <polyline points={points(-1,1,curve)} fill="none" stroke={teal} strokeWidth="3"/>
    <path d="M60 34V219" stroke={gold} strokeWidth="3"/>
    <line data-band="" x1={60} x2={X(2-3*y*y)} y1={Y(y)} y2={Y(y)} stroke={ink} strokeWidth="4.5"/>
    {[-1,1].map(k=><circle key={k} cx={60} cy={Y(k)} r="4" fill={ink}/>)}
    <Label x={354} y={125} width={27} tex="x"/>
    <Label x={121} y={17} width={28} tex="y"/>
    <Label x={57} y={17} color={gold} width={94} tex="x=-1"/>
    <Label x={267} y={27} color={teal} width={170} tex="x=2-3y^2"/>
    <Label x={157} y={32} width={28} tex="1"/>
    <Label x={164} y={218} width={44} tex="-1"/>
    <Label x={315} y={146} width={28} tex="2"/>
  </svg>;
}

export default function AreaBands({task}:{task:AreaBandsTask}){
  return <MovingFigure className="area-bands">{reduced=>task.mode==="side"?<Horizontal reduced={reduced}/>:<Vertical reduced={reduced}/>}</MovingFigure>;
}
