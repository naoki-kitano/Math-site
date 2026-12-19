"use client";
import {useId} from "react";
import {fitted,type InitialValue} from "../content/constant-fit";
import {valueAt} from "../lib/polynomial-variation";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const grey="#7891a2",fit="#176c82",ink="#153553",mark="#936114";
const x=(u:number)=>167+71*u,y=(h:number)=>150-21*h;

function Slide({task,reduced}:{task:InitialValue;reduced:boolean}){
  const clip=useId(),t=useSweep(reduced,4200);
  const {at,target}=task;
  const {curve,height,shift}=fitted(task);
  const part=Math.min(1,Math.max(0,(t-.13)/.74));
  const now=shift*(1-Math.cos(part*Math.PI))/2;
  const h=2.5;
  const path=(k:number)=>`M${x(-h)} ${y(valueAt(curve,-h)+k)} Q${x(0)} ${y(k-h*h)} ${x(h)} ${y(valueAt(curve,h)+k)}`;
  const cx=x(at),cy=y(target),start=y(height),active=y(height+now);
  const label=`x=${at}で高さ${height}の曲線を${Math.abs(shift)}だけ${shift<0?"下":"上"}へ動かすと、点(${at},${target})を通る。どの位置でも傾きは変わらない。`;
  return <svg viewBox="0 0 340 225" role="img" aria-label={label} data-time={t}>
    <defs><clipPath id={clip}><rect x="12" y="8" width="302" height="200"/></clipPath></defs>
    <path d="M13 150H310 M167 8V214" stroke={grey} strokeWidth="1.25"/>
    <Label x={324} y={150} tex="x" width={28}/>
    <Label x={184} y={16} tex="y" width={30}/>
    <g clipPath={`url(#${clip})`}>
      <path data-family="base" d={path(0)} stroke={grey} strokeWidth="2" strokeDasharray="5 4" fill="none"/>
      <path data-family="moving" d={path(now)} stroke={fit} strokeWidth="3" fill="none"/>
    </g>
    <line data-step-size="" x1={cx} y1={start} x2={cx} y2={active} stroke={mark} strokeWidth="3"/>
    {part===1&&<path d={`M${cx} ${cy+5*Math.sign(shift)}l-5 ${10*Math.sign(shift)}h10z`} fill={mark}/>}
    <circle data-origin="" cx={cx} cy={start} r="3.6" fill={grey}/>
    <circle data-given="" cx={cx} cy={cy} r="6" stroke={ink} strokeWidth="2.3" fill="white"/>
    <circle data-fit="" cx={cx} cy={active} r="4.5" fill={mark}/>
    <Label x={at>0?287:129} y={at>0?cy-2:cy-26} tex={`(${at},${target})`} width={84} color={ink}/>
  </svg>;
}
export default function FitConstant({task}:{task:InitialValue}){
  return <MovingFigure className="rate-picture" data-passage="fit-constant">
    {reduced=><Slide task={task} reduced={reduced}/>}
  </MovingFigure>;
}
