"use client";
import {fixedFrame,type FixedLine} from "../lib/fixed-line";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",teal="#006c60",amber="#9a520a";
function Trace({task,reduced}:{task:FixedLine;reduced:boolean}){
  const {point,normal}=task;
  const time=useSweep(reduced,normal?3000:4800);
  const {x,y,u,v,vertical,horizontal,given,verticalTip,horizontalTip,verticalProgress,horizontalProgress}=fixedFrame(task,time);
  const fixedX=normal?.fixed==="x",fixedY=normal?.fixed==="y";
  const description=normal?given+" に垂直で点 P ("+point+") を通る直線は "+(fixedX?horizontal:vertical):
    "P ("+point+") を通る縦の直線は "+vertical+"、横の直線は "+horizontal+"。もう一方の座標は自由に動く。";
  const verticalColor=fixedX?ink:teal,horizontalColor=fixedY?ink:amber;
  return <svg role="img" aria-label={description} viewBox="0 0 350 213" data-time={time}>
    <g stroke="#c2ccda" strokeWidth="2">
      <path d={`M${u} 17V151 M24 ${v}H326`}/>
    </g>
    <line data-vertical="" x1={u} x2={u} y1={151} y2={verticalTip} stroke={verticalColor} strokeWidth="3"/>
    <line data-horizontal="" x1={24} x2={horizontalTip} y1={v} y2={v} stroke={horizontalColor} strokeWidth="3"/>
    {normal&&<path d={`M${u} ${v-13}h13v13`} opacity={Math.min(verticalProgress,horizontalProgress)} fill="none" stroke={ink} strokeWidth="1.8"/>}
    {!fixedX&&verticalProgress>0&&verticalProgress<1&&<circle cx={u} cy={verticalTip} r="6" fill={teal}/>}
    {!fixedY&&horizontalProgress>0&&horizontalProgress<1&&<circle cx={horizontalTip} cy={v} r="6" fill={amber}/>}
    <circle data-anchor="" cx={x} cy={y} r="5" fill={ink}/>
    <Label x={x<155?x:x-82} y={y<=v?y-27:y+31} width={120} color={ink} tex={"P("+point+")"}/>
    <Label x={u>204?u-61:u+61} y={v>70?31:137} color={verticalColor} width={110}
      tex={fixedX?given:"("+point[0]+",t)"}/>
    <Label x={u<150?281:68} y={v>70?v+32:v-26} width={108} color={horizontalColor}
      tex={fixedY?given:"(t,"+point[1]+")"}/>
    {!fixedX&&<g opacity={Math.min(1,verticalProgress*2)}>
      <Label x={normal?175:96} y={187} width={130} color={teal} tex={vertical}/>
    </g>}
    {!fixedY&&<g opacity={Math.min(1,horizontalProgress*2)}>
      <Label x={normal?175:254} y={187} width={130} color={amber} tex={horizontal}/>
    </g>}
  </svg>;
}

export default function FixedLinePicture({task}:{task:FixedLine}){
  return <MovingFigure className="distance-picture" data-passage="fixed">
    {reduced=><Trace task={task} reduced={reduced}/>}
  </MovingFigure>;
}
