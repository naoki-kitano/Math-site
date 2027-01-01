"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type CoordinatePlaneTask={mode:"plane"|"axis"};

const ink="#14304c",teal="#006c74",gold="#915100";
type Point=[number,number,number];
const project=([x,y,z]:Point)=>[105+37*x-18*y,176-23*y-40*z];
const outline=(ps:Point[])=>ps.map(p=>project(p).join(",")).join(" ");
const P:Point=[3,2,0],Q:Point=[0,2,0],O:Point=[0,0,0];
function Model({axis,reduced}:{axis:boolean;reduced:boolean}){
 const t=useSweep(reduced,3800);
 const across=axis?1-phase(t,.14,.67):phase(t,.04,.41),back=axis?1:phase(t,.44,.81);
 const point:Point=[P[0]*across,P[1]*back,0];
 const [px,py]=project(P),[qx,qy]=project(Q),[x,y]=project(point);
 const finish=phase(t,.82,.95);
 const words=axis?"点Pのx座標を3から0にする。点Qはy軸上で、xy平面とyz平面の両方にある。":
  "原点からx方向に3、y方向に2進んだ点P。z方向には動かず、xy平面上にある。";
 return <svg viewBox="0 0 300 210" role="img" aria-label={words} fill="none" data-time={t}>
  <polygon data-plane="xy" points={outline([O,[4,0,0],[4,3.25,0],[0,3.25,0]])} fill={teal} fillOpacity={axis ? .1:.13}/>
  {axis&&<g opacity={phase(t,.69,.96)}>
    <polygon data-plane="yz" points={outline([O,[0,3.25,0],[0,3.25,2.15],[0,0,2.15]])} fill={gold} fillOpacity={.16}/>
    <Label x={75} y={70} tex="yz" color={gold}/>
  </g>}
  <path d="M105 176H269l-8 -4m8 4l-8 4M105 176L40.2 93.2l8 4m-8-4l2 9M105 176V32l-4 8m4-8l4 8" stroke={ink} strokeWidth={1.55}/>
  <Label x={284} y={176} width={29} tex="x" color={ink}/>
  <Label x={28} y={76} tex="y" color={ink}/>
  <Label x={105} y={16} tex="z" color={ink}/>
  <Label x={94} y={196} tex="O" color={ink}/>
  <Label x={216} y={196} tex="3" color={ink}/>
  <Label x={47} y={145} tex="2" color={ink}/>
  <path d="M216 171v10M64 134l10 -8" stroke={ink} strokeWidth={1.7}/>
  {axis?<g>
    <polyline points={outline([[3,0,0],P])} stroke={teal} strokeWidth={1.6} strokeDasharray="4 4"/>
    <line x1={px} y1={py} x2={x} y2={y} stroke={teal} strokeWidth={2.4}/>
    <line x1={105} y1={176} x2={qx} y2={qy} stroke={gold} strokeWidth={3.4} opacity={finish}/>
    <circle cx={px} cy={py} r={4.3} stroke={teal} strokeWidth={2} fill="white"/>
    <g opacity={finish}><Label x={86} y={108} tex="Q" color={gold}/></g>
  </g>:<>
    <polyline data-legs="" points={outline([O,[point[0],0,0],point])} stroke={teal} strokeWidth={3}/>
    <line x1={px} x2={qx} y1={py} y2={qy} stroke={teal} strokeWidth={1.45} strokeDasharray="4 4" opacity={finish}/>
  </>}
  <g opacity={axis?1:finish}><Label x={192} y={109} tex="P" color={teal}/></g>
  <g opacity={axis?1:finish}><Label x={148} y={153} tex="xy" color={teal}/></g>
  <circle data-location="" cx={x} cy={y} r={4.8} fill={axis?gold:teal}/>
 </svg>;
}
export default function CoordinatePlanes({task}:{task:CoordinatePlaneTask}){
 return <MovingFigure className="coordinate-planes">{reduced=><Model axis={task.mode==="axis"} reduced={reduced}/>}</MovingFigure>;
}
