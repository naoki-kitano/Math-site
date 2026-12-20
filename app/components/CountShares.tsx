"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold,grid,pale} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ShareTask={mode:"class"|"red"|"complement"|"estimate"};
const red="#b3413f";

function Rows({t}:{t:number}){
  const highlight=phase(t,.13,.46),gap=phase(t,.46,.76)*12;
  return <svg viewBox="0 0 356 204" data-time={t} role="img" aria-label="32人を8人ずつの四つの組に分けると、この階級の8人は一組分です。">
    {Array.from({length:32},(_,i)=>{
      const x=64+(i%8)*29,y=53+Math.floor(i/8)*34-(i<8?gap:0);
      return <circle data-row={Math.floor(i/8)} key={i} cx={x} cy={y} r="10.5" stroke={teal} strokeWidth="1.8" fill={teal} fillOpacity={i<8?.15+.85*highlight:.15}/>;
    })}
    <path d="M35 27H25V169H35" stroke={ink} strokeWidth="2" fill="none"/>
    <Label x={26} y={187} tex="32" color={ink}/>
    <g opacity={highlight}>
      <path d={`M287 ${40-gap}h8v26h-8`} stroke={teal} strokeWidth="2" fill="none"/>
      <Label x={319} y={53-gap} tex="8" color={teal}/>
    </g>
  </svg>;
}

function Outcomes({t,cards}:{t:number;cards:boolean}){
  const n=cards?5:7,dx=cards?62:46,select=phase(t,.16,.64);
  const x=(i:number)=>178+(i-(n-1)/2)*dx;
  const a=x(cards?1:0)-dx*.4,b=x(4)+dx*.4;
  const color=cards?teal:red;
  return <svg viewBox="0 0 356 214" data-time={t} role="img" aria-label={cards?
    "1から5の5枚のうち、1のカードだけを残すと、ほかの4枚が1ではないカードです。":
    "同じ確率で引く7個の玉のうち、赤玉5個をまとめます。白玉は2個です。"}>
    {Array.from({length:n},(_,i)=>{
      const chosen=cards?i>0:i<5;
      const y=95-(chosen?58*select:0);
      return <g data-outcome={i} key={i}>
        {cards?<><rect x={x(i)-23} y={y-30} width="46" height="60" rx="5" fill={chosen?pale:"#fff4db"} stroke={chosen?teal:gold} strokeWidth="2.4"/>
          <Label x={x(i)} y={y} tex={String(i+1)} color={chosen?teal:gold}/></>:
          <circle cx={x(i)} cy={y} r="16" fill={chosen?red:"white"} stroke={chosen?red:ink} strokeWidth="2.3"/>}
      </g>;
    })}
    <g opacity={phase(t,.64,.81)}>
      <path d={`M${a} 75v8H${b}v-8`} stroke={color} fill="none" strokeWidth="2.4"/>
      <Label x={(a+b)/2} y={105} color={color} tex={cards?"4":"5"}/>
    </g>
    <path d="M24 144v9H332v-9" stroke={ink} strokeWidth="2.4" fill="none"/>
    <Label x={178} y={181} tex={String(n)} color={ink}/>
  </svg>;
}

function Estimate({t}:{t:number}){
  return <svg viewBox="0 0 356 202" data-time={t} role="img" aria-label="調べた100個の20倍が全体の2000個です。赤玉も同じ割合だと見積もると、15個の20倍で約300個です。">
    <path d="M10 106H346" stroke={grid} strokeWidth="1.5"/>
    {[false,true].map((isRed,i)=>{
      const y=68+106*i,q=isRed?phase(t,.53,.84):phase(t,.09,.4);
      const x=142+84*q,color=isRed?red:ink;
      return <g key={i} data-estimate={i}>
        <Label x={34} y={y} words={isRed?"赤玉":"合計"} width={65} height={44} color={color}/>
        <Label x={96} y={y} tex={isRed?"15":"100"} width={61} color={color}/>
        <g opacity={q>0?1:0}>
          <path d={`M136 ${y}H${x}m-9 -6l9 6l-9 6`} fill="none" stroke={color} strokeWidth="2.5"/>
          <Label x={181} y={y-28} tex="\times20" width={89} height={41} color={color}/>
        </g>
        <g opacity={isRed?phase(t,.84,.94):1}>
          <Label x={292} y={y} tex={isRed?"\\text{約}\\,300":"2000"} width={116} height={45} color={color}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Scene({mode,reduced}:ShareTask&{reduced:boolean}){
  const t=useSweep(reduced,3800);
  if(mode==="class")return <Rows t={t}/>;
  if(mode==="estimate")return <Estimate t={t}/>;
  return <Outcomes t={t} cards={mode==="complement"}/>;
}

export default function CountShares({task}:{task:ShareTask}){
  return <MovingFigure className="count-shares">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
