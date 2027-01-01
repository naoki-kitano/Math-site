"use client";
import {useMemo} from "react";
import {commonDrawing,chordEquation,equalCircles,type CommonLine} from "../lib/common-chord";
import {teal,amber} from "../lib/intersections";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {GraphAxes,lineEnds} from "./GraphAxes";
import type {Pair} from "../lib/point-gap";

const ink="#153553";
const at=([cx,cy]:Pair)=>({cx,cy});
function Trace({task,reduce,origin=false,example=false}:{
  task:CommonLine;reduce:boolean;origin?:boolean;example?:boolean
}){
  const t=useSweep(reduce||origin,3000);
  const {axis,circles,dots,positions,frame,sample}=useMemo(()=>commonDrawing(task),[task]);
  const {tex}=useMemo(()=>chordEquation(task),[task]);
  const time=origin?0:t;
  const {low,high,h}=sample(time);
  const p=frame.project(low),q=frame.project(high);
  const count=dots.length;
  const atStop=time===1;
  const hit=atStop&&count>0;
  const text=origin?"差の式が表す直線はy軸。原点では二つの左辺はどちらも負の4で、共通点ではない。":
    count===2?"差の式が表す直線上で両方の円に乗る点はPとQ。二点の間だけが共通弦。":
    count===1?"差の式が表す直線上で両方の円に乗るのは接点Tだけ。共通弦はできない。":
    "差の式が表す直線はどちらの円とも交わらず、共有点はない。";
  return <svg role="img" aria-label={text} className={example?"m2-geometry-svg chord-picture":undefined}
      data-time={time} data-chord-equation={tex} data-ox={frame.ox} data-oy={frame.oy}
      data-unit={frame.s} viewBox="0 0 340 270">
    <GraphAxes frame={frame}/>
    {circles.map(({center,radius},i)=><circle key={i} data-condition={i} {...at(center)} r={radius}
       fill="none" strokeWidth="3" stroke={i?amber:teal}/>)}
    <line data-line="" {...lineEnds(axis)} stroke={ink} strokeDasharray="6 4" strokeWidth="2.5"/>
    {hit&&count===2&&<line data-common-chord="" {...lineEnds([p,q])} stroke={ink} strokeWidth="4.5"/>}
    {h>0&&<circle data-candidate="low" {...at(p)} r="5" fill={hit?ink:"white"} stroke={ink} strokeWidth="2"/>}
    <circle data-candidate="high" {...at(q)} r="5" fill={hit?ink:"white"} stroke={ink} strokeWidth="2"/>
    {hit&&positions.map(([x,y],i)=><Label key={i} x={x} y={y} width={32} tex={count===1?"T":i?"Q":"P"}/>)}
    {origin&&<Label x={frame.ox-18} y={frame.oy+18} tex="O" width={30}/>}
    <Label x={170} y={250} tex={example?(origin?"F=G=-4":hit?"F=G=0":"F=G<0"):tex} width={230}/>
  </svg>;
}
export function ChordExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  return <Trace key={stage} task={equalCircles} origin={stage===0} reduce={system||reduce} example/>;
}
export default function ChordPicture({task}:{task:CommonLine}){
  return <MovingFigure className="chord-picture">
    {reduced=><Trace task={task} reduce={reduced}/>}
  </MovingFigure>;
}
