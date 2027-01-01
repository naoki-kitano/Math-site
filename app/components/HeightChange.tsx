"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,pale} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {CutPyramid} from "./junior-operations/CubePyramids";

export type HeightChangeTask={mode:"height"|"cut"};

function Height({t}:{t:number}){
  const x=85+165*phase(t,.1,.84);
  return <svg viewBox="0 0 356 208" data-time={t} role="img" aria-label="長さ6の底辺を固定し、頂点を底辺と平行に動かします。底辺を右に延ばして垂線を下ろすと、高さは同じ3です。">
    <path d="M11 38H274M11 134H274" stroke="#7b94a7" strokeDasharray="6 4" fill="none" strokeWidth="2"/>
    <polygon points="22,134 214,134 85,38" fill="none" strokeDasharray="5 4" stroke="#7b94a7" strokeWidth="2"/>
    <polygon data-triangle="" points={`22,134 214,134 ${x},38`} fill={pale} fillOpacity=".75" stroke={ink} strokeWidth="2"/>
    <line x1="22" x2="214" y1="134" y2="134" stroke={teal} strokeWidth="4"/>
    <path d={`M${x} 123h11v11`} fill="none" stroke={gold} strokeWidth="2"/>
    <line data-height="" x1={x} x2={x} y1="38" y2="134" stroke={gold} strokeWidth="3"/>
    <circle cx={x} cy="38" r="4.5" fill={ink}/>
    <Label x={118} y={162} width={108} tex="6\,\mathrm{cm}" color={teal}/>
    <path d="M274 38V134M268 38h12M268 134h12" fill="none" stroke={gold} strokeWidth="2"/>
    <Label x={314} y={86} width={80} tex="3\,\mathrm{cm}" color={gold}/>
  </svg>;
}

function Pieces({t}:{t:number}){
  const pull=phase(t,.15,.78);
  return <svg viewBox="0 0 356 224" data-time={t} role="img" aria-label="一辺3の立方体を頂点 O を共有する合同な角錐三つに分けます。一つを右に取り出すと、左側には全体の3分の2が残ります。">
    <CutPyramid distance={150*pull}/>
    <Label x={105} y={17} tex="O"/>
    <Label x={119} y={86} tex="3"/>
    <g data-shares="" opacity={phase(t,.8,.94)}>
      <Label x={105} y={190} height={62} tex="\dfrac23" color={teal}/>
      <Label x={255} y={190} height={62} tex="\dfrac13" color={gold}/>
    </g>
  </svg>;
}

function Scene({task,reduced}:{task:HeightChangeTask;reduced:boolean}){
  const t=useSweep(reduced,4300);
  return task.mode==="height"?<Height t={t}/>:<Pieces t={t}/>;
}
export default function HeightChange({task}:{task:HeightChangeTask}){
  return <MovingFigure className="height-change">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
