"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,between,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SpaceTask={mode:"project"|"distance"};

function Projection({t}:{t:number}){
  // Parallel projection. Vary y alone so that the foot lies in the xz plane.
  const at=(y:number):Point=>[111+37*2-23*y,175-15*y-33*3];
  const p=at(-4),h=at(0),q=at(-4*(1-phase(t,.1,.78)));
  return <svg viewBox="0 0 360 208" data-time={t} role="img" aria-label="P から y 軸に平行に 4 進み、xz 平面上の H に着く。x は 2、z は 3 のまま。">
    <path d="M111 175H261V39H111Z" fill="#e1f2ee"/>
    <path d="M111 29V175H296 M111 175L19 115" stroke={ink} strokeWidth="2" fill="none"/>
    <Label tex="x" x={318} y={175} color={ink}/>
    <Label tex="y" x={25} y={96} color={ink}/>
    <Label tex="z" x={111} y={15} color={ink}/>
    <Label tex="O" x={94} y={191} color={ink}/>
    <path d="M111 76H185V175" fill="none" stroke="#66849b" strokeDasharray="5 4" strokeWidth="1.8"/>
    <Label tex="2" x={185} y={191} color={ink}/>
    <Label tex="3" x={91} y={75} color={ink}/>
    <line data-normal="" x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="4"/>
    <circle cx={p[0]} cy={p[1]} r="4" fill={gold}/>
    <Label tex="P" x={298} y={132} color={gold}/>
    <circle data-foot="" cx={q[0]} cy={q[1]} r="5" fill={teal}/>
    <g opacity={phase(t,.78,.96)}>
      <Label tex="H" x={181} y={56} color={teal}/>
      <Label tex="4" x={219} y={126} color={gold}/>
    </g>
  </svg>;
}

function Distance({t}:{t:number}){
  // Displacements on x, y, z project to (33,9), (33,-10), (0,-16) per unit.
  const a:Point=[45,156],c:Point=[144,183],h:Point=[276,143],b:Point=[276,31];
  const base=between(a,h,phase(t,.07,.35)),up=between(h,b,phase(t,.42,.68)),end=between(a,b,phase(t,.74,.95));
  return <svg viewBox="0 0 360 211" data-time={t} role="img" aria-label="A から横に 3、奥に 4 進んだ点が H。長さ 5 の AH と、高さ 7 の HB は垂直で、斜辺が AB。">
    <polygon points={`${a} ${c} ${h}`} fill="#e6f3f2"/>
    <polyline points={`${a} ${c} ${h}`} stroke={ink} strokeWidth="2" fill="none"/>
    <Label tex="A" x={23} y={150} color={ink}/>
    <Label tex="H" x={298} y={150} color={teal}/>
    <Label tex="3" x={84} y={191} color={ink}/>
    <Label tex="4" x={220} y={185} color={ink}/>
    <polygon points={`${a} ${h} ${up}`} fill="#fbf3df" opacity={phase(t,.4,.68)}/>
    <line data-base="" x1={a[0]} y1={a[1]} x2={base[0]} y2={base[1]} stroke={teal} strokeWidth="4"/>
    <line data-up="" x1={h[0]} y1={h[1]} x2={up[0]} y2={up[1]} stroke={gold} strokeWidth="4"/>
    <line data-diagonal="" x1={a[0]} y1={a[1]} x2={end[0]} y2={end[1]} stroke={ink} strokeWidth="3"/>
    <g opacity={phase(t,.31,.42)}><Label tex="5" x={166} y={128} color={teal}/></g>
    <g opacity={phase(t,.65,.74)}>
      <path d="M259 144v-13l17 -1" stroke={ink} strokeWidth="1.7" fill="none"/>
      <Label tex="B" x={298} y={25} color={ink}/>
      <Label tex="7" x={299} y={89} color={gold}/>
    </g>
  </svg>;
}

function Scene({mode,reduced}:{mode:SpaceTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3100);
  return mode==="project"?<Projection t={t}/>:<Distance t={t}/>;
}
export default function SpaceSteps({task}:{task:SpaceTask}){
  return <MovingFigure className="space-steps">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
