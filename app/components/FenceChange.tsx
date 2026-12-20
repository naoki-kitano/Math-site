"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type FenceChangeTask={squareSide:number};

function Fence({squareSide:s,reduced}:FenceChangeTask&{reduced:boolean}){
  const t=useSweep(reduced,4700);
  // Unhook the front rail, pivot the two offcuts about their fixed ends,
  // then slide the sides to meet the new ends of the front rail.
  const lift=phase(t,.16,.36),angle=phase(t,.36,.65)*Math.PI/2,spread=phase(t,.65,.84);
  const start=t<=.16,done=t>=.84;
  const cx=196,top=36,unit=39,base=top+3*unit;
  const leg=done?s*3/4:s,width=done?s*3/2:s;
  const bottom=done?`${s/4}+${s}+${s/4}=${width}\\;(\\mathrm m)`:`${s}\\,\\mathrm m`;
  return <svg viewBox="0 0 392 240" data-time={t} role="img"
    aria-label={`壁の側に柵は不要です。一辺${s}メートルの正方形から、左右の柵をそれぞれ${s/4}メートル短くし、手前の柵の両端に足します。面積は${s*s}平方メートルから${s*s*9/8}平方メートルに増えます。`}>
    <Label x={cx} y={15} width={45} words="壁"/>
    <path d="M22 36H370" stroke={ink} strokeWidth="6"/>
    <path d="M118 39V192H274V39" fill="none" stroke={ink} strokeWidth="1.5" strokeDasharray="5 5" opacity={lift*.6}/>
    {(start||done)&&<g data-closed="">
      <rect x={cx-(2+spread)*unit} y={top+3} width={(4+2*spread)*unit} height={unit*(4-lift)-3} fill={teal} opacity=".075"/>
      <Label x={cx} y={top+(4-lift)*unit/2} width={126} tex={`${width*leg}\\,\\mathrm{m}^2`}/>
      <Label x={cx} y={215} width={210} tex={bottom}/>
    </g>}
    <line data-front="" x1={cx-2*unit} x2={cx+2*unit} y1={base+unit*(1-lift)} y2={base+unit*(1-lift)} stroke={teal} strokeWidth="5"/>
    {[-1,1].map(sign=>{
      const x=cx+sign*2*unit,side=x+sign*unit*spread;
      return <g key={sign}>
        <line data-side="" x1={side} x2={side} y1={top} y2={base} stroke={teal} strokeWidth="5"/>
        <line data-offcut="" x1={x} y1={base} x2={x+sign*unit*Math.sin(angle)} y2={base+unit*Math.cos(angle)} stroke={gold} strokeWidth="5"/>
        {(start||done)&&<Label x={side+sign*34} y={top+(4-lift)*unit/2} width={66} tex={`${leg}\\,\\mathrm m`}/>}
        {t>=.65&&!done&&<Label x={x+sign*unit/2} y={base+23} color={gold} tex={String(s/4)} width={32}/>}
      </g>;
    })}
  </svg>;
}

export default function FenceChange({task}:{task:FenceChangeTask}){
  return <MovingFigure className="fence-change">{reduced=><Fence {...task} reduced={reduced}/>}</MovingFigure>;
}
