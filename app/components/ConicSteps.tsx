"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {between,ink,teal,gold,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {parabolaModel,type ParabolaTask,type ConicTask} from "../content/conic-constructions";
export type {ConicTask};

const guide="#7892ac",o:Point=[178,108];
const map=(scale:number)=>([x,y]:Point):Point=>[o[0]+scale*x,o[1]-scale*y];
function Axes(){
  return <>
    <path d="M16 108H312M178 202V30" stroke={guide} strokeWidth="1.5" fill="none"/>
    <Label x={333} y={108} tex="x" color={ink}/>
    <Label x={178} y={14} tex="y" color={ink}/>
    <Label x={159} y={128} tex="O" color={ink}/>
  </>;
}
function Parabola({task,t}:{task:ParabolaTask;t:number}){
  const {focus,foot,directrix,axis,at}=parabolaModel(task);
  // Keep a common scale on both axes, with 45 pixels from O to F.
  const scale=45/Math.abs(task.p),xy=map(scale),vertical=task.vertical;
  const extent=(vertical?125:94)/scale;
  const f=xy(focus),h=xy(foot),a=phase(t,.05,.43),b=phase(t,.43,.77);
  const points=Array.from({length:81},(_,i)=>xy(at((i/40-1)*extent)));
  const p=between(o,f,a),q=between(o,h,a);
  const half=b*(vertical?135:92)/scale;
  const start=xy(axis(-task.p,-half)),end=xy(axis(-task.p,half));
  const corner=10/scale,toward=corner*Math.sign(task.p);
  return <svg viewBox="0 0 356 220" role="img" data-time={t}
    aria-label={`頂点 O から軸に沿って同じ距離だけ反対方向に進むと、焦点 F（${focus}）と点 H（${foot}）。H で軸に垂直な直線 ${directrix} が準線です。`}>
    <Axes/>
    <polyline data-parabola="" points={points.join(" ")} stroke={ink} strokeWidth="2.6" fill="none"/>
    <line x1={o[0]} y1={o[1]} x2={p[0]} y2={p[1]} stroke={teal} strokeWidth="3"/>
    <line x1={o[0]} y1={o[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="3"/>
    <line data-directrix="" x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} stroke={gold} strokeWidth="2.6"/>
    <g opacity={phase(t,.43,.51)}>
      {[-1,1].map(k=>{
        const a=xy(axis(k*task.p/2,5/scale)),b=xy(axis(k*task.p/2,-5/scale));
        return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ink} strokeWidth="2"/>;
      })}
      <Label x={f[0]+(vertical?21:0)} y={f[1]-(vertical?0:21)} tex="F" color={teal}/>
      <Label x={h[0]+(vertical?21:-20)} y={h[1]-20} tex="H" color={gold}/>
    </g>
    <g opacity={phase(t,.77,.9)}>
      <path d={`M${xy(axis(-task.p+toward,0))}L${xy(axis(-task.p+toward,corner))}L${xy(axis(-task.p,corner))}`} fill="none" stroke={ink} strokeWidth="1.6"/>
      <Label x={70} y={vertical?42:56} tex={directrix} color={gold} width={96}/>
    </g>
    <circle data-focus="" cx={p[0]} cy={p[1]} r="5" fill={teal}/>
    <circle data-foot="" cx={q[0]} cy={q[1]} r="4.5" fill={gold}/>
    <circle cx={o[0]} cy={o[1]} r="3.5" fill={ink}/>
  </svg>;
}

function Scene({task,reduced}:{task:ConicTask;reduced:boolean}){
  const t=useSweep(reduced,3450);
  return <Parabola t={t} task={task}/>;
}
export default function ConicSteps({task}:{task:ConicTask}){
  return <MovingFigure className="conic-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
