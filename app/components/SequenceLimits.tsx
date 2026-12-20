"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SequenceLimitTask={mode:"translate"|"powers"|"bounds"|"growth"};

function Translate({t}:{t:number}){
  const q=phase(t,.36,.88);
  return <svg viewBox="0 0 370 254" role="img" data-time={t}
    aria-label="マイナス5分の2の累乗は0をはさんで縮みます。各点を上へ3だけ移すと、近づく高さも0から3へ移ります。">
    <path d="M43 9V218M43 191H295" stroke={ink} strokeWidth="1.6" fill="none"/>
    <Label x={21} y={191} width={39} tex="0"/>
    <Label x={21} y={53} width={39} tex="3"/>
    <Label x={339} y={231} width={42} tex="n"/>
    <Label x={336} y={191} width={62} height={43} tex="a_n" color={teal}/>
    <g opacity={phase(q,.85,1)}>
      <Label x={336} y={53} width={62} height={43} tex="b_n" color={gold}/>
    </g>
    <path d={`M43 ${191-138*q}H295`} stroke={gold} strokeDasharray="6 5" opacity={phase(q,0,.14)} strokeWidth="1.7"/>
    {[1,2,3,4,5,6].map(n=>{
      const x=32+40*n,y=191-46*(-.4)**n,show=phase(t,.05*(n-1),.05*n);
      return <g key={n} data-n={n}>
        <Label x={x} y={231} tex={String(n)} width={32}/>
        <circle cx={x} cy={y} r="5" fill={teal} opacity={show}/>
        <g opacity={phase(q,0,.08)}>
          <line x1={x} x2={x} y1={y-6} y2={y-138*q} stroke={gold} strokeWidth="1.3" opacity=".55" strokeDasharray="4 5"/>
          <circle cx={x} cy={y-138*q} r="5" fill={gold}/>
        </g>
      </g>;
    })}
    <g opacity={phase(q,.1,.24)}>
      <path d={`M302 184V${184-121*q}l-6 9m6 -9l6 9`} fill="none" stroke={gold} strokeWidth="2.7"/>
      <Label x={339} y={122} tex="+3" color={gold} width={59}/>
    </g>
  </svg>;
}

function Powers({t}:{t:number}){
  return <svg viewBox="0 0 396 174" data-time={t} role="img"
    aria-label="マイナス3を累乗すると偶数乗だけ正です。3を累乗して負号を付けた値はどの項も負です。">
    <path d="M106 4V170M3 53H393M3 112H393" stroke="#c9d7df" strokeWidth="2"/>
    <Label x={53} y={27} tex="n"/>
    <Label x={53} y={82} tex="(-3)^n" width={104} height={49} color={teal}/>
    <Label x={53} y={141} tex="-3^n" width={104} height={49} color={gold}/>
    {[1,2,3,4].map((n,i)=>{
      const x=142+72*i,q=phase(t,.05+.21*i,.22+.21*i);
      return <g key={n} data-power={n}>
        <Label x={x} y={27} tex={String(n)}/>
        <g opacity={q}>
          {n%2===0&&<rect x={x-32} width="64" y="57" height="49" rx="5" fill="#daefed"/>}
          <Label x={x} y={82} width={72} tex={String((-3)**n)} color={teal}/>
          <Label x={x} y={141} width={72} tex={String(-(3**n))} color={gold}/>
        </g>
      </g>;
    })}
  </svg>;
}
function Bounds({t}:{t:number}){
  return <svg viewBox="0 0 364 206" data-time={t} role="img"
    aria-label="第1項は2から5までの間。番号を2、4、8と増やすと、3から左へn分の1、右へn分の2の範囲が両側から狭まります。">
    {[2,3,4,5].map(u=>{
      const x=94+82*(u-2);
      return <g key={u}>
        <Label x={x} y={19} width={40} tex={String(u)} color={u===3?gold:ink}/>
        <path d={`M${x} 36V199`} stroke={u===3?gold:"#b5c7d4"} strokeDasharray={u===3?"5 5":undefined} strokeWidth={u===3?2.2:1.5}/>
      </g>;
    })}
    {[1,2,4,8].map((n,i)=>{
      const y=55+i*42,p=phase(t,.04+.23*i,.21+.23*i);
      const l=176-82/n,r=176+164/n;
      return <g key={n} data-band={n}>
        <Label x={39} y={y} width={77} height={39} tex={`n=${n}`}/>
        <g opacity={p} fill={teal}>
          <rect x={l} y={y-9} width={r-l} height="18" opacity=".17"/>
          <path d={`M${l} ${y}H${r}`} stroke={teal} strokeWidth="2.4"/>
          <circle cx={l} cy={y} r="4"/>
          <circle cx={r} cy={y} r="4"/>
        </g>
      </g>;
    })}
  </svg>;
}

function Growth({t}:{t:number}){
  return <svg viewBox="0 0 370 208" data-time={t} role="img"
    aria-label="部分和は1、3、7、15。足す量が毎回2倍になり、部分和が増え続けます。">
    {[1,2,3,4].map((n,i)=>{
      const y=29+i*50,start=.03+.23*i,q=phase(t,start,start+.17),before=2**i-1;
      return <g key={n} data-sum={n}>
        <Label x={29} y={y} width={56} height={43} tex={`S_${n}`}/>
        <g opacity={phase(q,0,.08)}>
          <rect x="64" y={y-13} width={16*before} height="26" fill={teal}/>
          <rect x={64+16*before} y={y-13} width={16*2**i*q} height="26" fill={gold}/>
        </g>
        <g opacity={phase(q,.76,1)}>
          <Label x={64+16*(2**n-1)+29} y={y} width={50} tex={String(2**n-1)}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Scene({mode,reduced}:SequenceLimitTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="translate"?4900:4000);
  if(mode==="translate")return <Translate t={t}/>;
  if(mode==="powers")return <Powers t={t}/>;
  if(mode==="bounds")return <Bounds t={t}/>;
  return <Growth t={t}/>;
}
export default function SequenceLimits({task}:{task:SequenceLimitTask}){
  return <MovingFigure className="sequence-limits">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
