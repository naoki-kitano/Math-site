"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,teal,gold,between,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ComplexTask={mode:"translate"|"distance"};
const axis="#7992aa";

function Axes({x,y}:{x:number;y:number}){
  return <>
    <path d={`M16 ${y}H308 M${x} 206V31`} stroke={axis} strokeWidth="1.5" fill="none"/>
    <Label x={332} y={y} tex={"\\mathrm{Re}"} color={ink}/>
    <Label x={x} y={14} tex={"\\mathrm{Im}"} color={ink}/>
    <Label x={x+17} y={y+17} tex="O" color={ink}/>
  </>;
}

// Show opposite operations with the same points. Translation adds a
// displacement. Subtraction moves both ends of the segment by -alpha.
function Displacement({t,distance}:{t:number;distance:boolean}){
  const at=(x:number,y:number):Point=>[191+33*x,147-33*y];
  const a=at(3,-1),b=at(-1,2),corner=at(-1,-1);
  const u=distance?phase(t,.12,.72):0;
  const p=at(3-3*u,-1+u),q=at(-1-3*u,2+u),r=at(-1-3*u,-1+u);
  // Keep the measurements on the final triangle while the arrow moves.
  const base=distance?at(-4,0):corner;
  const h=distance?1:phase(t,.05,.38),v=distance?1:phase(t,.4,.7);
  const stop=between(a,corner,h),end=between(corner,b,v);
  const finish=phase(t,.73,.92);
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={distance?
    "α から β への矢印を平行移動します。始点を原点に移すと終点は −4 + 3i。矢印の長さ 5 は変わりません。":
    "3 − i から左へ 4、上へ 3。到着点は −1 + 2i です。"}>
    <Axes x={191} y={147}/>
    {distance&&<path d={`M${a}L${b}`} stroke={teal} strokeDasharray="5 4" strokeWidth="2"/>}
    <circle cx={a[0]} cy={a[1]} r="4.5" fill={ink}/>
    <Label tex={distance?"\\alpha":"z"} x={311} y={181} color={ink}/>
    {distance&&<>
      <circle cx={b[0]} cy={b[1]} r="4.5" fill={ink}/>
      <Label tex={"\\beta"} x={155} y={55} color={ink}/>
    </>}
    <g opacity={distance?finish:1}>
      <Arrow a={p} b={distance?r:stop} color={teal}/>
      <Arrow a={r} b={distance?q:end} color={gold}/>
      <g opacity={h}><Label tex="-4" x={base[0]+66} y={base[1]+19} color={teal}/></g>
      <g opacity={v}><Label tex="3" x={base[0]-19} y={base[1]-49.5} color={gold}/></g>
      <path d={`M${r[0]+10} ${r[1]}v-10h-10`} stroke={ink} strokeWidth="1.5" fill="none" opacity={finish}/>
    </g>
    <g opacity={distance?1:finish} data-connector="">
      <Arrow a={p} b={between(p,q,1-5/165)} color={ink}/>
      {distance&&<>
        <circle cx={p[0]} cy={p[1]} r="4" fill={ink}/>
        <g opacity={finish}><Label tex="5" x={111} y={115} color={ink}/></g>
      </>}
    </g>
    <circle data-result="" cx={distance?q[0]:v?end[0]:stop[0]} cy={distance?q[1]:v?end[1]:stop[1]} r="4.5" fill={ink}/>
    <g opacity={finish}><Label tex={distance?"\\beta-\\alpha":"-1+2i"} x={distance?61:112} y={distance?23:59} color={ink}/></g>
  </svg>;
}

function Scene({mode,reduced}:{mode:ComplexTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3550);
  return <Displacement t={t} distance={mode==="distance"}/>;
}
export default function ComplexSteps({task}:{task:ComplexTask}){
  return <MovingFigure className="complex-steps">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
