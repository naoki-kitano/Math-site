"use client";
import {Fragment} from "react";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type CommonFactorTask={mode:"minimum"|"maximum"|"rods"|"signals"};

const ink="#14304c",teal="#006c74",gold="#915100";
const powers=[[2,0,1],[1,1,1]],primes=[2,3,7];
const slot=(i:number)=>108+68*i;
function Compare({t,minimum}:{t:number;minimum:boolean}){
 const pick=(i:number)=>minimum?Math.min(powers[0][i],powers[1][i]):Math.max(powers[0][i],powers[1][i]);
 const end=primes.reduce((value,p,i)=>value*p**pick(i),1);
 const show=phase(t,.76,.93);
 return <svg fill="none" viewBox="0 0 300 170" data-time={t} role="img" aria-label={minimum?
   "素因数2、3、7の指数を比べて小さい方を取ると1、0、1。最大公約数は14。":
   "素因数2、3、7の指数を比べて大きい方を取ると2、1、1。最小公倍数は84。"}>
  {powers.map((row,j)=>{
   const y=j?145:25;
   return <g key={j}>
    <Label x={43} y={y} color={ink} width={74} tex={(j?42:28)+"="}/>
    {row.map((power,i)=>{
     const chosen=power===pick(i);
     return <g key={i} data-cell={j+"-"+i}>
      <rect x={slot(i)-20} y={y-21} width={40} height={42} rx={5} fill={teal} fillOpacity={chosen ? .15*phase(t,.02,.17):0}/>
      <Label x={slot(i)} y={y} color={chosen?teal:ink} tex={primes[i]+"^"+power}/>
      {i<2&&<Label x={slot(i)+34} y={y} width={24} tex={"\\times"} color={ink}/>}
     </g>;
    })}
   </g>;
  })}
  {primes.map((prime,i)=>{
    const q=phase(t,.15+.13*i,.46+.13*i),x=slot(i),from=powers[0][i]===pick(i)?-1:1;
    const y=85+27*from*(1-q);
    return <g key={i} data-chosen={i} opacity={Math.min(1,3*q)}>
      <Label x={x} y={y} color={teal} tex={prime+"^"+pick(i)}/>
      {i<2&&<g opacity={show}><Label x={x+34} y={85} width={24} color={ink} tex={"\\times"}/></g>}
    </g>;
  })}
  <g opacity={show}><Label x={43} y={85} width={74} color={ink} tex={end+"="}/></g>
 </svg>;
}

function Lengths({t}:{t:number}){
 const x=(n:number)=>32+76*n;
 return <svg role="img" aria-label="14センチずつ切ると、28センチの棒は二本、42センチの棒は三本に分かる。" data-time={t} viewBox="0 0 300 173" fill="none">
  {[2,3].map((count,j)=>{
   const color=j===0?teal:gold,y=43+84*j;
   return <g key={j}>
    <Label x={x(count/2)} y={y-24} tex={14*count+"\\,\\mathrm{cm}"} color={color} width={110}/>
    <rect data-rod={j} x={x(0)} y={y} width={76*count} height={32} fill={color} fillOpacity=".1" stroke={color} strokeWidth={1.6}/>
    {Array.from({length:count},(_,i)=>{
     const show=phase(t,.05+.25*i,.3+.25*i);
     return <Fragment key={i}>
      {i>0&&<line data-notch={i} x1={x(i)} x2={x(i)} y1={y-3} y2={y-3+38*show} stroke={ink} strokeWidth={2}/>}
      <g opacity={show}><Label x={x(i+.5)} y={y+16} color={color} tex="14"/></g>
     </Fragment>;
    })}
   </g>;
  })}
 </svg>;
}

function Signals({t}:{t:number}){
 const progress=phase(t,.04,.88),x=(n:number)=>33+n*(234/84);
 return <svg role="img" aria-label="同時に点灯する時刻0から、28分おきと42分おきの印を並べる。最初に再びそろうのは84分後。" data-time={t} viewBox="0 0 300 165" fill="none">
  <g opacity={phase(t,.88,.97)}>
    <rect x={x(84)-21} y={8} width={42} height={147} fill={teal} fillOpacity={.09} rx={6}/>
    <path d="M267 55V112" stroke={ink} strokeWidth={1.5} strokeDasharray="3 3"/>
  </g>
  {[28,42].map((step,j)=>{
   const color=j===0?teal:gold,y=55+57*j;
   return <g key={j}>
    <path d={`M33 ${y} H267`} stroke="#b9c9d7" strokeWidth={1.4}/>
    <line x1={x(0)} y1={y} x2={x(84*progress)} y2={y} stroke={color} strokeWidth={2.5}/>
    {Array.from({length:1+84/step},(_,i)=>{
     const n=step*i;
     return <g data-at={n} key={n} opacity={progress>=n/84?1:0}>
      <circle cx={x(n)} cy={y} r={5} fill={color}/>
      <Label x={x(n)} y={y+(j?24:-24)} tex={String(n)} color={color}/>
     </g>;
    })}
   </g>;
  })}
 </svg>;
}
function Model({mode,reduced}:{mode:CommonFactorTask["mode"];reduced:boolean}){
 const t=useSweep(reduced,3400);
 if(mode==="rods")return <Lengths t={t}/>;
 if(mode==="signals")return <Signals t={t}/>;
 return <Compare t={t} minimum={mode==="minimum"}/>;
}
export default function CommonFactors({task}:{task:CommonFactorTask}){
 return <MovingFigure className="common-factors">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
