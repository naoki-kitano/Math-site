"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type TermAndSumTask={mode:"indices"|"parts"|"parity"};

function Indices({t}:{t:number}){
  return <svg viewBox="0 0 382 166" data-time={t} role="img"
    aria-label="項の番号1、2、3をそれぞれ2nひく1に入れると、項の値は1、3、5です。">
    <path d="M190 8V158M284 8V158" stroke="#d4e0e5" strokeWidth="1.5"/>
    <path d="M94 4V162M4 53H378M4 111H378" stroke="#c9d7df" strokeWidth="2"/>
    <Label x={47} y={27} tex="n" color={teal}/>
    <Label x={47} y={81} width={90} tex="2n-1"/>
    <Label x={47} y={137} height={41} tex="a_n" color={gold}/>
    {[1,2,3].map((n,i)=>{
      const x=143+i*94,start=.04+.31*i;
      const enter=phase(t,start,start+.13),out=phase(t,start+.15,start+.28);
      return <g key={n} data-index={n}>
        <Label x={x} y={27} tex={String(n)} color={teal}/>
        <g opacity={enter}>
          <Label x={x} y={81} width={98} height={42} tex={`2\\cdot\\textcolor{${teal}}{${n}}-1`} color={ink}/>
        </g>
        <g opacity={out}>
          <rect x={x-34} y="118" rx="5" width="68" height="38" fill="#fff2da"/>
          <Label x={x} y={137} tex={String(2*n-1)} color={gold}/>
        </g>
      </g>;
    })}
  </svg>;
}

function PartialSum({t}:{t:number}){
  const last=phase(t,.11,.39),sum=phase(t,.48,.91);
  return <svg viewBox="0 0 360 189" data-time={t} role="img"
    aria-label="幅が1、3、5の帯に幅7の第4項を足すと、4項分の幅の合計が16になります。">
    {[1,3,5,7].map((n,i)=>{
      const x=20+20*i*i,w=20*n;
      return <g key={n} data-part={n}>
        <rect x={x} y="73" width={w*(i===3?last:1)} height="38" fill={i===3?"#ffedca":i===1?"#d5ece9":"#e9f6f5"} stroke={i===3?gold:teal} strokeWidth="2"/>
        <g opacity={i===3?phase(last,.65,1):1}>
          <Label x={x+w/2} y={92} tex={String(n)} color={i===3?gold:teal}/>
        </g>
      </g>;
    })}
    <g opacity={last}>
      <Label x={270} y={26} tex="a_4=7" color={gold} width={139} height={46}/>
      <path d="M200 64V53H340V64" stroke={gold} strokeWidth="2.5" fill="none"/>
    </g>
    <g stroke={teal} opacity={Math.min(1,10*sum)} strokeWidth="2.5" fill="none">
      <path d={`M20 120V131H${20+320*sum}`}/>
      <path d="M340 131V120" opacity={phase(sum,.98,1)}/>
    </g>
    <g data-total="" opacity={phase(sum,.7,1)}>
      <Label x={180} y={160} color={teal} tex="S_4=1+3+5+7=16" width={328} height={55}/>
    </g>
  </svg>;
}

function Parity({t}:{t:number}){
  return <svg viewBox="0 0 360 218" data-time={t} role="img"
    aria-label="横に項の番号、縦に項の値を取ると、奇数番目は1、偶数番目は5の高さに並びます。どれだけ先でも差は4です。">
    <path d="M44 29V173H319" fill="none" stroke={ink} strokeWidth="1.8"/>
    <Label x={44} y={15} tex="a_n" height={32} width={60}/>
    <Label x={339} y={173} width={40} tex="n"/>
    {[1,5].map(y=><g key={y}>
      <Label x={21} y={173-y*25} width={36} tex={String(y)}/>
      <path d={`M44 ${173-y*25}H319`} stroke="#657a8d" strokeDasharray="5 5" strokeWidth="1.5"/>
    </g>)}
    {Array.from({length:8},(_,i)=>{
      const n=i+1,x=44+n*31,y=173-25*(3+2*(-1)**n);
      const show=phase(t,.03+.119*i,.12+.119*i);
      return <g key={n}>
        <Label x={x} y={197} tex={String(n)} width={30} color={n%2?teal:gold}/>
        <g data-term={n} opacity={show} transform={`translate(${x} ${y})`}>
          {n%2?<circle r="6" fill={teal}/>:<path d="M-8 0L0 -8L8 0L0 8Z" fill={gold}/>}
        </g>
      </g>;
    })}
  </svg>;
}
function Scene({mode,reduced}:TermAndSumTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="parity"?4500:3800);
  if(mode==="indices")return <Indices t={t}/>;
  if(mode==="parts")return <PartialSum t={t}/>;
  return <Parity t={t}/>;
}
export default function TermAndSum({task}:{task:TermAndSumTask}){
  return <MovingFigure className="term-and-sum">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
