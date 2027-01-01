"use client";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

type Task={a:number;b:number;conjugate:boolean};
const ink="#123050",teal="#006d73",gold="#995610",axis="#7992aa";
const portion=(t:number,start:number,end:number)=>Math.max(0,Math.min(1,(t-start)/(end-start)));

function Plane({task,reduced}:{task:Task;reduced:boolean}){
  const t=useSweep(reduced,3550);
  const {a,b,conjugate}=task,sx=Math.sign(a),sy=Math.sign(b);
  // A single scale preserves lengths and angles. Allow room on both sides
  // of the real axis for a reflection and on the longer side for a norm.
  const unit=Math.min(166/Math.abs(a),(conjugate?76:143)/Math.abs(b));
  const dx=unit*a,dy=-unit*b;
  const ox=168-dx/2,oy=conjugate?118:118+65*sy;
  const x=ox+dx,y=oy+dy,opposite=oy-dy;
  const across=conjugate?1:portion(t,0,.25);
  const vertical=conjugate?1:portion(t,.25,.6);
  const radial=conjugate?1:portion(t,.6,1);
  const fold=portion(t,.08,.9),mirror=oy+dy*Math.cos(Math.PI*fold);
  const stopX=ox+dx*across,stopY=oy+dy*vertical;
  const foot=conjugate?mirror:stopY;
  const radius=Math.hypot(dx,dy);
  const description=conjugate?
    `点 z の座標は (${a}, ${b})。実軸で折り返すと横は ${a} のまま、縦は ${-b} になる。`:
    `実軸に沿って ${a}、虚軸に平行に ${b} 進む。絶対値は原点 O と点 z を結ぶ斜辺の長さ。`;
  return <svg viewBox="0 0 356 236" role="img" aria-label={description} data-time={t}>
    <path d={`M18 ${oy}H311 M${ox} 214V29`} stroke={axis} strokeWidth="1.5" fill="none"/>
    <Label x={332} y={oy} tex={"\\mathrm{Re}"} color={ink}/>
    <Label x={ox} y={14} tex={"\\mathrm{Im}"} color={ink}/>
    <Label x={ox-17*sx} y={oy+18*sy} tex="O" color={ink}/>
    <Label x={x+(conjugate?18*sx:0)} y={oy+18*sy} tex={String(a)} color={ink}/>
    <Label x={ox-23*sx} y={y} tex={String(b)} color={teal}/>
    <path d={`M${x} ${oy-4}v8 M${ox-4} ${y}h8`} stroke={ink} strokeWidth="1.5"/>
    <line data-real="" x1={ox} y1={oy} x2={stopX} y2={oy} stroke={ink} strokeWidth="3"/>
    <line data-imaginary="" x1={x} y1={oy} x2={x} y2={stopY} stroke={teal} strokeWidth="3"/>
    <path d={`M${x} ${oy-sy*10}h${-sx*10}v${sy*10}`} stroke={ink} strokeWidth="1.5" fill="none" opacity={vertical}/>
    <path d={`M${ox} ${y}H${x}`} stroke={teal} strokeDasharray="5 4" opacity={vertical} fill="none"/>
    <line data-radius="" x1={ox} y1={oy} x2={ox+radial*dx} y2={oy+radial*dy}
      stroke={conjugate?teal:gold} strokeWidth={conjugate?2:3}/>
    <circle data-origin="" cx={ox} cy={oy} r="4" fill={ink}/>
    <g opacity={vertical}>
      <circle data-z="" cx={x} cy={y} r="5" fill={teal} stroke="white" strokeWidth="1"/>
      <Label x={x+21*sx} y={y} tex="z" color={teal}/>
    </g>
    {conjugate?<g>
      <line data-reflection="" x1={x} y1={oy} x2={x} y2={sy*(mirror-oy)>0?mirror:oy} stroke={gold} strokeWidth="3"/>
      <g opacity={portion(fold,.88,1)}>
        <path d={`M${ox} ${opposite}H${x} M${ox-4} ${opposite}h8`} fill="none" stroke={gold} strokeDasharray="5 4"/>
        <line data-second-radius="" x1={ox} y1={oy} x2={x} y2={opposite} stroke={gold} strokeWidth="2"/>
        {[-1,1].map(k=><path key={k} d={`M${x-5} ${oy+k*dy/2}h10`} stroke={k===1?teal:gold} strokeWidth="2"/>)}
        <Label x={ox-23*sx} y={opposite} tex={String(-b)} color={gold}/>
        <Label x={x+21*sx} y={opposite} tex={"\\overline{z}"} color={gold}/>
      </g>
    </g>:<g opacity={portion(radial,.62,1)}>
      <Label x={ox+dx/2-sx*24*Math.abs(dy)/radius} y={oy+dy/2-sy*24*Math.abs(dx)/radius} tex="|z|" color={gold}/>
    </g>}
    <circle data-trace="" cx={stopX} cy={foot} r="5" fill={conjugate?gold:teal} stroke="white" strokeWidth="1"
      opacity={conjugate?portion(fold,0,.08):1-vertical}/>
  </svg>;
}

export default function ComplexPoint({task}:{task:Task}){
  return <MovingFigure className="complex-point">{reduced=><Plane task={task} reduced={reduced}/>}</MovingFigure>;
}
