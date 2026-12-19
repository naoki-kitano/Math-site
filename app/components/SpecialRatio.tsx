"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type SpecialTask={mode:"thirty"|"sixty"|"diagonal"|"cosine"|"reverse"|"sin60"|"cos30"};
const teal="#176c82",gold="#936114",ink="#183452";
const descriptions={
  thirty:"30 度の向かいが 1、隣が √3。正接は 1 を √3 で割る。",
  sixty:"同じ三角形の 60 度を見ると、向かいが √3、隣が 1 に入れ替わる。",
  diagonal:"一辺 2 の正方形の対角線は 2√2。45 度の向かいは 2、斜辺は対角線。",
  cosine:"60 度の角に接する長さ 5 の辺と、斜辺 x の比が余弦になる。",
  sin60:"60 度の向かいは √3、斜辺は 2。",
  cos30:"30 度の隣は √3、斜辺は 2。60 度の正弦と同じ二辺の比になる。",
  reverse:"向かいが 1、隣が √3 の直角三角形を作ると、底角は 30 度。",
};
const portion=(s:number)=>Math.max(0,Math.min(1,s));

function Trace({mode,reduced}:SpecialTask&{reduced:boolean}){
  const t=useSweep(reduced,3300);
  const square=mode==="diagonal",cos=mode==="cosine",top=mode==="sixty"||mode==="sin60"||cos;
  const same=mode==="sin60"||mode==="cos30";
  const tangent=!square&&!cos&&!same;
  const l=square?96:51,b=184,h=square?152:125,w=square?h:h*Math.sqrt(3),r=l+w;
  const first=portion((t-.05)/.37),second=portion((t-.5)/.39);
  // Both legs keep their colours as we reverse the ratio. In the square,
  // first construct the missing hypotenuse by drawing the diagonal.
  const horizontal=mode==="sixty"||same?first:second;
  const vertical=mode==="sixty"||square?second:first;
  const diagonal=square?first:second;
  const showAngle=!square||first===1;
  const name=square?"45":top?"60":"30";
  const angle=top?Math.PI/3:square?Math.PI/4:Math.PI/6;
  const arc=top?
    `M${r} ${b-h+29}a29 29 0 0 1 ${-29*Math.sin(angle)} ${29*(Math.cos(angle)-1)}`:
    `M${l+33} ${b}a33 33 0 0 0 ${33*(Math.cos(angle)-1)} ${-33*Math.sin(angle)}`;
  return <svg data-time={t} viewBox="0 0 360 224" role="img" aria-label={descriptions[mode]}>
    {square&&<path d={`M${l} ${b}v${-h}h${w}`} fill="none" stroke="#91a8bb" strokeDasharray="5 4" strokeWidth="2.5"/>}
    <path d={`M${l} ${b}H${r}V${b-h}`} stroke={ink} fill="none" strokeWidth="2.6"/>
    <path d={`M${r-14} ${b}v-14h14`} fill="none" stroke={ink} strokeWidth="2"/>
    {!square&&<path d={`M${l} ${b}L${r} ${b-h}`} stroke={ink} strokeWidth="2.6"/>}
    {(tangent||same)&&<line data-base="" x1={l} y1={b} x2={l+horizontal*w} y2={b} stroke={same?teal:gold} strokeWidth="4.8"/>}
    {!same&&<line data-leg="" x1={r} y1={b} x2={r} y2={b-vertical*h} stroke={teal} strokeWidth="4.8"/>}
    {!tangent&&<line data-hyp="" x1={l} y1={b} x2={l+diagonal*w} y2={b-diagonal*h} stroke={gold} strokeWidth="4.8"/>}
    <g opacity={showAngle?1:0}>
      <path data-angle={name} d={arc} stroke={ink} strokeWidth="2.5" fill="none"/>
      <Label x={top?r-35:l+(square?78:106)} y={top?b-h+66:b-(square?32:26)}
        tex={mode==="reverse"&&t<1?"\\theta":name+"^\\circ"} color={ink} width={61}/>
    </g>
    {!cos&&<Label x={(l+r)/2} y={b+21} tex={square?"2":"\\sqrt3"} color={square?ink:same?teal:gold}/>}
    {!same&&<Label x={r+23} y={b-h/2} tex={square?"2":cos?"5":"1"} color={teal}/>}
    {!tangent&&<g opacity={square&&first<1?0:1}>
      <Label x={(l+r)/2-26} y={b-h/2-22} tex={square?"2\\sqrt2":same?"2":"x"} width={74} color={gold}/>
    </g>}
  </svg>;
}

export default function SpecialRatio({task}:{task:SpecialTask}){
  return <MovingFigure className="special-ratio">{reduced=><Trace mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
