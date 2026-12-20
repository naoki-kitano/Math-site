"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type ReadingTask={mode:"line"|"reflection"};
const axis="#72869a";

function Intercept({t}:{t:number}){
  const x=118,y=54,unit=35,right=unit*phase(t,.17,.43),down=2*unit*phase(t,.45,.74);
  return <svg viewBox="0 0 352 238" role="img" data-time={t} aria-label="切片 4 から、右に 1 進むと 2 下がります。傾きは負の 2 です。">
    <path d="M14 194H316M118 36V226" fill="none" stroke={axis} strokeWidth="1.7"/>
    <Label x={333} y={194} tex="x" width={28} color={ink}/>
    <Label x={119} y={16} tex="y" width={28} color={ink}/>
    <Label x={98} y={215} tex="O" width={30} color={ink}/>
    <path d="M106 30L204 226" stroke={ink} strokeWidth="2.6"/>
    <Label x={265} y={50} tex="y=-2x+4" color={ink} width={168} height={51}/>
    <circle cx={x} cy={y} r="6" fill={ink}/>
    <Label x={83} y={y} tex="4" color={ink}/>
    <g strokeWidth="3.5" strokeLinecap="round">
      <line x1={x} y1={y} data-run="" x2={x+right} y2={y} stroke={teal}/>
      <line x1={x+unit} y1={y} data-rise="" x2={x+unit} y2={y+down} stroke={gold}/>
    </g>
    <g opacity={phase(t,.34,.47)}>
      <Label x={159} y={26} width={61} height={44} tex="+1" color={teal}/>
    </g>
    <g opacity={phase(t,.61,.75)}>
      <Label x={189} y={89} width={62} height={46} tex="-2" color={gold}/>
    </g>
    <g opacity={phase(t,.73,.86)}>
      <path d="M118 124H153V194" stroke={axis} strokeWidth="1.8" strokeDasharray="5 4" fill="none"/>
      <Label x={94} y={124} tex="2" width={35} color={ink}/>
      <Label x={153} y={215} tex="1" width={28} color={ink}/>
    </g>
    <circle data-tip="" cx={x+right} cy={y+down} r="5.5" fill={ink}/>
  </svg>;
}

function Reflection({t}:{t:number}){
  const u=2*phase(t,.08,.77),y=42+36*u*u;
  return <svg viewBox="0 0 352 238" role="img" data-time={t} aria-label="放物線上で左右に同じだけ離れた二点は同じ高さです。横が負の 2 と正の 2 で、縦はともに負の 4 です。">
    <path d="M16 42H315M176 31V231" fill="none" stroke={axis} strokeWidth="1.6"/>
    <Label x={333} y={42} tex="x" width={31} color={ink}/>
    <Label x={176} y={14} tex="y" width={32} color={ink}/>
    <Label x={147} y={21} tex="O" width={30} color={ink}/>
    <path d="M95 224.25Q176 -140.25 257 224.25" fill="none" stroke={ink} strokeWidth="2.4"/>
    <line data-level="" stroke={gold} strokeWidth="2.5" x1={176-36*u} y1={y} x2={176+36*u} y2={y}/>
    {[-1,1].map(sign=>{
      const x=176+36*sign*u;
      return <g key={sign} data-side={sign}>
        <line x1={x} x2={x} y1={42} y2={y} stroke={teal} strokeDasharray="6 4" strokeWidth="2"/>
        <circle cx={x} cy={y} r="5.5" fill={teal}/>
        <g opacity={phase(t,.74,.85)}>
          <Label x={176+72*sign} y={21} width={51} height={40} color={teal} tex={String(sign*2)}/>
        </g>
      </g>;
    })}
    <g opacity={phase(t,.79,.94)}><Label x={142} y={212} width={59} height={42} tex="-4" color={gold}/></g>
  </svg>;
}

function Scene({task,reduced}:{task:ReadingTask;reduced:boolean}){
  const t=useSweep(reduced,4200);
  return task.mode==="line"?<Intercept t={t}/>:<Reflection t={t}/>;
}
export default function ReadingGraphs({task}:{task:ReadingTask}){
  return <MovingFigure className="reading-graphs">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
