"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ArcProjectionTask={radius:1;endX:0.5};
const X=132,Y=215,scale=166;

function Projection({radius,endX,reduced}:ArcProjectionTask&{reduced:boolean}){
  const time=useSweep(reduced,4600);
  const end=Math.asin(endX/radius);
  const t=end*phase(time,.07,.91);
  // t is measured clockwise from the positive y axis.
  const arc=(angle:number,r:number)=>Array.from({length:57},(_,i)=>{
    const a=angle*i/56;
    return `${X+r*Math.sin(a)},${Y-r*Math.cos(a)}`;
  }).join(" ");
  const r=radius*scale,x=X+r*Math.sin(t),y=Y-r*Math.cos(t);
  return <svg viewBox="0 0 370 270" role="img" data-time={time}
    aria-label="半径 1 を縦軸から右へ角 t だけ回すと、横の長さは sin t、縦の長さは cos t です。円弧の右端の x 座標は 2 分の 1 です。">
    <path d="M99 215H335M132 235V12" stroke="#73879b" strokeWidth="1.5" fill="none"/>
    <polyline points={arc(end,r)} stroke="#a8b9c4" strokeWidth="2.6" fill="none"/>
    <polyline data-traced="" points={arc(t,r)} stroke={ink} strokeWidth="4" fill="none"/>
    <polyline points={arc(t,59)} stroke="#60788f" strokeWidth="2.2" fill="none"/>
    <path d="M215 71V220" stroke="#73879b" fill="none" strokeDasharray="5 4" strokeWidth="1.5"/>
    <line data-radius="" x1={X} x2={x} y1={Y} y2={y} stroke={ink} strokeWidth="2.6"/>
    <line data-sine="" x1={X} x2={x} y1={y} y2={y} stroke={teal} strokeWidth="4.5"/>
    <line data-cosine="" x1={X} x2={X} y1={Y} y2={y} stroke={gold} strokeWidth="4.5"/>
    {x-X>16&&<path d={`M132 ${y+11}h11v-11`} fill="none" stroke={ink} strokeWidth="1.5"/>}
    <circle cx={x} cy={y} r="5" fill={ink}/>
    <Label x={350} y={215} width={28} tex="x"/>
    <Label x={110} y={18} width={28} tex="y"/>
    <Label x={109} y={235} width={29} tex="0"/>
    <Label x={108} y={49} width={30} tex="1"/>
    <Label x={215} y={244} height={48} width={38} tex="\frac12"/>
    <Label x={205} y={19} width={136} tex="x=\sin t" color={teal}/>
    <Label x={65} y={134} width={123} tex="y=\cos t" color={gold}/>
    {t>.37&&<Label x={151} y={122} width={31} tex="t"/>}
    <Label x={290} y={71} width={142} height={64} tex="\big(\frac12,\frac{\sqrt3}2\big)"/>
  </svg>;
}

export default function ArcProjection({task}:{task:ArcProjectionTask}){
  return <MovingFigure className="arc-projection">{reduced=><Projection {...task} reduced={reduced}/>}</MovingFigure>;
}
