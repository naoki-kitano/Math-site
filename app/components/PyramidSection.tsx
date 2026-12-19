"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type PyramidTask={mode:"plan"|"align"};
const teal="#176c82",gold="#936114",ink="#183452",soft="#72879f";

function Plan({t}:{t:number}){
  const r=phase(t,.06,.4),q=phase(t,.51,.9);
  return <svg role="img" data-time={t} viewBox="0 0 322 220"
    aria-label="一辺 6 の正方形 ABCD。中心 O から辺の中点 M までと、A から M まではどちらも 3。OA はこの二辺を使う直角三角形の斜辺。">
    <path d="M77 190H245V22H77Z" stroke={ink} fill="none" strokeWidth="2.3"/>
    <path d="M161 106V190H77Z" fill="#f2ede5" fillOpacity={q}/>
    <path d="M77 190L245 22M77 22L245 190" fill="none" stroke={soft} strokeWidth="1.9" strokeDasharray="5 5"/>
    <line data-center="" x1={161} y1={106} x2={161} y2={106+84*r} stroke={gold} strokeWidth="3.8"/>
    <line data-half="" x1={77} y1={190} x2={77+84*r} y2={190} stroke={gold} strokeWidth="4.2"/>
    {r===1&&<path d="M149 190V178H161" fill="none" stroke={ink} strokeWidth="2.2"/>}
    <line data-radius="" x1={161} y1={106} x2={161-84*q} y2={106+84*q} stroke={gold} strokeWidth="3.5"/>
    <circle cx={161} cy={106} r="4" fill={ink}/><circle cx={161} cy={190} r="4" fill={gold}/>
    <Label x={56} y={194} tex="A" color={ink}/>
    <Label x={266} y={194} tex="B" color={ink}/>
    <Label x={266} y={22} tex="C" color={ink}/>
    <Label x={56} y={22} tex="D" color={ink}/>
    <Label x={161} y={80} tex="O" color={ink}/>
    <Label x={161} y={206} tex="M" color={gold}/>
    <Label x={265} y={106} tex="6" color={ink}/>
    <Label x={114} y={206} tex="3" color={gold}/>
    <Label x={180} y={155} tex="3" color={gold}/>
  </svg>;
}

// Look straight at each vertical plane. While its foot moves along M→A,
// the projected base is OP = sqrt(OM² + MP²). The dashed edge is the
// original section brought into this plane by a rotation around VO.
function Align({t}:{t:number}){
  const q=phase(t,.17,.86),u=36,X=235,Y=172,v=Y-4*u;
  const m=X-3*u,a=X-3*u*Math.hypot(1,q);
  return <svg role="img" data-time={t} viewBox="0 0 330 219"
     aria-label="二つの断面を高さ VO で合わせて正面から見る。高さ 4 は共通。底辺は 3 から 3 ルート 2 へ伸び、斜辺は VM より VA が長い。">
    <path d={`M${a} ${Y}H${X}V${v}Z`} fill="#f2f7fa"/>
    <line data-shared="" x1={X} y1={v} x2={X} y2={Y} stroke={teal} strokeWidth="4"/>
    <path d={`M${X-13} ${Y}v-13h13`} fill="none" stroke={ink} strokeWidth="2"/>
    <line data-run="" x1={X} y1={Y} x2={a} y2={Y} stroke={gold} strokeWidth="4"/>
    <line data-start="" x1={m} y1={Y} x2={X} y2={v} stroke={soft} strokeDasharray="5 4" strokeWidth="2.6"/>
    <line data-slope="" x1={a} y1={Y} x2={X} y2={v} stroke={ink} strokeWidth="3.5"/>
    <circle cx={m} cy={Y} r="4.2" fill={soft}/>
    <Label x={X+21} y={Y} tex="O" color={teal}/>
    <Label x={X+16} y={v-6} tex="V" color={teal}/>
    <Label x={X+20} y={(v+Y)/2} tex="4" color={teal}/>
    <Label x={m} y={Y+21} tex="M" color={ink}/>
    {q===1&&<Label x={a-17} y={Y+6} tex="A" color={ink}/>}
    {(q===0||q===1)&&<>
      <Label x={187} y={Y+21} tex={q===0?"3":"3\\sqrt2"} color={gold} width={90}/>
      <Label x={(X+a)/2-27} y={(v+Y)/2-17} tex={q===0?"5":"\\sqrt{34}"} color={ink} width={94}/>
    </>}
  </svg>;
}

function Scene({mode,reduced}:PyramidTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="plan"?2700:3250);
  return mode==="plan"?<Plan t={t}/>:<Align t={t}/>;
}
export default function PyramidSection({task}:{task:PyramidTask}){
  return <MovingFigure className="pyramid-section">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
