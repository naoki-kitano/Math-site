"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type SineTask={mode:"letters"|"length"|"radius"|"chord"};
const teal="#176c82",gold="#936114",ink="#183452",soft="#738ba4";
const part=(t:number)=>Math.max(0,Math.min(1,t));
function arc(x:number,y:number,angle:number,span:number,r:number){
  const at=(a:number)=>`${x+r*Math.cos(a)} ${y+r*Math.sin(a)}`;
  return `M${at(angle)}A${r} ${r} 0 0 1 ${at(angle+span)}`;
}

function Pairs({values,t}:{values:boolean;t:number}){
  const ax=values?56:45,y=171,h=126;
  const bx=values?ax+h*Math.sqrt(3):314,cx=values?bx:197,cy=y-h;
  const alpha=Math.atan2(h,cx-ax),beta=Math.atan2(h,bx-cx);
  const a=part((t-.05)/.38),b=part((t-.52)/.38);
  const u=bx+(cx-bx)*a,v=y-h*a,p=ax+(cx-ax)*b,q=y-h*b;
  return <svg role="img" data-time={t} viewBox="0 0 360 206"
    aria-label={values?"30 度の角 A に辺 BC の 2、直角 B に斜辺 CA の b が向かい合う。":"角 A の向かいは辺 BC の y、角 B の向かいは辺 CA の x。"}>
    <path d={`M${ax} ${y}H${bx}L${cx} ${cy}Z`} stroke={ink} fill="#f6fafc" strokeWidth="2.4"/>
    {a>0&&a<1&&<path d={`M${ax} ${y}H${bx}L${u} ${v}Z`} fill={teal} fillOpacity=".13"/>}
    {b>0&&b<1&&<path d={`M${bx} ${y}H${ax}L${p} ${q}Z`} fill={gold} fillOpacity=".14"/>}
    <path data-corner="A" d={arc(ax,y,-alpha,alpha,30)} stroke={teal} strokeWidth="3" fill="none"/>
    <line data-edge="a" x1={bx} y1={y} x2={u} y2={v} stroke={teal} strokeWidth="5"/>
    <path data-corner="B" d={values?`M${bx-18} ${y}v-18h18`:arc(bx,y,Math.PI,beta,27)} stroke={gold} strokeWidth="3" fill="none"/>
    <line data-edge="b" x1={ax} y1={y} x2={p} y2={q} stroke={gold} strokeWidth="5"/>
    <Label x={ax-21} y={y+8} tex="A" color={teal}/>
    <Label x={bx+21} y={y+8} tex="B" color={gold}/>
    <Label x={cx} y={cy-22} tex="C" color={ink}/>
    <Label x={(bx+cx)/2+22} y={y-h/2-(values?0:16)} tex={values?"2":"y"} color={teal}/>
    <Label x={(ax+cx)/2-16} y={y-h/2-20} tex={values?"b":"x"} color={gold}/>
    {values&&<Label x={ax+98} y={y-25} tex={"30^\\circ"} color={teal} width={60}/>}
  </svg>;
}

function Diameter({angle,t}:{angle:45|60;t:number}){
  const cx=166,cy=134,r=113,a=angle*Math.PI/180;
  const dx=r*Math.sin(a),dy=r*Math.cos(a);
  // Place A outside the right angle at C. Both A and D see the same chord.
  const ax=cx+r,ay=cy;
  const x=cx+dx,y=cy+dy,bx=cx-dx,dyTop=cy-dy;
  const diameter=part((t-.12)/.43),edge=part((t-.55)/.37);
  const outline=`M${bx} ${y}L${ax} ${ay}L${x} ${y}`;
  const from=Math.atan2(y-ay,x-ax);
  return <svg role="img" data-time={t} viewBox="0 0 370 264"
    aria-label={`弦 BC を見る角 A と角 BDC はともに ${angle} 度。直径 BD が直角三角形 BCD の斜辺になる。`}>
    <circle cx={cx} cy={cy} r={r} stroke={soft} strokeWidth="2.1" fill="none" data-outer=""/>
    <path d={outline} stroke={ink} strokeWidth="2.3" fill="none"/>
    <path data-inscribed="" d={arc(ax,ay,from,a,angle===60?11:22)} stroke={teal} strokeWidth="2.7" fill="none"/>
    <line data-chord="" x1={bx} y1={y} x2={x} y2={y} stroke={teal} strokeWidth="4.7"/>
    <line data-diameter="" x1={bx} y1={y} x2={bx+2*dx*diameter} y2={y-2*dy*diameter} stroke={gold} strokeWidth="4.3"/>
    <circle cx={cx} cy={cy} r="4.8" fill={ink}/>
    <Label x={cx-20} y={cy-16} tex="O" color={ink}/>
    <Label x={ax+45} y={ay} width={92} tex={`A\\;(${angle}^\\circ)`} color={teal}/>
    <Label x={bx-20} y={y+13} tex="B" color={ink}/>
    <Label x={x+20} y={y+13} tex="C" color={ink}/>
    <Label x={cx} y={y+(angle===45?16:23)} tex={angle===45?"6\\sqrt2":"a"} width={88} color={teal}/>
    <g opacity={diameter===1?1:0}>
      <line data-upright="" x1={x} x2={x} y1={dyTop} y2={dyTop+2*dy*edge} stroke={ink} strokeWidth="2.3"/>
      <Label x={x+20} y={dyTop-15} tex="D" color={ink}/>
      <Label x={cx+dx/2-15} y={cy-dy/2-21} tex={angle===45?"R":"3"} color={gold}/>
      <g opacity={edge}>
        <path d={arc(x,dyTop,Math.PI/2,a,24)} stroke={teal} strokeWidth="2.7" fill="none"/>
        <path d={`M${x-14} ${y}v-14h14`} fill="none" stroke={ink} strokeWidth="2"/>
      </g>
    </g>
  </svg>;
}

function Scene({mode,reduced}:SineTask&{reduced:boolean}){
  const t=useSweep(reduced,3820);
  if(mode==="letters"||mode==="length")return <Pairs values={mode==="length"} t={t}/>;
  return <Diameter angle={mode==="radius"?45:60} t={t}/>;
}
export default function SineModel({task}:{task:SineTask}){
  return <MovingFigure className="sine-model">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
