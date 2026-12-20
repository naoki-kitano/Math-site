"use client";
import {useId} from "react";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type RootGraphTask={mode:"domain"|"equation"};

// Sampling in the square root makes the nearly vertical end of the curve smooth.
function rootPath(right:number,point:(u:number)=>[number,number]){
  return Array.from({length:121},(_,i)=>point(right*i/120).join(",")).join(" ");
}
const guide="#6a859a",dash="5 5";
const domainCurve=rootPath(Math.sqrt(7),u=>[139+28*(4-u*u),210-28*(u+2)]);
const equationCurve=rootPath(Math.sqrt(20),u=>[174+24*(u*u/2-4),148-24*u]);

function Domain({t}:{t:number}){
  const clip=useId(),q=phase(t,.12,.8);
  const x=251-196*q,y=154-28*Math.sqrt(7*q);
  const top=y+(42-y)*phase(t,.8,.95);
  return <svg role="img" viewBox="0 0 356 265" data-time={t}
    aria-label="端点は (4,2)。曲線上の点を左へ動かすと高さは増え続けます。横軸では4以下、縦軸では2以上の範囲です。">
    <defs><clipPath id={clip}><rect x="55" y="42" width="252" height="196"/></clipPath></defs>
    <path d="M55 210H307M139 238V42" fill="none" stroke={guide} strokeWidth="1.6"/>
    <g clipPath={`url(#${clip})`}>
      <polyline data-radical="" points={domainCurve} fill="none" stroke={ink} strokeWidth="3"/>
      <path d="M139 154H251V210" stroke={guide} strokeDasharray={dash} strokeWidth="1.9" fill="none"/>
      <path data-projection="" d={`M139 ${y}H${x}V210`} fill="none" stroke={guide} strokeDasharray={dash} opacity={1-phase(t,.79,.86)} strokeWidth="2"/>
    </g>
    <line data-input="" x1={251} y1={210} x2={x} y2={210} stroke={teal} strokeWidth="4"/>
    <line data-output="" x1={139} y1={154} x2={139} y2={top} stroke={gold} strokeWidth="4"/>
    <path d="M67 202L55 210L67 218" stroke={teal} strokeWidth="3.5" fill="none" opacity={phase(t,.8,.87)}/>
    <path d="M131 54L139 42L147 54" stroke={gold} strokeWidth="3.5" fill="none" opacity={phase(t,.95,1)}/>
    <circle cx="251" cy="210" r="5.5" fill={teal}/>
    <circle cx="139" cy="154" r="5.5" fill={gold}/>
    <circle cx="251" cy="154" r="5" fill={ink}/>
    <circle data-moving="" cx={x} cy={y} r="6" opacity={1-phase(t,.76,.8)} fill={ink}/>
    <Label x={328} y={210} tex="x"/>
    <Label x={139} y={18} tex="y"/>
    <Label x={119} y={230} tex="O"/>
    <Label x={251} y={232} tex="4" color={teal}/>
    <rect x="106" y="139" width="24" height="30" fill="#fff"/>
    <Label x={118} y={154} tex="2" color={gold}/>
    <Label x={291} y={131} width={98} height={39} tex="(4,2)" color={ink}/>
  </svg>;
}

function Equation({t}:{t:number}){
  const clip=useId(),u=-2+6*phase(t,.27,.78);
  const x=174+24*u,top=148-24*Math.sqrt(2*u+8),bottom=148-24*u;
  const done=phase(t,.78,.94);
  return <svg role="img" viewBox="0 0 356 235" data-time={t}
    aria-label="横座標がマイナス2のとき、根号の曲線の高さは2、直線はマイナス2で異なります。横座標が4で高さも4になり、二つの点が重なります。">
    <defs><clipPath id={clip}><rect x="30" y="28" width="288" height="192"/></clipPath></defs>
    <path d="M30 148H318M174 220V28" fill="none" stroke={guide} strokeWidth="1.6"/>
    <g clipPath={`url(#${clip})`}>
      <line x1="102" y1="220" x2="294" y2="28" stroke={gold} strokeWidth="3"/>
      <polyline data-radical="" points={equationCurve} fill="none" stroke={teal} strokeWidth="3"/>
      <path d="M126 100V151M126 188V196" stroke={guide} strokeDasharray={dash} strokeWidth="2.1" fill="none"/>
      <circle cx="78" cy="148" r="4" fill={teal}/>
      <circle cx="126" cy="100" r="4.7" fill={teal}/>
      <circle cx="126" cy="196" r="4.7" fill={gold}/>
      <line data-gap="" x1={x} x2={x} y1={top} y2={bottom} stroke={ink} strokeWidth="2" opacity={phase(t,.39,.46)}/>
      <circle data-root="" cx={x} cy={top} r="6" fill={teal}/>
      <circle data-line="" cx={x} cy={bottom} r="6" fill={gold}/>
      <g opacity={done}>
        <path d="M270 148V52" stroke={guide} strokeWidth="2" strokeDasharray={dash}/>
        <circle cx="270" cy="52" r="6" fill={ink}/>
      </g>
    </g>
    <Label x={335} y={148} width={38} tex="x"/>
    <Label x={174} y={14} tex="y"/>
    <Label x={193} y={168} tex="O"/>
    <Label x={78} y={169} tex="-4"/>
    <Label x={126} y={169} width={55} tex="-2"/>
    <g opacity={done}><Label x={270} y={169} tex="4"/></g>
    <Label x={83} y={40} width={164} height={61} tex="y=\sqrt{2x+8}" color={teal}/>
    <Label x={309} y={109} width={89} height={38} tex="y=x" color={gold}/>
  </svg>;
}

function Scene({mode,reduced}:RootGraphTask&{reduced:boolean}){
  const t=useSweep(reduced,5100);
  return mode==="domain"?<Domain t={t}/>:<Equation t={t}/>;
}
export default function RootGraph({task}:{task:RootGraphTask}){
  return <MovingFigure className="root-graph">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
