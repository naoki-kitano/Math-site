"use client";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const m=String.raw;
const ink="#193653",teal="#007166",gold="#915413",grey="#526679";
type Offset=1|-1;

// Translate the primitive vertically within the domain of the logarithm.
// Mark a tangent with slope 1 before and after the translation.
function Shift({offset,reduced}:{offset:Offset;reduced:boolean}){
  const t=useSweep(reduced,3650);
  const c=offset*phase(t,.09,.74);
  const square=offset===1;
  const scale=square?45:32;
  const dy=c*scale,x=82,y=square?111:51;
  const X=x+(square?45:12.8),Y=y-(square?22.5:12.8)-dy;
  const radius=square?17:12;
  const curve=(rise:number)=>Array.from({length:square?65:59},(_,i)=>{
    const a=(i-(square?32:35))/25;
    return `${x+scale*a},${y-scale*(square?a*a/2:a)-rise}`;
  }).join(" ");
  const base=square?m`\frac{x^2}{2}`:"x";
  const number=square?"+1":"-1";
  const denominator=square?"x^2+2":"1-x";
  const marked=m`\textcolor{${teal}}{${denominator}}`;
  const result=offset===1
   ?m`u'v=\dfrac{2x}{${marked}}\cdot\dfrac{${marked}}{2}=x`
   :m`u'v=\dfrac{-1}{${marked}}\cdot[-(${marked})]=1`;
  const moved=t>=.74;
  const label=square
    ?"x の二乗の半分に 1 を足しても傾きは変わらない。対数の微分と掛けると x になる。"
    :"直線を 1 だけ下げても傾きは 1。対数の微分と掛けると 1 になる。";
  return <svg viewBox="0 0 342 205" role="img" aria-label={label} data-time={t}>
    <path d={`M9 ${y}H161 M${x} 12V133`} stroke="#94a5b7" strokeWidth={1.4} fill="none"/>
    <Label x={172} y={y} tex="x" color={ink}/>
    <Label x={67} y={12} tex="v" color={ink}/>
    <polyline points={curve(0)} stroke={grey} fill="none" strokeWidth={2} strokeDasharray="4 4"/>
    <polyline data-shift={c} points={curve(dy)} stroke={teal} fill="none" strokeWidth={2.6}/>
    <line x1={X-radius} x2={X+radius} y1={Y+radius} y2={Y-radius} stroke={gold} strokeWidth={3.4}/>
    <circle cx={X} cy={Y} r={3.8} fill={gold}/>
    <circle cx={x} cy={y-dy} r={3.8} fill={teal}/>
    <path d="M191 22h22" stroke={grey} strokeDasharray="4 4" strokeWidth={2}/>
    <Label x={271} y={22} tex={m`v=${base}`} width={120} color={grey}/>
    <path d="M191 69h22" stroke={teal} strokeWidth={2.6}/>
    <Label x={271} y={69} tex={m`v=${base}${moved?number:"+C"}`} width={130} color={teal}/>
    <path d="M191 116h22" stroke={gold} strokeWidth={3}/>
    <Label x={271} y={116} tex={square?"v'=x":"v'=1"} width={105} color={gold}/>
    {moved&&<Label x={171} y={170} tex={result} width={340} color={ink}/>}
  </svg>;
}

export default function PrimitiveChoice({offset}:{offset:Offset}){
  return <MovingFigure className="primitive-choice">{reduced=><Shift offset={offset} reduced={reduced}/>}</MovingFigure>;
}
