"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type OddRemainderTask={left:-2;right:1};
const X=(x:number)=>192+76*x;
const Y=(x:number)=>58-18*x**3;
const arc=(a:number,b:number)=>Array.from({length:81},(_,i)=>{
  const x=a+(b-a)*i/80;
  return `${X(x)},${Y(x)}`;
}).join(" ");
const region=(a:number,b:number)=>`${X(a)},58 ${arc(a,b)} ${X(b)},58`;

function Symmetry({left,right,reduced}:OddRemainderTask&{reduced:boolean}){
  const time=useSweep(reduced,4350);
  const u=right*phase(time,.08,.48);
  const l=-right+(left+right)*phase(time,.64,.92);
  return <svg viewBox="0 0 370 230" role="img" data-time={time}
    aria-label="三次関数のグラフで、原点の左右に同じ幅ずつ取ります。マイナス 1 から 1 までの積分が打ち消し合い、マイナス 2 からマイナス 1 の部分が残ります。">
    <path d="M16 58H332M192 9V216" fill="none" stroke="#73879b" strokeWidth="1.5"/>
    <path d="M40 58V202H192M116 58V76M268 58V40" fill="none" stroke="#73879b" strokeWidth="1.6" strokeDasharray="4 3"/>
    <polygon data-tail="" points={region(l,-right)} fill={gold} fillOpacity=".23" stroke={gold} strokeWidth="2.2"/>
    {[-1,1].map(sign=><g key={sign}>
      <polygon data-pair={sign} points={region(0,sign*u)} fill={teal} fillOpacity=".21"/>
      <line data-height={sign} x1={X(sign*u)} x2={X(sign*u)} y1={58} y2={Y(sign*u)} stroke={teal} strokeWidth="2.4"/>
    </g>)}
    <polyline points={arc(left,right)} fill="none" stroke={ink} strokeWidth="2.7"/>
    {[-u,u].map((v,i)=><circle key={i} cx={X(v)} cy={Y(v)} r="4" fill={teal}/>)}
    <Label x={348} y={58} width={32} tex="x"/>
    <Label x={174} y={15} width={30} tex="y"/>
    <Label x={310} y={20} width={94} tex="y=x^3"/>
    <Label x={40} y={38} width={45} tex="-2"/>
    <Label x={116} y={38} width={44} tex="-1"/>
    <Label x={210} y={79} width={30} tex="0"/>
    <Label x={268} y={79} width={30} tex="1"/>
    <Label x={220} y={202} width={46} tex="-8"/>
    <Label x={279} y={123} width={156} tex="0\le t\le1" color={teal}/>
    <Label x={279} y={154} width={173} tex="(-t)^3+t^3=0" color={teal}/>
  </svg>;
}

export default function OddRemainder({task}:{task:OddRemainderTask}){
  return <MovingFigure className="odd-remainder">{reduced=><Symmetry {...task} reduced={reduced}/>}</MovingFigure>;
}
